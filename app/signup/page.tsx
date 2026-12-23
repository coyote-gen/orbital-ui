"use client";

import { useRouter } from "next/navigation";
import { SignupBlock } from "@/components/blocks/signup";

export default function SignupPage() {
  const router = useRouter();
  return (
    <SignupBlock
      onSignup={async () => {
        // Create the account here. Return a message to show it as an error.
        router.push("/dashboard");
      }}
    />
  );
}
