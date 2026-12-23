"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "./ui/toast";

export function SignOutButton() {
  const [isLoading, setIsloading] = useState(false);
  const router = useRouter();

  async function handleClick() {
    setIsloading(true);
    await authClient.signOut();
    toast.add({
      description: "Signed Out",
      type: "success",
    });
    setIsloading(false);
    router.push("/");
    router.refresh();
  }

  return (
    <Button onClick={handleClick} disabled={isLoading}>
      Sign Out
      {isLoading && <Spinner />}
    </Button>
  );
}
