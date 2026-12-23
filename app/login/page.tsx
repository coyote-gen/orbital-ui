"use client";

import { useRouter } from "next/navigation";
import { LoginBlock } from "@/components/blocks/login";

export default function LoginPage() {
  const router = useRouter();
  return (
    <LoginBlock
      onLogin={async () => {
        // Send the values to your API here. Return a message to show it as an error.
        router.push("/dashboard");
      }}
    />
  );
}
