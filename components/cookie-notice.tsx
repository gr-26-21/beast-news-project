import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

const noticeCookie = "beast-news-cookie-notice";
const noticeLifetime = 180 * 24 * 60 * 60;

async function acknowledgeNotice() {
  "use server";

  const cookieStore = await cookies();
  cookieStore.set(noticeCookie, "essential", {
    httpOnly: true,
    maxAge: noticeLifetime,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

function CookieDetails() {
  return (
    <p>
      We use a session cookie to keep you signed in and a preference cookie to
      remember that you dismissed this notice for 180 days. Your display theme
      is saved in browser storage. Beast News uses no analytics or advertising
      cookies.
    </p>
  );
}

export async function CookieNotice({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const acknowledged = cookieStore.get(noticeCookie)?.value === "essential";

  return (
    <>
      {!acknowledged && (
        <aside
          aria-labelledby="cookie-notice-heading"
          className="border-b bg-muted/50"
        >
          <div className="mx-auto grid max-w-3xl gap-2 px-5 py-4">
            <h2 id="cookie-notice-heading" className="font-semibold">
              Essential cookies
            </h2>
            <div className="text-sm text-muted-foreground">
              <CookieDetails />
            </div>
            <form action={acknowledgeNotice}>
              <Button type="submit" size="sm">
                Got it
              </Button>
            </form>
          </div>
        </aside>
      )}
      {children}
      <footer className="mx-auto max-w-3xl px-5 pb-8 text-sm text-muted-foreground">
        <details>
          <summary className="w-fit cursor-pointer underline underline-offset-4">
            Cookie information
          </summary>
          <div className="mt-2">
            <CookieDetails />
          </div>
        </details>
      </footer>
    </>
  );
}
