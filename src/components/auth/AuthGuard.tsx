"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, MailWarning } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { Button } from "../ui/Button";
import { useToast } from "../ui/ToastProvider";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { dict } = useLocale();
  const { user, loading, resendVerificationEmail } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth/login?next=/portal");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#071F49]" />
      </div>
    );
  }

  return (
    <>
      {!user.emailVerified && (
        <div className="border-b border-amber-200 bg-amber-50/90 px-4 py-2.5 text-xs text-amber-900">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-medium">
              <MailWarning className="h-4 w-4 shrink-0" />
              {dict.auth.verifyBanner}
            </span>
            <Button
              size="sm"
              variant="secondary"
              onClick={() =>
                resendVerificationEmail()
                  .then(() => showToast("Verification link sent.", "success"))
                  .catch((e) => showToast(String(e), "error"))
              }
            >
              {dict.auth.resendVerify}
            </Button>
          </div>
        </div>
      )}
      {children}
    </>
  );
}
