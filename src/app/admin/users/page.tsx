"use client";

import React, { useEffect, useState } from "react";
import { Download, Mail, MessageCircle, Search, ShieldCheck, UserCheck } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { adminCreateDocument, adminListCollection } from "@/lib/firebase/firestore-service";
import { downloadCsv } from "@/lib/admin/export-csv";
import type { UserProfile } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";
import { formatFirestoreDate } from "@/lib/utils";

export default function AdminUsersPage() {
  const { locale } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [users, setUsers] = useState<Array<UserProfile & { id: string }>>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const list = await adminListCollection<UserProfile & { id: string }>("users", 300);
      setUsers(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers().catch(() => setLoading(false));
  }, []);

  const addUserToCrm = async (u: UserProfile) => {
    if (!user) return;
    await adminCreateDocument(
      "clients",
      {
        name: u.displayName || u.email,
        email: u.email,
        phone: u.phone || "",
        company: u.company || "",
        source: "client-portal",
        interestType: "consultation",
        status: "lead",
        internalNotes: `Registered user (${u.uid})`,
      },
      { uid: user.uid, email: user.email || "" },
      `Added registered user ${u.email} to CRM`
    );
    showToast(locale === "ar" ? "تمت إضافة المستخدم إلى CRM." : "User added to CRM.", "success");
  };

  const q = search.trim().toLowerCase();
  const filtered = users.filter(
    (u) =>
      !q ||
      (u.displayName || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q) ||
      (u.phone || "").toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F49]">
            {locale === "ar" ? "المستخدمون المسجلون" : "Registered Users"}
          </h1>
          <p className="text-xs text-[#6682AA]">
            {locale === "ar"
              ? `إجمالي الحسابات المسجلة على الموقع والتطبيق: ${users.length}`
              : `Total registered accounts across website & mobile app: ${users.length}`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              downloadCsv(
                `registered-users-${new Date().toISOString().slice(0, 10)}.csv`,
                ["Name", "Email", "Phone", "Company", "Role", "Verified"],
                filtered.map((u) => [u.displayName || "", u.email || "", u.phone || "", u.company || "", u.role || "client", u.emailVerified ? "Yes" : "No"])
              )
            }
          >
            <Download className="h-3.5 w-3.5" />
            <span>{locale === "ar" ? "تصدير CSV" : "Export CSV"}</span>
          </Button>
          <Badge variant="navy">
            <UserCheck className="me-1 h-3.5 w-3.5" />
            {users.length}
          </Badge>
        </div>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={locale === "ar" ? "ابحث بالاسم أو الإيميل أو الهاتف..." : "Search by name, email or phone..."}
          className="w-full rounded-xl border border-[#DCE2EA] bg-white py-2.5 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
        />
      </div>

      {loading ? (
        <GlassCard className="py-10 text-center text-sm text-[#6682AA]">
          {locale === "ar" ? "جاري تحميل المستخدمين..." : "Loading users..."}
        </GlassCard>
      ) : filtered.length === 0 ? (
        <GlassCard className="py-10 text-center text-sm text-[#6682AA]">
          {locale === "ar" ? "لا يوجد مستخدمون مسجلون بعد." : "No registered users yet."}
        </GlassCard>
      ) : (
        <div className="space-y-3">
          {filtered.map((u) => {
            const cleanPhone = (u.phone || "").replace(/[^\d+]/g, "").replace(/^\+/, "");
            return (
              <GlassCard key={u.uid} strong className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-[#071F49]">{u.displayName || u.email}</h3>
                    <Badge variant={u.role === "admin" ? "navy" : "blue"}>{u.role || "client"}</Badge>
                    {u.emailVerified && (
                      <Badge variant="success">
                        <ShieldCheck className="me-1 h-3 w-3" />
                        {locale === "ar" ? "موثّق" : "Verified"}
                      </Badge>
                    )}
                    {u.deletionRequested && (
                      <Badge variant="danger">
                        {locale === "ar" ? "طلب حذف حساب" : "Deletion Requested"}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-[#6682AA]">
                    {u.email} {u.phone ? `• ${u.phone}` : ""} {u.company ? `• ${u.company}` : ""}
                  </p>
                  {Boolean(u.createdAt) && (
                    <p className="text-[11px] text-[#6682AA]">
                      {locale === "ar" ? "تاريخ التسجيل: " : "Joined: "}
                      {formatFirestoreDate(u.createdAt, locale)}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${u.email}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#DCE2EA] bg-white px-2.5 py-1.5 text-xs font-bold text-[#071F49] hover:bg-[#F7F8FA]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{locale === "ar" ? "إيميل" : "Email"}</span>
                  </a>
                  {cleanPhone && (
                    <a
                      href={`https://wa.me/${cleanPhone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-[#DCE2EA] bg-white px-2.5 py-1.5 text-xs font-bold text-[#071F49] hover:bg-[#F7F8FA]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{locale === "ar" ? "واتساب" : "WhatsApp"}</span>
                    </a>
                  )}
                  <Button size="sm" variant="secondary" onClick={() => addUserToCrm(u)}>
                    {locale === "ar" ? "إضافة لـ CRM" : "Add to CRM"}
                  </Button>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
