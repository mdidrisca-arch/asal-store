"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        window.dispatchEvent(new Event("asal-auth"));
        router.push("/");
        router.refresh();
      }}
      className="btn btn-outline"
    >
      Sign out
    </button>
  );
}
