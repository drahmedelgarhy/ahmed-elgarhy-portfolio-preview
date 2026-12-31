"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Capacitor } from "@capacitor/core";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  Layers,
  Loader2,
  Lock,
  Mail,
  Phone,
  Radio,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useTheme } from "@/components/theme/ThemeContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { BrandWordmark } from "@/components/layout/BrandLogo";
import { withBasePath } from "@/lib/base-path";
import { cn } from "@/lib/utils";

export type AuthPortalMode = "login" | "register" | "reset";

export interface FuturisticAuthPortalProps {
  variant: "fullscreen-sheet" | "page";
  initialMode?: AuthPortalMode;
  isNativeOverride?: boolean;
  onClose?: () => void;
  onSuccess?: () => void;
  showExtendedRegisterFields?: boolean;
  backHref?: string;
}

function getPasswordStrength(pw: string): number {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10) score += 1;
  if (/[A-Z]/.test(pw) || /[a-z]/.test(pw)) {
    if (/\d/.test(pw)) score += 1;
  }
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  return Math.min(4, Math.max(1, score));
}

export function FuturisticAuthPortal({
  variant,
  initialMode = "login",
  isNativeOverride = false,
  onClose,
  onSuccess,
  showExtendedRegisterFields = false,
  backHref,
}: FuturisticAuthPortalProps) {
  const { locale, dir } = useLocale();
  const { theme } = useTheme();
  const { signInEmail, signUpEmail, signInGoogle, signInApple, sendResetEmail } = useAuth();

  const isAr = locale === "ar";
  const isDark = theme === "dark";
  const isNative = isNativeOverride;
  const isSheet = variant === "fullscreen-sheet";
  const CtaArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [mode, setMode] = useState<AuthPortalMode>(initialMode);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  const passwordScore = useMemo(() => getPasswordStrength(password), [password]);

  const strengthLabel = useMemo(() => {
    if (passwordScore === 0) return "";
    if (passwordScore === 1) return isAr ? "مبدئية" : "Basic";
    if (passwordScore === 2) return isAr ? "متوسطة" : "Fair";
    if (passwordScore === 3) return isAr ? "قوية" : "Strong";
    return isAr ? "فائقة الأمان" : "Ultra Secure";
  }, [passwordScore, isAr]);

  const formatAuthError = (err: unknown): string => {
    const code =
      typeof err === "object" && err && "code" in err
        ? String((err as { code: string }).code)
        : "";
    if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
      return isAr
        ? "البريد الإلكتروني أو كلمة المرور غير صحيحة."
        : "Invalid email address or password.";
    }
    if (code === "auth/email-already-in-use") {
      return isAr
        ? "هذا البريد مسجل بالفعل. بدّل إلى «تسجيل الدخول»."
        : "This email is already registered. Switch to Sign In.";
    }
    if (code === "auth/operation-not-allowed") {
      return isAr
        ? "مزوّد تسجيل الدخول غير مفعّل بعد في لوحة Firebase."
        : "This sign-in provider is not enabled in Firebase yet.";
    }
    if (code === "auth/popup-closed-by-user") {
      return isAr ? "تم إغلاق نافذة تسجيل الدخول." : "Sign-in window was closed.";
    }
    if (code === "auth/weak-password") {
      return isAr ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل." : "Password must be at least 6 characters.";
    }
    return err instanceof Error
      ? err.message
      : isAr
        ? "حدث خطأ أثناء المصادقة. حاول مرة أخرى."
        : "Authentication failed. Please try again.";
  };

  const switchMode = (nextMode: AuthPortalMode) => {
    setMode(nextMode);
    setErrorMsg("");
    setInfoMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setSubmitting(true);
    try {
      if (mode === "reset") {
        await sendResetEmail(email.trim());
        setInfoMsg(
          isAr
            ? "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني."
            : "Password reset link has been sent to your email."
        );
      } else if (mode === "register") {
        if (password.length < 6) {
          setErrorMsg(
            isAr
              ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل."
              : "Password must be at least 6 characters."
          );
          return;
        }
        await signUpEmail({
          email: email.trim(),
          password,
          displayName: displayName.trim() || email.split("@")[0],
          phone: showExtendedRegisterFields ? phone.trim() : "",
          company: showExtendedRegisterFields ? company.trim() : "",
          preferredLocale: locale,
        });
        setPassword("");
        setInfoMsg(
          isAr
            ? "تم إنشاء حسابك وتفعيله بنجاح."
            : "Your account has been created successfully."
        );
        onSuccess?.();
      } else {
        await signInEmail(email.trim(), password);
        setPassword("");
        onSuccess?.();
      }
    } catch (err) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleProvider = async (provider: "google" | "apple") => {
    setErrorMsg("");
    setInfoMsg("");
    setSubmitting(true);
    try {
      if (provider === "google") {
        await signInGoogle(locale);
      } else {
        await signInApple(locale);
      }
      onSuccess?.();
    } catch (err) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  // Explicit dark/light classes that avoid globals.css bg-white override traps
  const rootBg = isDark
    ? "bg-[#020B1C] text-white"
    : "bg-[#F4F7FC] text-[#17243A]";

  const cardSurface = isDark
    ? "border-[#C8D4E6]/22 bg-[#0A2858]/78 text-white shadow-[0_32px_90px_-28px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(200,212,230,0.26)] backdrop-blur-2xl"
    : "border-[#C8D4E6]/85 bg-white/92 text-[#17243A] shadow-[0_28px_72px_-26px_rgba(7,31,73,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl";

  const tileSurface = isDark
    ? "border-[#C8D4E6]/20 bg-[#0A2858]/62 text-[#DCE6F4] backdrop-blur-xl"
    : "border-[#C8D4E6]/75 bg-white/85 text-[#071F49] backdrop-blur-xl";

  const inputSurface = isDark
    ? "border-[#C8D4E6]/24 bg-[#04122B]/88 text-white placeholder:text-[#94A7C2] focus:border-[#60A5FA] focus:shadow-[0_0_0_3px_rgba(96,165,250,0.22)]"
    : "border-[#C8D4E6] bg-[#F7F9FC]/95 text-[#17243A] placeholder:text-[#6682AA] focus:border-[#071F49] focus:shadow-[0_0_0_3px_rgba(7,31,73,0.12)]";

  const oauthGoogleSurface = isDark
    ? "border-[#C8D4E6]/30 bg-[#04122B]/90 text-white hover:border-[#60A5FA]/60 hover:bg-[#071F49]"
    : "border-[#C8D4E6] bg-[#F7F9FC] text-[#071F49] hover:border-[#071F49]/45 hover:bg-white";

  const headingTitle =
    mode === "register"
      ? isAr
        ? "افتح وصولك إلى منظومة AI"
        : "Unlock Your AI Ecosystem"
      : mode === "reset"
        ? isAr
          ? "استعادة مفاتيح الدخول"
          : "Restore Account Access"
        : isAr
          ? "بوابة الوصول الذكية"
          : "Executive AI Access";

  const headingSubtitle =
    mode === "register"
      ? isAr
        ? "حساب سحابي واحد للكورسات، البرومبتات، وتزامن التقدّم الفوري."
        : "One cloud account for courses, prompts, and real-time sync."
      : mode === "reset"
        ? isAr
          ? "أدخل بريدك الإلكتروني وسنرسل لك رابط استعادة آمن ومشفّر."
          : "Enter your email to receive a secure encrypted reset link."
        : isAr
          ? "تزامن لحظي لحسابك، كورساتك، وتقدّمك عبر جميع أجهزتك."
          : "Real-time sync for your account, courses, and progress across devices.";

  return (
    <div
      dir={dir}
      data-native-app-shell={isSheet || isNative ? "true" : undefined}
      className={cn(
        isSheet
          ? "fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden"
          : "relative min-h-[100dvh] w-full overflow-x-hidden",
        rootBg
      )}
    >
      {/* ═══ LIVING NEURAL-ARCHITECTURAL BACKDROP ═══ */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ position: isSheet ? "fixed" : "absolute" }}
      >
        {/* Base directional gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? "radial-gradient(120% 70% at 50% -10%, #0D3475 0%, #071F49 40%, #020B1C 100%)"
              : "radial-gradient(120% 70% at 50% -10%, #DCE7F7 0%, #F4F7FC 45%, #FFFFFF 100%)",
          }}
        />

        {/* Ambient drifting cool ice-blue glows */}
        <div
          className="absolute -start-24 -top-20 h-[340px] w-[340px] rounded-full blur-[90px]"
          style={{
            background: isDark ? "rgba(59, 130, 246, 0.24)" : "rgba(59, 130, 246, 0.16)",
            animation: "heroMotionDriftA 18s ease-in-out infinite alternate",
          }}
        />
        <div
          className="absolute -bottom-24 -end-20 h-[320px] w-[320px] rounded-full blur-[95px]"
          style={{
            background: isDark ? "rgba(148, 167, 194, 0.18)" : "rgba(7, 31, 73, 0.10)",
            animation: "heroMotionDriftB 22s ease-in-out infinite alternate",
          }}
        />

        {/* Precision 36px blueprint grid with soft radial fade */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: isDark
              ? "linear-gradient(rgba(200,212,230,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(200,212,230,0.08) 1px, transparent 1px)"
              : "linear-gradient(rgba(7,31,73,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(7,31,73,0.055) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage: "radial-gradient(ellipse 85% 75% at 50% 35%, black 35%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 35%, black 35%, transparent 100%)",
          }}
        />

        {/* Animated Neural Circuit SVG Curves */}
        <svg
          viewBox="0 0 800 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d="M-40 180 C160 120, 260 280, 400 220 C540 160, 660 250, 840 140"
            fill="none"
            stroke={isDark ? "rgba(96,165,250,0.22)" : "rgba(7,31,73,0.12)"}
            strokeWidth="1.2"
            strokeDasharray="10 12"
            style={{ animation: "heroGeoDashFlow 26s linear infinite" }}
          />
          <path
            d="M-40 620 C180 540, 280 710, 440 630 C600 550, 700 660, 840 590"
            fill="none"
            stroke={isDark ? "rgba(200,212,230,0.16)" : "rgba(7,31,73,0.09)"}
            strokeWidth="1"
            strokeDasharray="6 14"
            style={{ animation: "heroGeoDashFlow 32s linear infinite reverse" }}
          />
          <circle
            cx="150"
            cy="210"
            r="3"
            fill={isDark ? "#60A5FA" : "#071F49"}
            className="ae-auth-node-pulse"
          />
          <circle
            cx="650"
            cy="195"
            r="2.5"
            fill={isDark ? "#C8D4E6" : "#3B82F6"}
            className="ae-auth-node-pulse"
          />
          <circle
            cx="240"
            cy="635"
            r="2.5"
            fill={isDark ? "#60A5FA" : "#071F49"}
            className="ae-auth-node-pulse"
          />
          <circle
            cx="620"
            cy="605"
            r="3"
            fill={isDark ? "#C8D4E6" : "#3B82F6"}
            className="ae-auth-node-pulse"
          />
        </svg>
      </div>

      {/* ═══ FOREGROUND CONTENT ═══ */}
      <div
        className={cn(
          "relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[460px] flex-col items-center px-4",
          isSheet
            ? "justify-start py-5"
            : isNative
              ? "justify-center py-6"
              : "justify-center pt-6 pb-28 sm:py-12"
        )}
        style={{
          paddingTop: isSheet || isNative ? "calc(env(safe-area-inset-top, 44px) + 14px)" : undefined,
          paddingBottom: isSheet || isNative ? "max(env(safe-area-inset-bottom), 28px)" : undefined,
        }}
      >
        {/* Top Utility Row (Close button for sheet / Back pill for ?source=app) */}
        {(isSheet && onClose) || backHref ? (
          <div className="mb-3 flex w-full items-center justify-between">
            {backHref ? (
              <Link
                href={backHref}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition",
                  tileSurface
                )}
              >
                <BackArrow className="h-3.5 w-3.5" />
                <span>{isAr ? "العودة للتطبيق" : "Back to App"}</span>
              </Link>
            ) : (
              <span className={cn("font-mono text-[10px] font-semibold tracking-[0.18em] uppercase", isDark ? "text-[#94A7C2]" : "text-[#4A6284]")}>
                AE · GATEWAY
              </span>
            )}

            {isSheet && onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? "إغلاق" : "Close"}
                className={cn(
                  "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition active:scale-95",
                  tileSurface
                )}
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : null}

        {/* ═══ 3D ORBITAL AE BIOMETRIC ACCESS CREST ═══ */}
        <div className="mb-4 flex flex-col items-center text-center">
          <div className="relative flex h-[96px] w-[96px] items-center justify-center sm:h-[108px] sm:w-[108px]">
            {/* Outer Orbital Ring */}
            <svg
              viewBox="0 0 120 120"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              style={{ animation: "heroGeoSlowSpin 28s linear infinite" }}
            >
              <circle
                cx="60"
                cy="60"
                r="56"
                fill="none"
                stroke={isDark ? "rgba(200,212,230,0.28)" : "rgba(7,31,73,0.18)"}
                strokeWidth="1"
                strokeDasharray="18 10 4 10"
              />
              <circle cx="60" cy="4" r="2.2" fill={isDark ? "#60A5FA" : "#071F49"} />
              <circle cx="60" cy="116" r="1.8" fill={isDark ? "#C8D4E6" : "#3B82F6"} />
            </svg>

            {/* Inner Counter-Rotating Ring */}
            <svg
              viewBox="0 0 120 120"
              aria-hidden="true"
              className="pointer-events-none absolute inset-[8px] h-[calc(100%-16px)] w-[calc(100%-16px)]"
              style={{ animation: "heroGeoSlowSpinReverse 42s linear infinite" }}
            >
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke={isDark ? "rgba(96,165,250,0.42)" : "rgba(7,31,73,0.26)"}
                strokeWidth="1.2"
                strokeDasharray="6 8"
              />
            </svg>

            {/* 3D Floating Frosted Emblem Core with Platinum Scan Line */}
            <div
              className={cn(
                "relative flex h-[62px] w-[62px] items-center justify-center overflow-hidden rounded-[20px] border sm:h-[68px] sm:w-[68px]",
                isDark
                  ? "border-[#C8D4E6]/35 bg-[#071F49]/90 shadow-[0_14px_34px_-10px_rgba(59,130,246,0.5),inset_0_1px_0_rgba(255,255,255,0.28)]"
                  : "border-[#071F49]/20 bg-[#071F49] shadow-[0_16px_32px_-12px_rgba(7,31,73,0.45),inset_0_1px_0_rgba(200,212,230,0.4)]"
              )}
              style={{ animation: "heroFrameOrbit3D 9s ease-in-out infinite" }}
            >
              <img
                src={withBasePath("/brand/ae-infinity.png")}
                alt="AE Eagle Emblem"
                className="h-11 w-11 object-contain p-0.5 sm:h-12 sm:w-12"
              />
              {/* Vertical subtle platinum scan sweep */}
              <span
                aria-hidden="true"
                className="ae-auth-scan-line pointer-events-none absolute inset-x-0 top-0 h-[14px]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(200,212,230,0) 0%, rgba(96,165,250,0.48) 55%, rgba(255,255,255,0.75) 100%)",
                }}
              />
            </div>
          </div>

          {/* Monospace Live Access Status (NO pill background!) */}
          <div className="mt-2.5 flex items-center gap-2">
            <span className="ae-auth-node-pulse h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
            <span
              dir="ltr"
              className={cn(
                "font-mono text-[10px] font-bold uppercase tracking-[0.2em]",
                isDark ? "text-[#C8D4E6]" : "text-[#4A6284]"
              )}
            >
              {isAr ? "AE · AI CLOUD ACCESS · ENCRYPTED" : "AE · AI CLOUD ACCESS · ENCRYPTED"}
            </span>
          </div>

          <BrandWordmark
            size="sm"
            className={cn(
              "mt-2 h-[20px] w-auto sm:h-[22px]",
              isDark && "brightness-125 drop-shadow-[0_2px_12px_rgba(200,212,230,0.28)]"
            )}
          />

          <h1
            className={cn(
              "mt-2 text-2xl font-black tracking-tight sm:text-[26px]",
              isDark ? "text-white" : "text-[#071F49]"
            )}
          >
            {headingTitle}
          </h1>
          <p
            className={cn(
              "mt-1 max-w-[360px] text-xs leading-relaxed sm:text-[13px]",
              isDark ? "text-[#C8D4E6]" : "text-[#4A6284]"
            )}
          >
            {headingSubtitle}
          </p>
        </div>

        {/* ═══ 3-TILE FUTURISTIC CLOUD SYNC STRIP ═══ */}
        <div className="mb-4 grid w-full grid-cols-3 gap-2">
          {[
            {
              icon: Radio,
              label: isAr ? "تحديث فوري" : "Live Sync",
            },
            {
              icon: Layers,
              label: isAr ? "حفظ التقدّم" : "Progress",
            },
            {
              icon: ShieldCheck,
              label: isAr ? "وصول مشفّر" : "Encrypted",
            },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-2xl border px-2 py-2.5 text-[11px] font-bold",
                tileSurface
              )}
            >
              <Icon className={cn("h-3.5 w-3.5 shrink-0", isDark ? "text-[#60A5FA]" : "text-[#071F49]")} />
              <span className="truncate">{label}</span>
            </div>
          ))}
        </div>

        {/* ═══ FROSTED GLASS ACCESS CONSOLE CARD ═══ */}
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-[28px] border p-5 sm:p-6",
            cardSurface
          )}
        >
          {/* Top 1px Platinum Light Edge Highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px"
            style={{
              background: isDark
                ? "linear-gradient(90deg, transparent, rgba(200,212,230,0.75), transparent)"
                : "linear-gradient(90deg, transparent, rgba(7,31,73,0.35), transparent)",
            }}
          />

          <div className="space-y-4">
            {/* Sliding Segmented Mode Switcher */}
            {mode !== "reset" && (
              <div
                className={cn(
                  "grid grid-cols-2 gap-1 rounded-2xl border p-1",
                  isDark
                    ? "border-[#C8D4E6]/20 bg-[#04122B]/75"
                    : "border-[#DCE4F0] bg-[#EDF2F9]"
                )}
              >
                {(["login", "register"] as const).map((tab) => {
                  const active = mode === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => switchMode(tab)}
                      className={cn(
                        "min-h-10 cursor-pointer rounded-xl px-3 text-xs font-extrabold transition-all",
                        active
                          ? "ae-btn-primary bg-[#071F49] text-white shadow-sm"
                          : isDark
                            ? "text-[#C8D4E6] hover:text-white"
                            : "text-[#4A6284] hover:text-[#071F49]"
                      )}
                    >
                      {tab === "login"
                        ? isAr
                          ? "تسجيل الدخول"
                          : "Sign In"
                        : isAr
                          ? "إنشاء حساب"
                          : "Create Account"}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Inline Status Alerts */}
            {errorMsg && (
              <div
                role="alert"
                className={cn(
                  "rounded-2xl border px-3.5 py-2.5 text-xs font-semibold leading-relaxed",
                  isDark
                    ? "border-[#60A5FA]/50 bg-[#04122B]/90 text-white"
                    : "border-[#071F49]/30 bg-[#EEF3FA] text-[#071F49]"
                )}
              >
                {errorMsg}
              </div>
            )}
            {infoMsg && (
              <div
                role="status"
                className={cn(
                  "rounded-2xl border px-3.5 py-2.5 text-xs font-semibold leading-relaxed",
                  isDark
                    ? "border-[#60A5FA]/55 bg-[#04122B]/90 text-[#DCE6F4]"
                    : "border-[#071F49]/25 bg-[#F4F7FC] text-[#071F49]"
                )}
              >
                {infoMsg}
              </div>
            )}

            {/* Native & Web OAuth Row (Google + Apple Sign-In) */}
            {mode !== "reset" && (
              <>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => handleProvider("google")}
                    className="ae-btn-primary flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border border-[#DADCE0] !bg-white px-4 text-[13px] font-bold !text-[#1F1F1F] shadow-[0_1px_2px_rgba(60,64,67,0.12)] transition hover:!bg-[#F8F9FA] active:scale-[0.99] disabled:opacity-60"
                  >
                    <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                      <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z" />
                      <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z" />
                      <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
                    </svg>
                    <span>{isAr ? "المتابعة بحساب Google" : "Continue with Google"}</span>
                  </button>

                  {(!isNative || Capacitor.getPlatform() !== "android") && (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleProvider("apple")}
                      className={cn(
                        "ae-btn-primary flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border px-4 text-[13px] font-bold shadow-[0_2px_8px_rgba(0,0,0,0.22)] transition active:scale-[0.99] disabled:opacity-60",
                        isDark
                          ? "border-white/25 !bg-black !text-white hover:!bg-[#141414]"
                          : "border-black !bg-black !text-white hover:!bg-[#1A1A1A]"
                      )}
                    >
                      <svg className="h-[18px] w-[18px] shrink-0 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M16.36 12.76c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.34-.14-2.64.8-3.32.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.58 2.18-1.54 2.66-.39 6.6 1.09 8.75.73 1.05 1.59 2.23 2.72 2.19 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.69.71 2.85.69 1.18-.02 1.92-1.07 2.64-2.12.83-1.22 1.17-2.4 1.19-2.46-.03-.01-2.24-.86-2.26-3.52zm-2.19-6.51c.61-.74 1.02-1.77.91-2.8-.88.04-1.95.59-2.58 1.32-.56.65-1.06 1.7-.92 2.7.98.08 1.98-.49 2.59-1.22z" />
                      </svg>
                      <span>{isAr ? "المتابعة بحساب Apple" : "Continue with Apple"}</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span className={cn("h-px flex-1", isDark ? "bg-[#C8D4E6]/20" : "bg-[#DCE2EA]")} />
                  <span className={cn("shrink-0 whitespace-nowrap text-[11px] font-semibold", isDark ? "text-[#C8D4E6]" : "text-[#4A6284]")}>
                    {isAr ? "أو بالبريد الإلكتروني" : "or with email"}
                  </span>
                  <span className={cn("h-px flex-1", isDark ? "bg-[#C8D4E6]/20" : "bg-[#DCE2EA]")} />
                </div>
              </>
            )}

            {/* Illuminated Tactile Glass Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === "register" && (
                <div className="relative">
                  <User className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder={isAr ? "الاسم الكامل" : "Full Name"}
                    className={cn(
                      "min-h-12 w-full rounded-2xl border py-3 pe-4 ps-10 text-base outline-none transition",
                      inputSurface
                    )}
                  />
                </div>
              )}

              <div className="relative">
                <Mail className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isAr ? "البريد الإلكتروني" : "Email Address"}
                  className={cn(
                    "min-h-12 w-full rounded-2xl border py-3 pe-4 ps-10 text-base outline-none transition",
                    inputSurface
                  )}
                />
              </div>

              {mode === "register" && showExtendedRegisterFields && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="relative">
                    <Phone className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
                    <input
                      type="tel"
                      dir="ltr"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={isAr ? "رقم الهاتف (اختياري)" : "Phone (optional)"}
                      className={cn(
                        "min-h-12 w-full rounded-2xl border py-3 pe-3 ps-10 text-base outline-none transition",
                        inputSurface
                      )}
                    />
                  </div>
                  <div className="relative">
                    <Building2 className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
                    <input
                      type="text"
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={isAr ? "الشركة (اختياري)" : "Company (optional)"}
                      className={cn(
                        "min-h-12 w-full rounded-2xl border py-3 pe-3 ps-10 text-base outline-none transition",
                        inputSurface
                      )}
                    />
                  </div>
                </div>
              )}

              {mode !== "reset" && (
                <div className="space-y-2">
                  <div className="relative">
                    <Lock className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={mode === "register" ? 6 : undefined}
                      autoComplete={mode === "register" ? "new-password" : "current-password"}
                      dir="ltr"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={isAr ? "كلمة المرور" : "Password"}
                      className={cn(
                        "min-h-12 w-full rounded-2xl border py-3 pe-11 ps-10 text-base outline-none transition",
                        inputSurface
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={
                        showPassword
                          ? isAr
                            ? "إخفاء كلمة المرور"
                            : "Hide password"
                          : isAr
                            ? "إظهار كلمة المرور"
                            : "Show password"
                      }
                      className="absolute end-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#6682AA] transition hover:text-[#60A5FA]"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {/* Live 4-Segment Platinum/Ice-Blue Password Strength Indicator */}
                  {mode === "register" && password.length > 0 && (
                    <div className="space-y-1 px-1">
                      <div className="grid grid-cols-4 gap-1.5">
                        {[1, 2, 3, 4].map((seg) => {
                          const filled = passwordScore >= seg;
                          return (
                            <span
                              key={seg}
                              className={cn(
                                "h-1.5 rounded-full transition-all duration-300",
                                filled
                                  ? passwordScore >= 3
                                    ? isDark
                                      ? "bg-[#60A5FA]"
                                      : "bg-[#071F49]"
                                    : isDark
                                      ? "bg-[#C8D4E6]"
                                      : "bg-[#3B82F6]"
                                  : isDark
                                    ? "bg-[#C8D4E6]/18"
                                    : "bg-[#DCE4F0]"
                              )}
                            />
                          );
                        })}
                      </div>
                      <p className={cn("text-[10px] font-bold", isDark ? "text-[#C8D4E6]" : "text-[#4A6284]")}>
                        {isAr ? `قوة كلمة المرور: ${strengthLabel}` : `Password strength: ${strengthLabel}`}
                      </p>
                    </div>
                  )}

                  {mode === "login" && (
                    <div className="flex justify-end px-1">
                      <button
                        type="button"
                        onClick={() => switchMode("reset")}
                        className={cn(
                          "cursor-pointer text-[11px] font-bold transition hover:underline",
                          isDark ? "text-[#C8D4E6] hover:text-white" : "text-[#4A6284] hover:text-[#071F49]"
                        )}
                      >
                        {isAr ? "نسيت كلمة المرور؟" : "Forgot password?"}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Sculpted Primary Action CTA */}
              <button
                type="submit"
                disabled={submitting}
                className="ae-btn-primary mt-1 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#071F49] px-5 text-sm font-black text-white shadow-[0_14px_32px_-12px_rgba(7,31,73,0.6)] transition active:scale-[0.99] disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <span>
                      {mode === "register"
                        ? isAr
                          ? "إنشاء الحساب الآن"
                          : "Create Account Now"
                        : mode === "reset"
                          ? isAr
                            ? "إرسال رابط الاستعادة"
                            : "Send Reset Link"
                          : isAr
                            ? "تسجيل الدخول"
                            : "Sign In"}
                    </span>
                    <CtaArrow className="h-4 w-4 shrink-0" />
                  </>
                )}
              </button>
            </form>

            {/* Back to Sign In link when in reset mode */}
            {mode === "reset" && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className={cn(
                    "cursor-pointer text-xs font-bold underline",
                    isDark ? "text-[#C8D4E6] hover:text-white" : "text-[#071F49]"
                  )}
                >
                  {isAr ? "العودة إلى تسجيل الدخول" : "Back to Sign In"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ═══ ENCRYPTED FOOTER STAMP ═══ */}
        <div
          className={cn(
            "mt-4 flex items-center justify-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.14em]",
            isDark ? "text-[#94A7C2]" : "text-[#6682AA]"
          )}
        >
          <Lock className="h-3 w-3 shrink-0" />
          <span dir="ltr">Firebase Cloud Auth · TLS 1.3</span>
        </div>
      </div>
    </div>
  );
}
