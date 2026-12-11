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
  const { user, loading, signUpEmail, signInGoogle } = useAuth();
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

        <Button
          type="button"
          variant="secondary"
          size="lg"
          className="w-full"
          loading={submitting}
          onClick={() => signInGoogle(locale).catch((e) => showToast(String(e), "error"))}
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#071F49] text-[11px] font-bold text-white">
            G
          </span>
          <span>{dict.auth.googleBtn}</span>
        </Button>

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
