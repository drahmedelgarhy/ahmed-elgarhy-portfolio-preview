"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Eye,
  FolderKanban,
  Handshake,
  Mail,
  RefreshCw,
  UserCheck,
  Users,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  adminListCollection,
  syncVerifiedContentToFirestore,
} from "@/lib/firebase/firestore-service";
import { COURSES_CATALOG } from "@/data/courses";
import { getCatalogRealMetrics } from "@/lib/courses/course-metrics";
import type {
  ActivityLogItem,
  AnalyticsEvent,
  ClientRecord,
  InquiryItem,
  OpportunityItem,
  ProjectItem,
  UserProfile,
} from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";
import { formatFirestoreDate } from "@/lib/utils";

export default function AdminOverviewPage() {
  const { locale, dict } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [analytics, setAnalytics] = useState<AnalyticsEvent[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [registeredUsers, setRegisteredUsers] = useState<Array<UserProfile & { id: string }>>([]);
  const [logs, setLogs] = useState<ActivityLogItem[]>([]);
  const [syncing, setSyncing] = useState(false);

  const academyMetrics = getCatalogRealMetrics(COURSES_CATALOG);

  const loadOverview = async () => {
    try {
      const [a, inq, cls, opp, prj, usr, act] = await Promise.all([
        adminListCollection<AnalyticsEvent>("analytics", 300),
        adminListCollection<InquiryItem>("inquiries", 200),
        adminListCollection<ClientRecord>("clients", 200),
        adminListCollection<OpportunityItem>("opportunities", 200),
        adminListCollection<ProjectItem>("projects", 100),
        adminListCollection<UserProfile & { id: string }>("users", 300),
        adminListCollection<ActivityLogItem>("activity_logs", 30),
      ]);
      setAnalytics(a);
      setInquiries(inq);
      setClients(cls);
      setOpportunities(opp);
      setProjects(prj);
      setRegisteredUsers(usr);
      setLogs(act);
    } catch {
      // Errors surface gracefully if Firestore is not yet enabled.
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleSync = async () => {
    if (!user) return;
    setSyncing(true);
    try {
      const count = await syncVerifiedContentToFirestore({
        uid: user.uid,
        email: user.email || "",
      });
      showToast(
        locale === "ar"
          ? `تمت مزامنة ${count} سجلًا رسميًا مع Firestore بنجاح.`
          : `Synchronized ${count} verified records to Firestore.`,
        "success"
      );
      await loadOverview();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Sync failed.", "error");
    } finally {
      setSyncing(false);
    }
  };

  const pageViews = analytics.filter((e) => e.eventType === "pageview").length;
  const newRequestsCount =
    inquiries.filter((i) => i.status === "new").length +
    opportunities.filter((o) => o.status === "new").length;
  const jobCount =
    inquiries.filter((i) => i.type === "job").length +
    opportunities.filter((o) => o.type === "job_opportunity").length;
  const collabCount =
    inquiries.filter((i) => i.type === "collaboration" || i.type === "partnership").length +
    opportunities.filter(
      (o) =>
        o.type === "business_partnership" ||
        o.type === "real_estate_collaboration" ||
        o.type === "marketing_project"
    ).length;
  const activeProjects = projects.filter((p) => p.status === "published").length;
  const completedOpps = opportunities.filter((o) => o.status === "completed").length;

  const mobileCount = analytics.filter((e) => e.deviceType === "mobile").length;
  const desktopCount = analytics.filter((e) => e.deviceType === "desktop").length;
  const tabletCount = analytics.filter((e) => e.deviceType === "tablet").length;
  const totalDevices = Math.max(1, mobileCount + desktopCount + tabletCount);

  return (
    <div className="space-y-6">
      <GlassCard strong className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.title}</h1>
          <p className="text-sm text-[#6682AA]">
            {locale === "ar"
              ? "مركز الإدارة التنفيذي لمحتوى المنصة والعملاء والفرص والمشاريع"
              : "Executive Control Center for CMS, Portfolio, CRM, Opportunities & Security"}
          </p>
        </div>

        <Button onClick={handleSync} loading={syncing}>
          <RefreshCw className="h-4 w-4" />
          <span>
            {locale === "ar"
              ? "مزامنة المحتوى الرسمي مع Firestore"
              : "Sync Verified Content to Firestore"}
          </span>
        </Button>
      </GlassCard>

      {/* KPIs Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/admin/analytics" className="block transition hover:-translate-y-0.5">
          <GlassCard className="h-full space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6682AA]">
              <span>{locale === "ar" ? "إجمالي الزيارات" : "Total Pageviews"}</span>
              <Eye className="h-4 w-4 text-[#071F49]" />
            </div>
            <p className="text-3xl font-extrabold text-[#071F49]">{pageViews}</p>
          </GlassCard>
        </Link>

        <Link href="/admin/messages?tab=inquiries" className="block transition hover:-translate-y-0.5">
          <GlassCard className="h-full space-y-1.5 border-[#071F49]/25">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6682AA]">
              <span>{locale === "ar" ? "الرسائل والطلبات" : "Inquiries & Requests"}</span>
              <Mail className="h-4 w-4 text-[#071F49]" />
            </div>
            <p className="text-3xl font-extrabold text-[#071F49]">
              {inquiries.length + opportunities.length}
            </p>
            <p className="text-xs font-bold text-red-600">
              {newRequestsCount} {locale === "ar" ? "جديد · اضغط للعرض" : "new · click to view"}
            </p>
          </GlassCard>
        </Link>

        <Link href="/admin/crm" className="block transition hover:-translate-y-0.5">
          <GlassCard className="h-full space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6682AA]">
              <span>{locale === "ar" ? "سجلات العملاء (CRM)" : "CRM Clients"}</span>
              <Users className="h-4 w-4 text-[#071F49]" />
            </div>
            <p className="text-3xl font-extrabold text-[#071F49]">{clients.length}</p>
          </GlassCard>
        </Link>

        <Link href="/admin/collaborations" className="block transition hover:-translate-y-0.5">
          <GlassCard className="h-full space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6682AA]">
              <span>{locale === "ar" ? "فرص العمل والتعاون" : "Jobs & Collaborations"}</span>
              <Handshake className="h-4 w-4 text-[#071F49]" />
            </div>
            <p className="text-3xl font-extrabold text-[#071F49]">{jobCount + collabCount}</p>
            <p className="text-xs text-[#6682AA]">
              {jobCount} {locale === "ar" ? "توظيف" : "jobs"} • {collabCount}{" "}
              {locale === "ar" ? "تعاون" : "collabs"}
            </p>
          </GlassCard>
        </Link>

        <Link href="/admin/users" className="block transition hover:-translate-y-0.5">
          <GlassCard className="h-full space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6682AA]">
              <span>{locale === "ar" ? "المستخدمون المسجلون" : "Registered Users"}</span>
              <UserCheck className="h-4 w-4 text-[#071F49]" />
            </div>
            <p className="text-3xl font-extrabold text-[#071F49]">{registeredUsers.length}</p>
            <p className="text-xs text-[#6682AA]">
              {locale === "ar" ? "حسابات الموقع والتطبيق" : "Website & App accounts"}
            </p>
          </GlassCard>
        </Link>

        <Link href="/admin/courses" className="block transition hover:-translate-y-0.5">
          <GlassCard className="h-full space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6682AA]">
              <span>{locale === "ar" ? "أكاديمية الكورسات" : "Academy Courses"}</span>
              <BookOpen className="h-4 w-4 text-[#071F49]" />
            </div>
            <p className="text-3xl font-extrabold text-[#071F49]">{academyMetrics.liveVideosCount}</p>
            <p className="text-xs text-[#6682AA]">
              {locale === "ar"
                ? `فيديو منشور • ${academyMetrics.liveTotalMinutes} دقيقة • ${COURSES_CATALOG.length} مسار`
                : `published videos • ${academyMetrics.liveTotalMinutes} min • ${COURSES_CATALOG.length} tracks`}
            </p>
          </GlassCard>
        </Link>

        <GlassCard className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6682AA]">
            <span>{locale === "ar" ? "المشاريع المنشورة" : "Published Projects"}</span>
            <Briefcase className="h-4 w-4 text-[#071F49]" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F49]">{activeProjects}</p>
        </GlassCard>

        <GlassCard className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6682AA]">
            <span>{locale === "ar" ? "الطلبات المكتملة" : "Completed Requests"}</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F49]">{completedOpps}</p>
        </GlassCard>

        <GlassCard className="space-y-2 sm:col-span-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6682AA]">
            <span>{locale === "ar" ? "توزيع الأجهزة" : "Device Distribution"}</span>
            <FolderKanban className="h-4 w-4 text-[#071F49]" />
          </div>
          <div className="space-y-2 pt-1">
            {[
              { label: "Desktop", count: desktopCount },
              { label: "Mobile", count: mobileCount },
              { label: "Tablet", count: tabletCount },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-[#17243A]">
                  <span>{row.label}</span>
                  <span>{row.count}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCE2EA]">
                  <div
                    className="h-full rounded-full bg-[#071F49]"
                    style={{ width: `${Math.round((row.count / totalDevices) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Latest Incoming Website Inquiries directly visible on Overview */}
      {inquiries.length > 0 && (
        <GlassCard strong className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#071F49]">
              <Mail className="h-4 w-4 text-[#071F49]" />
              <span>{locale === "ar" ? "أحدث الرسائل الواردة من الموقع" : "Latest Incoming Inquiries"}</span>
            </h2>
            <Link
              href="/admin/messages?tab=inquiries"
              className="text-xs font-bold text-[#071F49] underline"
            >
              {locale === "ar" ? "فتح كل الرسائل" : "Open all messages"}
            </Link>
          </div>
          <div className="space-y-2">
            {inquiries.slice(0, 5).map((inq) => (
              <Link
                key={inq.id}
                href="/admin/messages?tab=inquiries"
                className="block rounded-xl border border-[#DCE2EA] bg-white p-3 transition hover:border-[#071F49]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant={inq.status === "new" ? "danger" : "navy"}>{inq.status}</Badge>
                    <p className="text-sm font-bold text-[#071F49]">{inq.subject}</p>
                  </div>
                  <span className="text-[11px] text-[#6682AA]">
                    {inq.createdAt ? formatFirestoreDate(inq.createdAt, locale) : ""}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#6682AA]">
                  {inq.name} • {inq.email} {inq.phone ? `• ${inq.phone}` : ""}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[#17243A]/85">{inq.message}</p>
              </Link>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Recent Activity */}
      <GlassCard strong className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-[#071F49]" />
            <h2 className="text-lg font-bold text-[#071F49]">{dict.admin.activity}</h2>
          </div>
          <Link href="/admin/activity" className="text-xs font-bold text-[#6682AA] hover:text-[#071F49]">
            {dict.common.viewDetails}
          </Link>
        </div>

        {logs.length === 0 ? (
          <p className="text-sm text-[#6682AA]">
            {locale === "ar"
              ? "لا توجد عمليات مسجلة بعد. اضغط على مزامنة المحتوى الرسمي لتبدأ تهيئة قاعدة البيانات."
              : "No activity records yet. Click Sync Verified Content to initialize Firestore."}
          </p>
        ) : (
          <div className="space-y-2">
            {logs.slice(0, 8).map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-xs"
              >
                <div className="flex items-center gap-2">
                  <Badge variant="blue">{log.action}</Badge>
                  <span className="font-bold text-[#071F49]">{log.collectionName}</span>
                  <span className="text-[#17243A]">{log.summary}</span>
                </div>
                <span className="text-[#6682AA]">{formatFirestoreDate(log.createdAt, locale)}</span>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
