"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Capacitor } from "@capacitor/core";
import { ArrowLeft, ArrowRight, Building2, Lock, Mail, Phone, User, UserPlus } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useTheme } from "@/components/theme/ThemeContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { BrandLogo, BrandWordmark } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";
import { cn } from "@/lib/utils";

function RegisterFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, dir, dict } = useLocale();
  const { theme } = useTheme();
  const { user, loading, signUpEmail, signInGoogle, signInApple } = useAuth();
  const { showToast } = useToast();

  const isAr = locale === "ar";
  const isDark = theme === "dark";
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const sourceParam = searchParams?.get("source");

  const [isAppMode, setIsAppMode] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    try {
      if (Capacitor.isNativePlatform() || sourceParam === "app") {
        setIsAppMode(true);
      }
    } catch {
      if (sourceParam === "app") setIsAppMode(true);
    }
  }, [sourceParam]);

  useEffect(() => {
    if (!loading && user) {
      router.replace(isAppMode ? "/app" : "/portal");
    }
  }, [loading, user, isAppMode, router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (password.length < 6) {
      const msg = isAr
        ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل."
        : "Password must be at least 6 characters.";
      setErrorMsg(msg);
      showToast(msg, "error");
      return;
    }

    setSubmitting(true);
    try {
      await signUpEmail({
        email: email.trim(),
        password,
        displayName: displayName.trim(),
        phone: phone.trim(),
        company: company.trim(),
        preferredLocale: locale,
      });
      showToast(
        isAr
          ? "تم إنشاء الحساب وإرسال رابط التفعيل لبريدك الإلكتروني."
          : "Account created. A verification link has been sent to your email.",
        "success"
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Registration failed.";
      setErrorMsg(msg);
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const pageBg = isDark ? "bg-[#04122B] text-white" : "bg-[#F7F9FC] text-[#17243A]";
  const cardCls = isDark
    ? "border-[#C8D4E6]/20 bg-[#0A2858] text-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]"
    : "border-[#C8D4E6] bg-white text-[#17243A] shadow-[0_18px_48px_-24px_rgba(7,31,73,0.18)]";
  const inputCls = isDark
    ? "border-[#C8D4E6]/25 bg-[#04122B] text-white placeholder:text-[#94A7C2] focus:border-[#60A5FA]"
    : "border-[#C8D4E6] bg-[#F7F9FC] text-[#17243A] placeholder:text-[#6682AA] focus:border-[#071F49]";

  return (
    <div
      data-native-app-shell={isAppMode ? "true" : undefined}
      dir={dir}
      className={cn(
        "flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden px-4 transition-colors",
        isAppMode ? "py-6" : "pt-6 pb-28 sm:py-12",
        pageBg
      )}
      style={{
        paddingTop: isAppMode ? "max(env(safe-area-inset-top), 20px)" : undefined,
        paddingBottom: isAppMode ? "max(env(safe-area-inset-bottom), 20px)" : undefined,
      }}
    >
      <div className="w-full max-w-[440px] space-y-4">
        {isAppMode && (
          <Link
            href="/app"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition",
              isDark
                ? "border-[#C8D4E6]/25 bg-[#0A2858] text-white"
                : "border-[#C8D4E6] bg-white text-[#071F49]"
            )}
          >
            <BackArrow className="h-3.5 w-3.5" />
            <span>{isAr ? "العودة للتطبيق" : "Back to App"}</span>
          </Link>
        )}

        <div className={cn("w-full space-y-5 rounded-3xl border p-5 sm:p-7", cardCls)}>
          <div className="flex flex-col items-center space-y-2.5 text-center">
            <BrandLogo size="md" className="h-11 w-11 rounded-2xl bg-[#071F49] p-1.5 object-contain" />
            <BrandWordmark
              size="sm"
              className={cn("h-[18px] w-auto sm:h-[20px]", isDark && "brightness-125")}
            />
            <h1 className={cn("pt-1 text-xl font-black sm:text-2xl", isDark ? "text-white" : "text-[#071F49]")}>
              {dict.auth.registerTitle}
            </h1>
            <p className={cn("text-xs leading-relaxed sm:text-sm", isDark ? "text-[#C8D4E6]" : "text-[#4A6284]")}>
              {dict.auth.registerSubtitle}
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className={cn(
                "rounded-xl border px-3.5 py-2.5 text-xs font-semibold",
                isDark
                  ? "border-[#60A5FA]/40 bg-[#04122B] text-white"
                  : "border-[#071F49]/30 bg-[#F7F9FC] text-[#071F49]"
              )}
            >
              {errorMsg}
            </div>
          )}

          <div className="space-y-2.5">
            <Button
              type="button"
              variant="secondary"
              size="lg"
              className="w-full min-h-12 justify-center whitespace-nowrap text-sm"
              loading={submitting}
              onClick={() => signInGoogle(locale).catch((e) => setErrorMsg(String(e)))}
            >
              <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M21.35 11.1h-9.17v2.98h5.27c-.23 1.49-1.74 4.38-5.27 4.38-3.17 0-5.76-2.63-5.76-5.86s2.59-5.86 5.76-5.86c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.22 14.68 3.3 12.18 3.3 7.05 3.3 2.9 7.45 2.9 12.6s4.15 9.3 9.28 9.3c5.36 0 8.91-3.77 8.91-9.08 0-.61-.07-1.08-.14-1.72z"
                />
              </svg>
              <span>{dict.auth.googleBtn}</span>
            </Button>

            <Button
              type="button"
              variant="primary"
              size="lg"
              className="w-full min-h-12 justify-center whitespace-nowrap text-sm"
              loading={submitting}
              onClick={() => signInApple(locale).catch((e) => setErrorMsg(String(e)))}
            >
              <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16.36 12.76c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.34-.14-2.64.8-3.32.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.58 2.18-1.54 2.66-.39 6.6 1.09 8.75.73 1.05 1.59 2.23 2.72 2.19 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.69.71 2.85.69 1.18-.02 1.92-1.07 2.64-2.12.83-1.22 1.17-2.4 1.19-2.46-.03-.01-2.24-.86-2.26-3.52zm-2.19-6.51c.61-.74 1.02-1.77.91-2.8-.88.04-1.95.59-2.58 1.32-.56.65-1.06 1.7-.92 2.7.98.08 1.98-.49 2.59-1.22z" />
              </svg>
              <span>{dict.auth.appleBtn}</span>
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <span className={cn("h-px flex-1", isDark ? "bg-[#C8D4E6]/20" : "bg-[#DCE2EA]")} />
            <span className={cn("shrink-0 whitespace-nowrap text-xs font-medium", isDark ? "text-[#C8D4E6]" : "text-[#4A6284]")}>
              {isAr ? "أو بالبريد الإلكتروني" : "or with email"}
            </span>
            <span className={cn("h-px flex-1", isDark ? "bg-[#C8D4E6]/20" : "bg-[#DCE2EA]")} />
          </div>

          <form onSubmit={handleRegister} className="space-y-3">
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={dict.auth.fullName}
                className={cn("min-h-12 w-full rounded-xl border py-3 ps-10 pe-4 text-base outline-none transition", inputCls)}
              />
            </div>

            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
              <input
                type="email"
                required
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.auth.email}
                className={cn("min-h-12 w-full rounded-xl border py-3 ps-10 pe-4 text-base outline-none transition", inputCls)}
              />
            </div>

            <div className="relative">
              <Phone className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
              <input
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={dict.auth.phone}
                className={cn("min-h-12 w-full rounded-xl border py-3 ps-10 pe-4 text-base outline-none transition", inputCls)}
              />
            </div>

            <div className="relative">
              <Building2 className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={dict.auth.company}
                className={cn("min-h-12 w-full rounded-xl border py-3 ps-10 pe-4 text-base outline-none transition", inputCls)}
              />
            </div>

            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
              <input
                type="password"
                required
                minLength={6}
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={dict.auth.password}
                className={cn("min-h-12 w-full rounded-xl border py-3 ps-10 pe-4 text-base outline-none transition", inputCls)}
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full min-h-12 text-sm"
              loading={submitting}
            >
              <UserPlus className="h-4 w-4" />
              <span>{dict.auth.registerBtn}</span>
            </Button>
          </form>

          <p className={cn("text-center text-xs", isDark ? "text-[#C8D4E6]" : "text-[#4A6284]")}>
            {dict.auth.hasAccount}{" "}
            <Link
              href={isAppMode ? "/auth/login?source=app" : "/auth/login"}
              className={cn("font-bold underline", isDark ? "text-white" : "text-[#071F49]")}
            >
              {dict.auth.loginLink}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[100dvh] items-center justify-center p-8 text-sm">Loading...</div>}>
      <RegisterFormInner />
    </Suspense>
  );
}
