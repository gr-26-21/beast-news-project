"use client";

import { useEffect, useState } from "react";

type Deviation = {
  Message?: string; // Description of incident
  MessageCode?: string; // Code of incident
  MessageType?: string; // Type of incident (For example an accident)
  RoadNumber?: string; // Road Number
  RoadName?: string; // Road Name
  SeverityCode?: number; // Seriousness of code
  SeverityText?: string; // Text description of the seriousness
  StartTime?: string; // incident start time
  EndTime?: string; // incident end time
  LocationDescriptor?: string; // Where traffic incident is located
  Suspended?: boolean; // If the incident is inactive
};

type TrafficEvent = Deviation & {
  id: string;
  category: string;
};

// Define types for traffic accidents and structure of the response from Trafikverket's API
type ApiResponse = {
  RESPONSE?: {
    RESULT?: {
      Situation?: {
        Id?: string;
        Deviation?: Deviation[];
      }[];
    }[];
  };
};

// Make a function that explores information about a traffic accident and categorises it from the text (accident, queue or roadwork)

function getCategory(event: Deviation) {
  const text =
    `${event.MessageType ?? ""} ${event.MessageCode ?? ""} ${event.Message ?? ""}`.toLowerCase();

  if (text.includes("olycka") || text.includes("trafikolycka")) return "Olycka";
  if (text.includes("vägarbete")) return "Vägarbete";
  if (text.includes("köbildning") || text.includes("kö")) return "Trafik kö";
  if (text.includes("hinder")) return "Hinder i trafiken";
  if (text.includes("fordonshaveri")) return "Fordonshaveri";

  return "Trafik Störning";
}

// Function to prioritise traffic events depending on category and seriousness so more important events show first

// categoryPriority will assign priority points to a category
// if SeverityCode is null or undefined, it will use 0 instead

function getPriority(event: TrafficEvent) {
  const categoryPriority =
    event.category === "Olycka"
      ? 100
      : event.category === "Trafik Störning"
        ? 50
        : event.category === "Vägarbete"
          ? 30
          : 20;

  return categoryPriority + (event.SeverityCode ?? 0);
}

// Create a function that checks if a traffic accident is still active by checking if Suspended is true and comparing start and end time with the current time

function isActive(event: Deviation) {
  if (event.Suspended) return false;

  const now = Date.now();
  const start = event.StartTime ? new Date(event.StartTime).getTime() : 0;
  const end = event.EndTime ? new Date(event.EndTime).getTime() : Infinity;

  return (
    Number.isFinite(start) && !Number.isNaN(end) && start <= now && end >= now
  );
}

// Create a React component TrafficBanner and useState to manage the active traffic incident and whether the user has dismissed the banner

