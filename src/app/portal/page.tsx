"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  CalendarClock,
  CheckCircle2,
  Clock,
  FilePlus2,
  FolderKanban,
  MessageSquare,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  subscribeClientAppointments,
  subscribeClientConversations,
  subscribeClientOpportunities,
  subscribeNotifications,
} from "@/lib/firebase/firestore-service";
import type {
  AppointmentItem,
  ConversationItem,
  NotificationItem,
  OpportunityItem,
} from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatFirestoreDate } from "@/lib/utils";

export default function PortalDashboardPage() {
  const { locale, dict, tText } = useLocale();
  const { user, profile } = useAuth();

  const [opportunities, setOpportunities] = useState<OpportunityItem[]>([]);
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    if (!user) return;
    const unsubs = [
      subscribeClientOpportunities(user.uid, setOpportunities),
      subscribeClientConversations(user.uid, setConversations),
      subscribeClientAppointments(user.uid, setAppointments),
      subscribeNotifications(user.uid, setNotifications),
    ];
    return () => unsubs.forEach((u) => u());
  }, [user]);

  const activeRequests = opportunities.filter(
    (o) => o.status !== "completed" && o.status !== "archived" && o.status !== "rejected"
  ).length;
  const unreadMessages = conversations.reduce((sum, c) => sum + (c.unreadByClient || 0), 0);
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <GlassCard strong className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-[#071F49]">
            {locale === "ar"
              ? `مرحبًا، ${profile?.displayName || user?.displayName || ""}`
              : `Welcome, ${profile?.displayName || user?.displayName || ""}`}
          </h1>
          <p className="text-sm text-[#6682AA]">{dict.portal.onlyYourData}</p>
        </div>
        <Link href="/portal/requests/new">
          <Button>
            <FilePlus2 className="h-4 w-4" />
            <span>{dict.portal.newRequest}</span>
          </Button>
        </Link>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <GlassCard className="space-y-2">
          <div className="flex items-center justify-between text-[#6682AA]">
            <span className="text-xs font-semibold">{dict.portal.requests}</span>
            <FolderKanban className="h-4 w-4 text-[#071F49]" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F49]">{opportunities.length}</p>
          <p className="text-xs text-[#6682AA]">
            {activeRequests} {locale === "ar" ? "نشط حاليًا" : "active"}
          </p>
        </GlassCard>

        <GlassCard className="space-y-2">
          <div className="flex items-center justify-between text-[#6682AA]">
            <span className="text-xs font-semibold">{dict.portal.messages}</span>
            <MessageSquare className="h-4 w-4 text-[#071F49]" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F49]">{conversations.length}</p>
          <p className="text-xs text-[#6682AA]">
            {unreadMessages} {locale === "ar" ? "غير مقروء" : "unread"}
          </p>
        </GlassCard>

        <GlassCard className="space-y-2">
          <div className="flex items-center justify-between text-[#6682AA]">
            <span className="text-xs font-semibold">{dict.portal.appointments}</span>
            <CalendarClock className="h-4 w-4 text-[#071F49]" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F49]">{appointments.length}</p>
          <p className="text-xs text-[#6682AA]">
            {appointments.filter((a) => a.status === "confirmed").length}{" "}
            {locale === "ar" ? "مؤكد" : "confirmed"}
          </p>
        </GlassCard>

        <GlassCard className="space-y-2">
          <div className="flex items-center justify-between text-[#6682AA]">
            <span className="text-xs font-semibold">{dict.portal.notifications}</span>
            <Bell className="h-4 w-4 text-[#071F49]" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F49]">{unreadNotifs}</p>
          <p className="text-xs text-[#6682AA]">
            {locale === "ar" ? "إشعارات جديدة" : "unread alerts"}
          </p>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#071F49]">{dict.portal.requests}</h2>
            <Link href="/portal/requests" className="text-xs font-semibold text-[#6682AA] hover:text-[#071F49]">
              {dict.common.viewDetails}
            </Link>
          </div>
          {opportunities.length === 0 ? (
            <p className="text-sm text-[#17243A]/70">
              {locale === "ar"
                ? "لم ترسل أي طلبات بعد. يمكنك إنشاء أول طلب الآن."
                : "No requests submitted yet. Create your first request to get started."}
            </p>
          ) : (
            <div className="space-y-3">
              {opportunities.slice(0, 4).map((opp) => (
                <div
                  key={opp.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#DCE2EA] bg-white p-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate font-bold text-[#071F49]">{opp.title}</p>
                    <p className="text-xs text-[#6682AA]">
                      {dict.opportunityTypes[opp.type]} • {formatFirestoreDate(opp.createdAt, locale)}
                    </p>
                  </div>
                  <Badge variant={opp.status === "completed" ? "success" : "blue"}>
                    {dict.opportunityStatuses[opp.status]}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#071F49]">{dict.portal.notifications}</h2>
            <Link
              href="/portal/notifications"
              className="text-xs font-semibold text-[#6682AA] hover:text-[#071F49]"
            >
              {dict.common.viewDetails}
            </Link>
          </div>
          {notifications.length === 0 ? (
            <p className="text-sm text-[#17243A]/70">
              {locale === "ar"
                ? "ستظهر هنا إشعارات تحديث حالة طلباتك والردود الجديدة."
                : "Status updates and new replies will appear here."}
            </p>
          ) : (
            <div className="space-y-3">
              {notifications.slice(0, 5).map((notif) => (
                <div
                  key={notif.id}
                  className="flex items-start gap-3 rounded-xl border border-[#DCE2EA] bg-white p-3.5"
                >
                  {notif.read ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6682AA]" />
                  ) : (
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#071F49]" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#071F49]">{tText(notif.title)}</p>
                    <p className="text-xs text-[#17243A]/75">{tText(notif.body)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
