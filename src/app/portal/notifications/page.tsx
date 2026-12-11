"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  markNotificationRead,
  subscribeNotifications,
} from "@/lib/firebase/firestore-service";
import type { NotificationItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatFirestoreDate } from "@/lib/utils";

export default function PortalNotificationsPage() {
  const { locale, dict, tText } = useLocale();
  const { user } = useAuth();
  const [items, setItems] = useState<NotificationItem[]>([]);

  useEffect(() => {
    if (!user) return;
    return subscribeNotifications(user.uid, setItems);
  }, [user]);

  const markAllRead = async () => {
    const unread = items.filter((n) => !n.read);
    await Promise.all(unread.map((n) => markNotificationRead(n.id).catch(() => undefined)));
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.portal.notifications}</h1>
          <p className="text-sm text-[#6682AA]">
            {locale === "ar"
              ? "تنبيهات تحديث حالة الطلبات والردود الجديدة"
              : "Real-time alerts when request statuses update or new replies arrive"}
          </p>
        </div>
        {items.some((n) => !n.read) && (
          <Button size="sm" variant="secondary" onClick={markAllRead}>
            <CheckCheck className="h-4 w-4" />
            <span>{locale === "ar" ? "تحديد الكل كمقروء" : "Mark All Read"}</span>
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-6 w-6" />}
          title={locale === "ar" ? "لا توجد إشعارات حاليًا" : "No Notifications Yet"}
          description={
            locale === "ar"
              ? "ستصلك إشعارات فورية عند تحديث حالة أي طلب أو وصول رد من أحمد الجارحي."
              : "You will be notified immediately when any request status updates or a reply arrives."
          }
        />
      ) : (
        <div className="space-y-3">
          {items.map((notif) => (
            <GlassCard
              key={notif.id}
              className="flex flex-wrap items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {!notif.read && <Badge variant="navy">{locale === "ar" ? "جديد" : "New"}</Badge>}
                  <h2 className="text-base font-bold text-[#071F49]">{tText(notif.title)}</h2>
                </div>
                <p className="text-sm text-[#17243A]/80">{tText(notif.body)}</p>
                <p className="text-xs text-[#6682AA]">
                  {formatFirestoreDate(notif.createdAt, locale)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {notif.link && (
                  <Link href={notif.link}>
                    <Button size="sm" variant="secondary">
                      {dict.common.viewDetails}
                    </Button>
                  </Link>
                )}
                {!notif.read && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => markNotificationRead(notif.id)}
                  >
                    {locale === "ar" ? "تمت القراءة" : "Mark Read"}
                  </Button>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
