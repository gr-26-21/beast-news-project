import "server-only";
import { auth } from "./auth";
import { Permissions } from "./permissions";
import { headers } from "next/headers";
import { cache } from "react";
import { redirect } from "next/navigation";

const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() })
);

type Session = typeof auth.$Infer.Session;
type GuardResult =
  { session: null; allowed: false } | { session: Session; allowed: boolean };

export async function getSessionWithPermission(
  permissions: Permissions
): Promise<GuardResult> {
  const session = await getSession();
  if (!session) return { session: null, allowed: false };

  const { success } = await auth.api.userHasPermission({
    body: { userId: session.user.id, permissions },
  });
  return { session, allowed: success };
}

export async function requirePermission(permissions: Permissions) {
  const { session, allowed } = await getSessionWithPermission(permissions);
  if (!session) redirect("/"); //TODO: redirect to sign-in page once created
  if (!allowed) redirect("/");
  return session;
}
