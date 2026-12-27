"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Capacitor } from "@capacitor/core";
import { useAuth } from "@/lib/firebase/auth-context";
import { FuturisticAuthPortal } from "@/components/auth/FuturisticAuthPortal";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isAdmin, loading } = useAuth();

  const [isNative, setIsNative] = useState(false);
  const [isAppSource, setIsAppSource] = useState(false);

  const nextPath = searchParams?.get("next");
  const sourceParam = searchParams?.get("source");

  useEffect(() => {
    try {
      const native = Capacitor.isNativePlatform();
      setIsNative(native);
      setIsAppSource(native || sourceParam === "app");
    } catch {
      setIsAppSource(sourceParam === "app");
    }
  }, [sourceParam]);

  useEffect(() => {
    if (!loading && user) {
      if (isAppSource) {
        router.replace("/app");
      } else {
        router.replace(nextPath || (isAdmin ? "/admin" : "/portal"));
      }
    }
  }, [loading, user, isAdmin, isAppSource, nextPath, router]);

  return (
    <FuturisticAuthPortal
      variant="page"
      initialMode="login"
      isNativeOverride={isNative}
      backHref={isAppSource ? "/app" : undefined}
    />
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-[#020B1C] p-8 text-sm text-[#C8D4E6]">
          Loading...
        </div>
      }
    >
      <LoginFormInner />
    </Suspense>
  );
}
