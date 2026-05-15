"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

import { getCurrentUser } from "@/lib/auth/session";

interface Props {
  children: React.ReactNode;

  allowedRoles?: string[];
}

export default function ProtectedRoute({
  children,
  allowedRoles,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] =
    useState(true);

  const [authorized,
    setAuthorized] =
    useState(false);

  useEffect(() => {
    checkAccess();
  }, []);

  async function checkAccess() {
    try {
      const user =
        await getCurrentUser();

      // NOT LOGGED IN
      if (!user) {
        window.location.href =
          "/login";
        return;
      }

      // ROLE CHECK
      if (
        allowedRoles &&
        !allowedRoles.includes(
          user.role
        )
      ) {
        window.location.href =
          "/unauthorized";
        return;
      }

      setAuthorized(true);
    } catch (error) {
      console.log(error);

      window.location.href =
        "/login";
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  if (!authorized) {
    return null;
  }

  return <>{children}</>;
}