"use client";

import React, { useState } from "react";
import Link from "next/link";
import { KeyRound, Mail } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

export default function ForgotPasswordPage() {
  const { locale, dict } = useLocale();
  const { sendResetEmail } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await sendResetEmail(email);
      setSent(true);
      showToast(
        locale === "ar"
          ? "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك."
          : "Password reset email sent.",
        "success"
      );
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to send reset link.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center justify-center px-4 py-12">
      <GlassCard strong className="w-full space-y-6 p-6 sm:p-8">
        <div className="flex flex-col items-center space-y-2 text-center">
          <BrandLogo size="lg" />
          <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.auth.forgotTitle}</h1>
          <p className="text-xs text-[#17243A]/75 sm:text-sm">{dict.auth.forgotSubtitle}</p>
        </div>

        {sent ? (
          <div className="space-y-4 text-center">
            <p className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
              {locale === "ar"
                ? "تحقق من صندوق الوارد (أو البريد غير الهام) واتبع الرابط لاستعادة كلمة المرور."
                : "Please check your inbox and follow the reset link."}
            </p>
            <Link href="/auth/login">
              <Button className="w-full">{dict.auth.loginLink}</Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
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

            <Button type="submit" size="lg" className="w-full" loading={submitting}>
              <KeyRound className="h-4 w-4" />
              <span>{dict.auth.resetBtn}</span>
            </Button>
          </form>
        )}

        <p className="text-center text-xs">
          <Link href="/auth/login" className="font-semibold text-[#6682AA] hover:text-[#071F49]">
            {dict.auth.loginLink}
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}
