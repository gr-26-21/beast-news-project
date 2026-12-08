"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export function SignIn() {
  const router = useRouter();
  const [message, action, pending] = useActionState(
    async (_: string, formData: FormData) => {
      const { error } = await authClient.signIn.email({
        email: String(formData.get("email")),
        password: String(formData.get("password")),
      });
      if (error)
        return "Sign-in failed. Check your email address and password.";
      router.refresh();
      return "";
    },
    ""
  );

  return (
    <form action={action} className="grid max-w-sm gap-3">
      <label className="grid gap-1">
        Email address
        <Input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="grid gap-1">
        Password
        <Input
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </label>
      <Button type="submit" disabled={pending} className="justify-self-start">
        Sign in
      </Button>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}
