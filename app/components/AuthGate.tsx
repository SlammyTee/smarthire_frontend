"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import apiService from "@/app/services/apiService"

type Role = "candidate" | "hr" | "admin";

export default function AuthGate({
  allowedRoles,
  children,
}: {
  allowedRoles: Role[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await apiService.getWithToken("/api/auth/me/");
        const user = response.user;

        if (!user) {
          router.replace("/auth/login");
          return;
        }

        if (!allowedRoles.includes(user.role)) {
          if (user.role === "candidate") router.replace("/dashboard/candidate");
          else if (user.role === "hr") router.replace("/dashboard/hr");
          else if (user.role === "admin") router.replace("/dashboard/admin");
          else router.replace("/auth/login");
          return;
        }

        setLoading(false);
      } catch {
        router.replace("/auth/login");
      }
    };

    checkAuth();
  }, [allowedRoles, router]);

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return <>{children}</>;
}