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
  const { user, isAdmin, loading, signInEmail, signInGoogle, signInApple } = useAuth();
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

  const formatAuthError = (err: unknown, fallback: string) => {
    const code =
      typeof err === "object" && err && "code" in err
        ? String((err as { code: string }).code)
        : "";
    if (code === "auth/operation-not-allowed") {
      return locale === "ar"
        ? "مزوّد تسجيل الدخول غير مفعّل بعد في لوحة Firebase Authentication."
        : "This sign-in provider is not yet enabled in Firebase Authentication.";
    }
    return err instanceof Error ? err.message : fallback;
  };

  const handleGoogleLogin = async () => {
    setSubmitting(true);
    try {
      await signInGoogle(locale);
    } catch (err: unknown) {
      showToast(formatAuthError(err, "Google sign-in failed."), "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAppleLogin = async () => {
    setSubmitting(true);
    try {
      await signInApple(locale);
    } catch (err: unknown) {
      showToast(formatAuthError(err, "Apple sign-in failed."), "error");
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

        <div className="space-y-2.5">
          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="w-full"
            loading={submitting}
            onClick={handleGoogleLogin}
          >
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#071F49"
                d="M21.35 11.1h-9.17v2.98h5.27c-.23 1.49-1.74 4.38-5.27 4.38-3.17 0-5.76-2.63-5.76-5.86s2.59-5.86 5.76-5.86c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.22 14.68 3.3 12.18 3.3 7.05 3.3 2.9 7.45 2.9 12.6s4.15 9.3 9.28 9.3c5.36 0 8.91-3.77 8.91-9.08 0-.61-.07-1.08-.14-1.72z"
              />
            </svg>
            <span>{dict.auth.googleBtn}</span>
          </Button>

          <Button
            type="button"
            variant="primary"
            size="lg"
            className="w-full"
            loading={submitting}
            onClick={handleAppleLogin}
          >
            <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16.36 12.76c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.34-.14-2.64.8-3.32.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.58 2.18-1.54 2.66-.39 6.6 1.09 8.75.73 1.05 1.59 2.23 2.72 2.19 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.69.71 2.85.69 1.18-.02 1.92-1.07 2.64-2.12.83-1.22 1.17-2.4 1.19-2.46-.03-.01-2.24-.86-2.26-3.52zm-2.19-6.51c.61-.74 1.02-1.77.91-2.8-.88.04-1.95.59-2.58 1.32-.56.65-1.06 1.7-.92 2.7.98.08 1.98-.49 2.59-1.22z" />
            </svg>
            <span>{dict.auth.appleBtn}</span>
          </Button>
        </div>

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
