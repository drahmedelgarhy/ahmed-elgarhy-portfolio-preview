"use client";

import React, { useEffect, useState } from "react";
import { CalendarClock, ExternalLink, Send } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  requestClientAppointment,
  subscribeClientAppointments,
} from "@/lib/firebase/firestore-service";
import type { AppointmentItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

export default function PortalAppointmentsPage() {
  const { locale, dict } = useLocale();
  const { user, profile } = useAuth();
  const { showToast } = useToast();

  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [topic, setTopic] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [meetingType, setMeetingType] = useState<AppointmentItem["meetingType"]>("online");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    return subscribeClientAppointments(user.uid, setAppointments);
  }, [user]);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    try {
      await requestClientAppointment({
        clientId: user.uid,
        clientName: profile?.displayName || user.displayName || "Client",
        clientEmail: user.email || "",
        topic,
        preferredDate,
        preferredTime,
        meetingType,
        notes,
      });
      showToast(
        locale === "ar" ? "تم إرسال طلب الاجتماع بنجاح." : "Consultation request submitted.",
        "success"
      );
      setTopic("");
      setPreferredDate("");
      setPreferredTime("");
      setNotes("");
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to request meeting.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.portal.appointments}</h1>
        <p className="text-sm text-[#6682AA]">
          {locale === "ar"
            ? "اطلب اجتماعًا أو استشارة وتابع حالة التأكيد ورابط الجلسة."
            : "Request a meeting or consultation and track confirmation status & meeting link."}
        </p>
      </div>

      <GlassCard strong className="p-6">
        <h2 className="mb-4 text-lg font-bold text-[#071F49]">
          {locale === "ar" ? "طلب موعد اجتماع جديد" : "Request New Consultation"}
        </h2>
        <form onSubmit={handleRequest} className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={locale === "ar" ? "موضوع الاجتماع" : "Meeting Topic"}
            className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49] sm:col-span-2"
          />
          <input
            type="date"
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
          />
          <input
            type="time"
            required
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
          />
          <select
            value={meetingType}
            onChange={(e) => setMeetingType(e.target.value as AppointmentItem["meetingType"])}
            className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
          >
            <option value="online">{locale === "ar" ? "اجتماع أونلاين (Video)" : "Online Meeting"}</option>
            <option value="phone">{locale === "ar" ? "مكالمة هاتفية" : "Phone Call"}</option>
            <option value="in-person">{locale === "ar" ? "لقاء حضوري" : "In-Person"}</option>
          </select>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={locale === "ar" ? "ملاحظات إضافية (اختياري)" : "Notes (Optional)"}
            className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
          />
          <div className="sm:col-span-2">
            <Button type="submit" loading={submitting}>
              <Send className="h-4 w-4" />
              <span>{locale === "ar" ? "إرسال طلب الموعد" : "Request Appointment"}</span>
            </Button>
          </div>
        </form>
      </GlassCard>

      <div className="space-y-3">
        {appointments.map((apt) => (
          <GlassCard key={apt.id} className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-[#071F49]" />
                <h3 className="font-bold text-[#071F49]">{apt.topic}</h3>
                <Badge variant={apt.status === "confirmed" ? "success" : "blue"}>
                  {apt.status}
                </Badge>
              </div>
              <p className="text-xs text-[#6682AA]">
                {apt.preferredDate} • {apt.preferredTime} • {apt.meetingType}
              </p>
              {apt.notes && <p className="text-xs text-[#17243A]/75">{apt.notes}</p>}
            </div>

            {apt.meetingLink && (
              <a href={apt.meetingLink} target="_blank" rel="noopener noreferrer">
                <Button size="sm" variant="secondary">
                  <ExternalLink className="h-4 w-4" />
                  <span>{locale === "ar" ? "رابط الاجتماع" : "Join Link"}</span>
                </Button>
              </a>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
