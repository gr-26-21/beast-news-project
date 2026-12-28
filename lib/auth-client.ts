import { adminClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { ac, roles } from "./permissions";
export const authClient = createAuthClient({
  baseURL: "http://localhost:3000",
  plugins: [adminClient({ ac, roles })],
});
