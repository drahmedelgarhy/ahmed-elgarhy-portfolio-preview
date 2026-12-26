"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, Lock, Mail, Phone, User, UserPlus } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

export default function RegisterPage() {
  const router = useRouter();
  const { locale, dict } = useLocale();
  const { user, loading, signUpEmail, signInGoogle, signInApple } = useAuth();
  const { showToast } = useToast();

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/portal");
    }
  }, [loading, user, router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      showToast(
        locale === "ar"
          ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل."
          : "Password must be at least 6 characters.",
        "error"
      );
      return;
    }

    setSubmitting(true);
    try {
      await signUpEmail({
        email,
        password,
        displayName,
        phone,
        company,
        preferredLocale: locale,
      });
      showToast(
        locale === "ar"
          ? "تم إنشاء الحساب وإرسال رابط التفعيل لبريدك الإلكتروني."
          : "Account created. A verification link has been sent to your email.",
        "success"
      );
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Registration failed.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[85vh] max-w-md items-center justify-center px-4 py-12">
      <GlassCard strong className="w-full space-y-6 p-6 sm:p-8">
        <div className="flex flex-col items-center space-y-2 text-center">
          <BrandLogo size="lg" />
          <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.auth.registerTitle}</h1>
          <p className="text-xs leading-relaxed text-[#17243A]/75 sm:text-sm">
            {dict.auth.registerSubtitle}
          </p>
        </div>

        <div className="space-y-2.5">
          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="w-full"
            loading={submitting}
            onClick={() => signInGoogle(locale).catch((e) => showToast(String(e), "error"))}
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
            onClick={() => signInApple(locale).catch((e) => showToast(String(e), "error"))}
          >
            <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16.36 12.76c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.34-.14-2.64.8-3.32.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.58 2.18-1.54 2.66-.39 6.6 1.09 8.75.73 1.05 1.59 2.23 2.72 2.19 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.69.71 2.85.69 1.18-.02 1.92-1.07 2.64-2.12.83-1.22 1.17-2.4 1.19-2.46-.03-.01-2.24-.86-2.26-3.52zm-2.19-6.51c.61-.74 1.02-1.77.91-2.8-.88.04-1.95.59-2.58 1.32-.56.65-1.06 1.7-.92 2.7.98.08 1.98-.49 2.59-1.22z" />
            </svg>
            <span>{dict.auth.appleBtn}</span>
          </Button>
        </div>

        <form onSubmit={handleRegister} className="space-y-3.5">
          <div className="relative">
            <User className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={dict.auth.fullName}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white py-3 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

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
            <Phone className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={dict.auth.phone}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white py-3 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <div className="relative">
            <Building2 className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={dict.auth.company}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white py-3 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={dict.auth.password}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white py-3 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <Button type="submit" size="lg" className="w-full" loading={submitting}>
            <UserPlus className="h-4 w-4" />
            <span>{dict.auth.registerBtn}</span>
          </Button>
        </form>

        <p className="text-center text-xs text-[#17243A]/80">
          {dict.auth.hasAccount}{" "}
          <Link href="/auth/login" className="font-bold text-[#071F49] underline">
            {dict.auth.loginLink}
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}
