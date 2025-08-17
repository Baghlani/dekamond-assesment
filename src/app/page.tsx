"use client";

import { useAuth } from "@/lib/auth/AuthContext";
import { ROUTES } from "@/lib/utils/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    // Redirect based on auth status
    if (user) {
      router.replace(ROUTES.DASHBOARD);
    } else {
      router.replace(ROUTES.AUTH);
    }
  }, [user, loading, router]);

  // Show minimal loading state while redirecting
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "50vh",
        color: "var(--muted)",
        fontSize: "14px",
      }}
    >
      Loading...
    </div>
  );
}