export default function TrafficBanner() {
  const [event, setEvent] = useState<TrafficEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  // Start a useEffect that runs when the component mounts and creates the variable mounted to check if the component is still active.

  useEffect(() => {
    let mounted = true;

    // Create an async function that collects traffic information from api/traffic and uses cache: "no-store" to avoid cached information

    async function loadTraffic() {
      try {
        const response = await fetch("/api/traffic", {
          cache: "no-store",
        });
        // COntroll if API request succeds and creates a error message if server is returning a failed HTTP answer.
        if (!response.ok) throw new Error("Traffic API error");

        // Reads the answer from the API as JSON and save the content in data as the type ApiResponse
        const data: ApiResponse = await response.json();

        // Get all Situation Object from the API answer and collect them in a new array saved in "situations"
        const situations =
          data.RESPONSE?.RESULT?.flatMap((result) => result.Situation ?? []) ??
          [];

        // Go through every traffic situation, filter out inactive incidents and incidents without a message, then create a list of traffic incidents that each get an ID and a category.

        const events: TrafficEvent[] = situations.flatMap((situation) =>
          (situation.Deviation ?? [])
            .filter(
              (deviation) =>
                isActive(deviation) &&
                Boolean(deviation.Message?.trim()) &&
                getCategory(deviation) === "Olycka"
            )
            .map((deviation) => ({
              ...deviation,
              id:
                situation.Id ??
                `${deviation.RoadNumber ?? "unknown"}-${deviation.StartTime ?? "unknown"}`,

              category: getCategory(deviation),
            }))
        );

        // Sort all traffic incidents in priority... so accidentens with highest priority goes first
        events.sort((a, b) => getPriority(b) - getPriority(a));

        // Controll that the component is still active and collects the first accident in the sorted list (or null if the list is empty)
        if (mounted) {
          const nextEvent = events[0] ?? null;

          // Update the actual traffic accident and reset dismissed to false if the new accident has another ID than before

          setEvent((currentEvent) => {
            if (currentEvent?.id !== nextEvent?.id) {
              setDismissed(false);
            }
            return nextEvent;
          });
          // close the if (mounted block)
        }

        // Make a catch error block when trafficinfromation is collecting, gives error, and puts event to null if component is still active
      } catch (error) {
        console.log("Could not load traffic information:", error);
        if (mounted) setEvent(null);
      }

      // Close loadTraffic() try... catch block
    }

    // Call the loadTraffic function so that the trafficinfromation collects directly
    loadTraffic();

    // Make loadTraffic happen every minute and save the interval ID in the interval variable

    const interval = setInterval(loadTraffic, 60_000);

    // Will return when component mounts off and sets mounted to false. At the same time stop the automatic intervals
    return () => {
      mounted = false;
      clearInterval(interval);
    };
    // Close useEffect and the empty dependency array and make the effect run when the component mounts (not on every rendering)
  }, []);

  // Controll if a missing traffic accident or a user has closed the banner, in that case show nothing

  if (!event || dismissed) return null;

  // Make a frontend return where the banner is off a red color w/ Tailwind CSS. Make a dismiss button. Display the current traffic situation
  return (
    <section className="w-full border-b border-destructive/30 bg-destructive/10 text-foreground">
      <div className="relative mx-auto max-w-7xl px-6 py-6">
        {/* Header */}
        <div className="mb-3 flex items-center gap-3 pr-10">
          <span className="text-destructive-foreground rounded bg-destructive px-2 py-1 text-xs font-bold">
            LIVE
          </span>

          <h2 className="text-sm font-extrabold tracking-widest text-foreground">
            Trafik just nu
          </h2>
        </div>

        {/* Dismiss button */}
        {/* Make a button that sets dismissed to true when user clicks on it, and makes the traffic banner dissapear */}
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss traffic banner"
          title="Dismiss traffic banner"
          className="absolute top-5 right-6 rounded-md p-2 text-xl font-bold text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          ✕
        </button>

        {/* Traffic information */}
        {/* Show traffic accidents category and if it exists, show severity & its description  */}
        {/* TODO: change event.SeverityText to english */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-1 text-sm font-semibold text-destructive uppercase">
              {event.category}
              {event.SeverityText && ` · ${event.SeverityText}`}
            </p>

            {/* DIspaly road number if availeble, otherwise the road name. If neither exists, display "Traffic Incident" */}

            <h3 className="text-2xl font-extrabold text-foreground">
              {event.RoadNumber || event.RoadName || "Trafik Händelse"}
            </h3>

            {/* Display event Message */}

            <p className="mt-2 text-base leading-relaxed text-foreground">
              {event.Message}
            </p>

            {/* Check whether LocationDescriptor exists, if it exists, display traffic events location below the message */}

            {event.LocationDescriptor && (
              <p className="mt-2 text-sm text-muted-foreground">
                {event.LocationDescriptor}
              </p>
            )}
          </div>

          {/*  */}
          <div className="shrink-0 text-sm text-muted-foreground">
            <p className="font-semibold">Källa: Trafikverket</p>
            <p>Automatiskt uppdaterad varje minut</p>
          </div>
        </div>
      </div>
    </section>
  );
}
