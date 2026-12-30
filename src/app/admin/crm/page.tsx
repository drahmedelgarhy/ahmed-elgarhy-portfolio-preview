"use client";

import React, { useEffect, useState } from "react";
import { CalendarClock, CheckCircle2, Download, Plus, Save, Trash2, Users } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  adminCreateDocument,
  adminDeleteDocument,
  adminListCollection,
  adminSaveDocument,
} from "@/lib/firebase/firestore-service";
import { downloadCsv } from "@/lib/admin/export-csv";
import type { AppointmentItem, ClientRecord, ClientStage, TaskItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

export default function AdminCrmPage() {
  const { locale, dict } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState<"clients" | "tasks" | "appointments">("clients");
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);

  // Client form
  const [editingClientId, setEditingClientId] = useState<string | null>(null);
  const [cName, setCName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cPhone, setCPhone] = useState("");
  const [cCompany, setCCompany] = useState("");
  const [cSource, setCSource] = useState<ClientRecord["source"]>("direct");
  const [cStatus, setCStatus] = useState<ClientStage>("lead");
  const [cNotes, setCNotes] = useState("");

  // Task form
  const [tTitle, setTTitle] = useState("");
  const [tPriority, setTPriority] = useState<TaskItem["priority"]>("medium");
  const [tDue, setTDue] = useState("");

  const reload = async () => {
    const [cls, tsk, apt] = await Promise.all([
      adminListCollection<ClientRecord>("clients", 200),
      adminListCollection<TaskItem>("tasks", 200),
      adminListCollection<AppointmentItem>("appointments", 200),
    ]);
    setClients(cls);
    setTasks(tsk);
    setAppointments(apt);
  };

  useEffect(() => {
    reload().catch(() => undefined);
  }, []);

  const saveClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const actor = { uid: user.uid, email: user.email || "" };
    const payload: Record<string, unknown> = {
      name: cName,
      email: cEmail,
      phone: cPhone,
      company: cCompany,
      source: cSource,
      interestType: "consultation",
      status: cStatus,
      internalNotes: cNotes,
    };
    if (editingClientId) {
      await adminSaveDocument("clients", editingClientId, payload, actor, `Updated client ${cName}`);
    } else {
      await adminCreateDocument("clients", payload, actor, `Created client ${cName}`);
    }
    setEditingClientId(null);
    setCName("");
    setCEmail("");
    setCPhone("");
    setCCompany("");
    setCNotes("");
    showToast(locale === "ar" ? "تم حفظ سجل العميل." : "Client saved.", "success");
    await reload();
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !tTitle.trim()) return;
    await adminCreateDocument(
      "tasks",
      {
        title: tTitle.trim(),
        description: "",
        dueDate: tDue,
        priority: tPriority,
        status: "todo",
      },
      { uid: user.uid, email: user.email || "" },
      `Created CRM task ${tTitle}`
    );
    setTTitle("");
    setTDue("");
    await reload();
  };

  const toggleTaskDone = async (task: TaskItem) => {
    if (!user) return;
    const next = task.status === "done" ? "todo" : "done";
    await adminSaveDocument(
      "tasks",
      task.id,
      { status: next },
      { uid: user.uid, email: user.email || "" },
      `Task ${task.title} -> ${next}`
    );
    await reload();
  };

  const updateAppointment = async (apt: AppointmentItem, status: AppointmentItem["status"], link?: string) => {
    if (!user) return;
    await adminSaveDocument(
      "appointments",
      apt.id,
      { status, meetingLink: link ?? apt.meetingLink ?? "" },
      { uid: user.uid, email: user.email || "" },
      `Appointment ${apt.topic} -> ${status}`
    );
    showToast("Updated appointment.", "success");
    await reload();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.crm}</h1>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              downloadCsv(
                `crm-clients-${new Date().toISOString().slice(0, 10)}.csv`,
                ["Name", "Email", "Phone", "Company", "Source", "Status", "Notes"],
                clients.map((c) => [c.name, c.email, c.phone || "", c.company || "", c.source, c.status, c.internalNotes || ""])
              )
            }
          >
            <Download className="h-3.5 w-3.5" />
            <span>{locale === "ar" ? "تصدير CSV" : "Export CSV"}</span>
          </Button>
          {(["clients", "tasks", "appointments"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-bold capitalize cursor-pointer ${
                tab === t
                  ? "border-[#071F49] bg-[#071F49] text-white"
                  : "border-[#DCE2EA] bg-white text-[#17243A]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === "clients" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <GlassCard strong className="lg:col-span-5 p-5">
            <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-[#071F49]">
              <Users className="h-4 w-4" />
              <span>{editingClientId ? dict.common.edit : locale === "ar" ? "إضافة عميل" : "Add Client"}</span>
            </h2>
            <form onSubmit={saveClient} className="space-y-3">
              <input
                type="text"
                required
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                placeholder={dict.auth.fullName}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none"
              />
              <input
                type="email"
                required
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
                placeholder={dict.auth.email}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="tel"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                  placeholder={dict.auth.phone}
                  className="rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none"
                />
                <input
                  type="text"
                  value={cCompany}
                  onChange={(e) => setCCompany(e.target.value)}
                  placeholder={dict.auth.company}
                  className="rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={cSource}
                  onChange={(e) => setCSource(e.target.value as ClientRecord["source"])}
                  className="rounded-xl border border-[#DCE2EA] bg-white px-3 py-2 text-sm"
                >
                  <option value="direct">direct</option>
                  <option value="website-contact">website-contact</option>
                  <option value="client-portal">client-portal</option>
                  <option value="referral">referral</option>
                  <option value="linkedin">linkedin</option>
                </select>
                <select
                  value={cStatus}
                  onChange={(e) => setCStatus(e.target.value as ClientStage)}
                  className="rounded-xl border border-[#DCE2EA] bg-white px-3 py-2 text-sm"
                >
                  <option value="lead">lead</option>
                  <option value="prospect">prospect</option>
                  <option value="active">active</option>
                  <option value="partner">partner</option>
                  <option value="inactive">inactive</option>
                  <option value="archived">archived</option>
                </select>
              </div>
              <textarea
                rows={3}
                value={cNotes}
                onChange={(e) => setCNotes(e.target.value)}
                placeholder={locale === "ar" ? "ملاحظات داخلية سرية" : "Private internal notes"}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none"
              />
              <Button type="submit" size="sm" className="w-full">
                <Save className="h-4 w-4" />
                <span>{dict.common.save}</span>
              </Button>
            </form>
          </GlassCard>

          <div className="space-y-3 lg:col-span-7">
            {clients.map((cl) => (
              <GlassCard key={cl.id} className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-[#071F49]">{cl.name}</h3>
                    <Badge variant="blue">{cl.status}</Badge>
                    <Badge variant="silver">{cl.source}</Badge>
                  </div>
                  <p className="text-xs text-[#6682AA]">
                    {cl.email} {cl.company ? `• ${cl.company}` : ""} {cl.phone ? `• ${cl.phone}` : ""}
                  </p>
                  {cl.internalNotes && (
                    <p className="text-xs text-[#17243A]/80">{cl.internalNotes}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setEditingClientId(cl.id);
                      setCName(cl.name);
                      setCEmail(cl.email);
                      setCPhone(cl.phone || "");
                      setCCompany(cl.company || "");
                      setCSource(cl.source);
                      setCStatus(cl.status);
                      setCNotes(cl.internalNotes || "");
                    }}
                  >
                    {dict.common.edit}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      user &&
                      adminDeleteDocument("clients", cl.id, { uid: user.uid, email: user.email || "" }, `Deleted client ${cl.name}`).then(reload)
                    }
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {tab === "tasks" && (
        <div className="space-y-4">
          <GlassCard strong>
            <form onSubmit={addTask} className="flex flex-wrap gap-3">
              <input
                type="text"
                required
                value={tTitle}
                onChange={(e) => setTTitle(e.target.value)}
                placeholder={locale === "ar" ? "عنوان المهمة أو المتابعة..." : "Follow-up task title..."}
                className="flex-1 rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none"
              />
              <input
                type="date"
                value={tDue}
                onChange={(e) => setTDue(e.target.value)}
                className="rounded-xl border border-[#DCE2EA] bg-white px-3 py-2 text-sm"
              />
              <select
                value={tPriority}
                onChange={(e) => setTPriority(e.target.value as TaskItem["priority"])}
                className="rounded-xl border border-[#DCE2EA] bg-white px-3 py-2 text-sm"
              >
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
              </select>
              <Button type="submit">
                <Plus className="h-4 w-4" />
                <span>{dict.common.create}</span>
              </Button>
            </form>
          </GlassCard>

          <div className="space-y-2">
            {tasks.map((task) => (
              <GlassCard key={task.id} padding="sm" className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => toggleTaskDone(task)}
                  className="flex items-center gap-3 text-start cursor-pointer"
                >
                  <CheckCircle2
                    className={`h-5 w-5 ${task.status === "done" ? "text-emerald-600" : "text-[#DCE2EA]"}`}
                  />
                  <div>
                    <p className={`text-sm font-bold ${task.status === "done" ? "line-through text-[#6682AA]" : "text-[#071F49]"}`}>
                      {task.title}
                    </p>
                    <p className="text-xs text-[#6682AA]">{task.priority} {task.dueDate ? `• ${task.dueDate}` : ""}</p>
                  </div>
                </button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    user &&
                    adminDeleteDocument("tasks", task.id, { uid: user.uid, email: user.email || "" }, `Deleted task ${task.title}`).then(reload)
                  }
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {tab === "appointments" && (
        <div className="space-y-3">
          {appointments.map((apt) => (
            <GlassCard key={apt.id} className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <CalendarClock className="h-4 w-4 text-[#071F49]" />
                  <span className="font-bold text-[#071F49]">{apt.topic}</span>
                  <Badge variant={apt.status === "confirmed" ? "success" : "blue"}>
                    {apt.status}
                  </Badge>
                </div>
                <p className="text-xs text-[#6682AA]">
                  {apt.clientName} ({apt.clientEmail}) • {apt.preferredDate} {apt.preferredTime}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={() => {
                    const link = window.prompt("Meeting link (https://...):", apt.meetingLink || "https://meet.google.com/");
                    if (link !== null) updateAppointment(apt, "confirmed", link);
                  }}
                >
                  Confirm
                </Button>
                <Button size="sm" variant="secondary" onClick={() => updateAppointment(apt, "completed")}>
                  Complete
                </Button>
                <Button size="sm" variant="ghost" onClick={() => updateAppointment(apt, "cancelled")}>
                  Cancel
                </Button>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
