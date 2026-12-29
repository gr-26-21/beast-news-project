import { NextResponse } from "next/server";

const API_URL = "https://api.trafikinfo.trafikverket.se/v2/data.json";

export const dynamic = "force-dynamic";

export async function GET() {
  const apiKey = process.env.TRAFIKVERKET_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json(
      { error: "API-nyckeln saknas i .env.local" },
      { status: 500 }
    );
  }

  const query = `
    <REQUEST>
      <LOGIN authenticationkey="${apiKey}" />

      <QUERY
        objecttype="Situation"
        namespace="Road.TrafficInfo"
        schemaversion="1.6"
        limit="30"
        orderby="ModifiedTime desc">

        <INCLUDE>Id</INCLUDE>
        <INCLUDE>ModifiedTime</INCLUDE>
        <INCLUDE>PublicationTime</INCLUDE>

        <INCLUDE>Deviation.Header</INCLUDE>
        <INCLUDE>Deviation.Message</INCLUDE>
        <INCLUDE>Deviation.MessageType</INCLUDE>
        <INCLUDE>Deviation.MessageCode</INCLUDE>
        <INCLUDE>Deviation.SeverityCode</INCLUDE>
        <INCLUDE>Deviation.SeverityText</INCLUDE>
        <INCLUDE>Deviation.RoadNumber</INCLUDE>
        <INCLUDE>Deviation.RoadName</INCLUDE>
        <INCLUDE>Deviation.LocationDescriptor</INCLUDE>
        <INCLUDE>Deviation.StartTime</INCLUDE>
        <INCLUDE>Deviation.EndTime</INCLUDE>
        <INCLUDE>Deviation.Suspended</INCLUDE>
        <INCLUDE>Deviation.WebLink</INCLUDE>

      </QUERY>
    </REQUEST>
  `;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/xml; charset=utf-8",
        Accept: "application/json",
      },
      body: query,
      cache: "no-store",
    });

    const data = await response.text();

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "Trafikverket API-fel",
          status: response.status,
          details: data,
        },
        { status: response.status }
      );
    }

    let json;

    try {
      json = JSON.parse(data);
    } catch {
      return NextResponse.json(
        {
          error: "Trafikverket returnerade ogiltig JSON",
          details: data.slice(0, 1000),
        },
        { status: 502 }
      );
    }

    const apiError = json.RESPONSE?.RESULT?.[0]?.ERROR;

    if (apiError) {
      return NextResponse.json(
        {
          error: "Trafikverket frågefel",
          details: apiError,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(json, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Trafikverket API:", error);

    return NextResponse.json(
      {
        error: "Kunde inte hämta trafikdata.",
      },
      { status: 500 }
    );
  }
}
