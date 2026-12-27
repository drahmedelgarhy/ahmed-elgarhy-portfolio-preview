"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Capacitor } from "@capacitor/core";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, LogIn, Mail } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useTheme } from "@/components/theme/ThemeContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { BrandLogo, BrandWordmark } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";
import { cn } from "@/lib/utils";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, dir, dict } = useLocale();
  const { theme } = useTheme();
  const { user, isAdmin, loading, signInEmail, signInGoogle, signInApple } = useAuth();
  const { showToast } = useToast();

  const isAr = locale === "ar";
  const isDark = theme === "dark";
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isAppMode, setIsAppMode] = useState(false);

  const nextPath = searchParams?.get("next");
  const sourceParam = searchParams?.get("source");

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
      if (isAppMode) {
        router.replace("/app");
      } else {
        router.replace(nextPath || (isAdmin ? "/admin" : "/portal"));
      }
    }
  }, [loading, user, isAdmin, isAppMode, nextPath, router]);

  const formatAuthError = (err: unknown, fallback: string) => {
    const code =
      typeof err === "object" && err && "code" in err
        ? String((err as { code: string }).code)
        : "";
    if (code === "auth/operation-not-allowed") {
      return isAr
        ? "مزوّد تسجيل الدخول غير مفعّل بعد في لوحة Firebase Authentication."
        : "This sign-in provider is not yet enabled in Firebase Authentication.";
    }
    if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
      return isAr
        ? "البريد الإلكتروني أو كلمة المرور غير صحيحة."
        : "Invalid email address or password.";
    }
    if (code === "auth/popup-closed-by-user") {
      return isAr ? "تم إغلاق نافذة تسجيل الدخول." : "Sign-in window was closed.";
    }
    return err instanceof Error ? err.message : fallback;
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    try {
      await signInEmail(email.trim(), password);
      showToast(isAr ? "تم تسجيل الدخول بنجاح." : "Signed in successfully.", "success");
    } catch (err: unknown) {
      const msg = formatAuthError(err, "Authentication failed.");
      setErrorMsg(msg);
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg("");
    setSubmitting(true);
    try {
      await signInGoogle(locale);
    } catch (err: unknown) {
      const msg = formatAuthError(err, "Google sign-in failed.");
      setErrorMsg(msg);
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAppleLogin = async () => {
    setErrorMsg("");
    setSubmitting(true);
    try {
      await signInApple(locale);
    } catch (err: unknown) {
      const msg = formatAuthError(err, "Apple sign-in failed.");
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
              className={cn(
                "h-[18px] w-auto sm:h-[20px]",
                isDark && "brightness-125"
              )}
            />
            <h1 className={cn("pt-1 text-xl font-black sm:text-2xl", isDark ? "text-white" : "text-[#071F49]")}>
              {dict.auth.loginTitle}
            </h1>
            <p className={cn("text-xs leading-relaxed sm:text-sm", isDark ? "text-[#C8D4E6]" : "text-[#4A6284]")}>
              {dict.auth.loginSubtitle}
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className={cn(
                "rounded-xl border px-3.5 py-2.5 text-xs font-semibold leading-relaxed",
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
              onClick={handleGoogleLogin}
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
              onClick={handleAppleLogin}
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

          <form onSubmit={handleEmailLogin} className="space-y-3.5">
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
              <input
                type="email"
                required
                autoComplete="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.auth.email}
                className={cn(
                  "min-h-12 w-full rounded-xl border py-3 ps-10 pe-4 text-base outline-none transition",
                  inputCls
                )}
              />
            </div>

            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={dict.auth.password}
                className={cn(
                  "min-h-12 w-full rounded-xl border py-3 ps-10 pe-11 text-base outline-none transition",
                  inputCls
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? (isAr ? "إخفاء كلمة المرور" : "Hide password") : (isAr ? "إظهار كلمة المرور" : "Show password")}
                className="absolute top-1/2 end-2.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#6682AA]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex justify-end">
              <Link
                href="/auth/forgot-password"
                className={cn("text-xs font-semibold hover:underline", isDark ? "text-[#C8D4E6]" : "text-[#4A6284]")}
              >
                {dict.auth.forgotLink}
              </Link>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full min-h-12 text-sm"
              loading={submitting}
            >
              <LogIn className="h-4 w-4" />
              <span>{dict.auth.signInBtn}</span>
            </Button>
          </form>

          <p className={cn("text-center text-xs", isDark ? "text-[#C8D4E6]" : "text-[#4A6284]")}>
            {dict.auth.noAccount}{" "}
            <Link
              href={isAppMode ? "/auth/register?source=app" : "/auth/register"}
              className={cn("font-bold underline", isDark ? "text-white" : "text-[#071F49]")}
            >
              {dict.auth.createAccount}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[100dvh] items-center justify-center p-8 text-sm">Loading...</div>}>
      <LoginFormInner />
    </Suspense>
  );
}
