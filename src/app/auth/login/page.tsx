"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, LogIn, Mail } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, dict } = useLocale();
  const { user, isAdmin, loading, signInEmail, signInGoogle } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const nextPath = searchParams?.get("next");

  useEffect(() => {
    if (!loading && user) {
      router.replace(nextPath || (isAdmin ? "/admin" : "/portal"));
    }
  }, [loading, user, isAdmin, nextPath, router]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await signInEmail(email, password);
      showToast(locale === "ar" ? "تم تسجيل الدخول بنجاح." : "Signed in successfully.", "success");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Authentication failed.";
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setSubmitting(true);
    try {
      await signInGoogle(locale);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Google sign-in failed.";
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[82vh] max-w-md items-center justify-center px-4 py-12">
      <GlassCard strong className="w-full space-y-6 p-6 sm:p-8">
        <div className="flex flex-col items-center space-y-2 text-center">
          <BrandLogo size="lg" />
          <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.auth.loginTitle}</h1>
          <p className="text-xs leading-relaxed text-[#17243A]/75 sm:text-sm">
            {dict.auth.loginSubtitle}
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="lg"
          className="w-full"
          loading={submitting}
          onClick={handleGoogleLogin}
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#071F49] text-[11px] font-bold text-white">
            G
          </span>
          <span>{dict.auth.googleBtn}</span>
        </Button>

        <div className="relative flex items-center justify-center">
          <span className="w-full border-t border-[#DCE2EA]" />
          <span className="bg-white/90 px-3 text-xs font-medium text-[#6682AA]">
            {locale === "ar" ? "أو بالبريد الإلكتروني" : "or with email"}
          </span>
          <span className="w-full border-t border-[#DCE2EA]" />
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={dict.auth.email}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white py-3 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={dict.auth.password}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white py-3 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <div className="flex justify-end">
            <Link
              href="/auth/forgot-password"
              className="text-xs font-semibold text-[#6682AA] hover:text-[#071F49]"
            >
              {dict.auth.forgotLink}
            </Link>
          </div>

          <Button type="submit" size="lg" className="w-full" loading={submitting}>
            <LogIn className="h-4 w-4" />
            <span>{dict.auth.signInBtn}</span>
          </Button>
        </form>

        <p className="text-center text-xs text-[#17243A]/80">
          {dict.auth.noAccount}{" "}
          <Link href="/auth/register" className="font-bold text-[#071F49] underline">
            {dict.auth.createAccount}
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading...</div>}>
      <LoginFormInner />
    </Suspense>
  );
}
