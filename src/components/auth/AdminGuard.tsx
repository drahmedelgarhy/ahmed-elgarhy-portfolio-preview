"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { Button } from "../ui/Button";
import { GlassCard } from "../ui/GlassCard";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { locale } = useLocale();
  const { user, isAdmin, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth/login?next=/admin");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#071F49]" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-lg items-center justify-center px-4">
        <GlassCard strong className="w-full space-y-5 text-center p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-700">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-extrabold text-[#071F49]">
            {locale === "ar" ? "لوحة التحكم مخصصة للمالك فقط" : "Owner-Only Access"}
          </h1>
          <p className="text-sm leading-relaxed text-[#17243A]/75">
            {locale === "ar"
              ? "حسابك الحالي مسجل كعميل. للوصول إلى مركز تحكم أحمد الجارحي يجب تسجيل الدخول بحساب المالك المعتمد والمؤكد بريده الإلكتروني."
              : "Your current account has Client privileges. Only the verified platform owner can access Ahmed Elgarhy Control Center."}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/portal">
              <Button>{locale === "ar" ? "الانتقال لبوابة العملاء" : "Go to Client Portal"}</Button>
            </Link>
            <Button variant="secondary" onClick={() => logout()}>
              {locale === "ar" ? "تسجيل الخروج" : "Sign Out"}
            </Button>
          </div>
        </GlassCard>
      </div>
    );
  }

  return <>{children}</>;
}
