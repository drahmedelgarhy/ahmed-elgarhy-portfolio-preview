"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Archive, Download, Mail, MessageCircle, Search, Send, Trash2 } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  adminCreateDocument,
  adminDeleteDocument,
  adminListCollection,
  adminSaveDocument,
  sendConversationMessage,
  subscribeConversationMessages,
} from "@/lib/firebase/firestore-service";
import { downloadCsv } from "@/lib/admin/export-csv";
import type { ConversationItem, InquiryItem, MessageItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";
import { cn, formatFirestoreDate } from "@/lib/utils";

function AdminMessagesInner() {
  const searchParams = useSearchParams();
  const { locale, dict } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState<"conversations" | "inquiries">(() =>
    searchParams?.get("tab") === "conversations" ? "conversations" : "inquiries"
  );
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [activeId, setActiveId] = useState("");
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [reply, setReply] = useState("");
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [sending, setSending] = useState(false);

  const reload = async () => {
    const [convs, inqs] = await Promise.all([
      adminListCollection<ConversationItem>("conversations", 200),
      adminListCollection<InquiryItem>("inquiries", 200),
    ]);
    setConversations(convs);
    setInquiries(inqs);
    const qTab = searchParams?.get("tab");
    const qCid = searchParams?.get("cid");
    if (qTab === "inquiries") {
      setTab("inquiries");
    } else if (qTab === "conversations" || qCid) {
      setTab("conversations");
    } else if (inqs.length > 0 && convs.length === 0) {
      setTab("inquiries");
    }
    if (qCid && convs.some((c) => c.id === qCid)) {
      setActiveId(qCid);
    } else if (!activeId && convs.length > 0) {
      setActiveId(convs[0].id);
    }
  };

  useEffect(() => {
    reload().catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    if (!activeId) {
      setMessages([]);
      return;
    }
    return subscribeConversationMessages(activeId, null, setMessages);
  }, [activeId]);

  const activeConv = conversations.find((c) => c.id === activeId) || null;

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !activeConv || !reply.trim()) return;
    setSending(true);
    try {
      await sendConversationMessage({
        conversationId: activeConv.id,
        clientId: activeConv.clientId,
        senderId: user.uid,
        senderRole: "admin",
        senderName: "Ahmed Elgarhy",
        body: reply,
      });
      setReply("");
      await reload();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to send reply.", "error");
    } finally {
      setSending(false);
    }
  };

  const toggleArchive = async (conv: ConversationItem) => {
    if (!user) return;
    const next = conv.status === "open" ? "archived" : "open";
    await adminSaveDocument(
      "conversations",
      conv.id,
      { status: next },
      { uid: user.uid, email: user.email || "" },
      `Conversation ${conv.subject} -> ${next}`
    );
    await reload();
  };

  const convertInquiryToClient = async (inq: InquiryItem) => {
    if (!user) return;
    const actor = { uid: user.uid, email: user.email || "" };
    await adminCreateDocument(
      "clients",
      {
        name: inq.name,
        email: inq.email,
        phone: inq.phone || "",
        company: inq.company || "",
        source: "website-contact",
        interestType: inq.type,
        status: "lead",
        internalNotes: `${inq.subject}: ${inq.message}`.slice(0, 4000),
      },
      actor,
      `Converted inquiry ${inq.name} to CRM`
    );
    await adminSaveDocument("inquiries", inq.id, { status: "converted" }, actor, `Marked inquiry ${inq.id} converted`);
    showToast(locale === "ar" ? "تم التحويل لنظام العملاء CRM." : "Converted to CRM.", "success");
    await reload();
  };

  const deleteInquiry = async (inq: InquiryItem) => {
    if (!user) return;
    await adminDeleteDocument(
      "inquiries",
      inq.id,
      { uid: user.uid, email: user.email || "" },
      `Deleted inquiry from ${inq.name}`
    );
    showToast(locale === "ar" ? "تم حذف الرسالة." : "Inquiry deleted.", "success");
    await reload();
  };

  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;
  const q = searchText.trim().toLowerCase();
  const filteredConvs = conversations.filter(
    (c) =>
      !q ||
      c.subject.toLowerCase().includes(q) ||
      c.clientName.toLowerCase().includes(q) ||
      c.clientEmail.toLowerCase().includes(q)
  );
  const filteredInqs = inquiries.filter(
    (i) =>
      (typeFilter === "all" || i.type === typeFilter) &&
      (!q ||
        i.name.toLowerCase().includes(q) ||
        i.email.toLowerCase().includes(q) ||
        i.subject.toLowerCase().includes(q))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.messages}</h1>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("conversations")}
            className={`rounded-xl border px-3.5 py-2 text-xs font-bold cursor-pointer ${
              tab === "conversations"
                ? "border-[#071F49] bg-[#071F49] text-white"
                : "border-[#DCE2EA] bg-white text-[#17243A]"
            }`}
          >
            {locale === "ar" ? `محادثات البوابة (${conversations.length})` : `Portal Threads (${conversations.length})`}
          </button>
          <button
            type="button"
            onClick={() => setTab("inquiries")}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold cursor-pointer ${
              tab === "inquiries"
                ? "border-[#071F49] bg-[#071F49] text-white"
                : "border-[#DCE2EA] bg-white text-[#17243A]"
            }`}
          >
            <span>
              {locale === "ar" ? `نماذج التواصل (${inquiries.length})` : `Website Inquiries (${inquiries.length})`}
            </span>
            {newInquiriesCount > 0 && (
              <span className="rounded-full bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                {newInquiriesCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={dict.common.search}
            className="w-full rounded-xl border border-[#DCE2EA] bg-white py-2.5 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
          />
        </div>
        {tab === "inquiries" && (
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              downloadCsv(
                `inquiries-${new Date().toISOString().slice(0, 10)}.csv`,
                ["Type", "Status", "Name", "Email", "Phone", "Company", "Subject", "Message"],
                filteredInqs.map((i) => [i.type, i.status, i.name, i.email, i.phone || "", i.company || "", i.subject, i.message])
              )
            }
          >
            <Download className="h-3.5 w-3.5" />
            <span>{locale === "ar" ? "تصدير CSV" : "Export CSV"}</span>
          </Button>
        )}
      </div>

      {tab === "inquiries" && (
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "all", ar: "الكل", en: "All" },
            { id: "general", ar: "تواصل عام", en: "General" },
            { id: "service", ar: "خدمات ومتاجر", en: "Services & Stores" },
            { id: "training", ar: "تدريب وقائمة انتظار التطبيق", en: "Training & App Waitlist" },
            { id: "job", ar: "توظيف", en: "Jobs" },
            { id: "collaboration", ar: "تعاون وشراكة", en: "Collaboration" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setTypeFilter(f.id)}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition ${
                typeFilter === f.id
                  ? "border-[#071F49] bg-[#071F49] text-white"
                  : "border-[#DCE2EA] bg-white text-[#4A6284] hover:border-[#071F49]"
              }`}
            >
              {locale === "ar" ? f.ar : f.en}
            </button>
          ))}
        </div>
      )}

      {tab === "conversations" ? (
        <div className="grid gap-4 lg:grid-cols-12">
          <GlassCard padding="sm" className="space-y-2 lg:col-span-4 max-h-[600px] overflow-y-auto">
            {filteredConvs.length === 0 ? (
              <p className="p-3 text-xs text-[#6682AA]">No conversations.</p>
            ) : (
              filteredConvs.map((conv) => (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setActiveId(conv.id)}
                  className={cn(
                    "w-full rounded-xl border p-3 text-start cursor-pointer",
                    conv.id === activeId
                      ? "border-[#071F49] bg-[#071F49] text-white"
                      : "border-[#DCE2EA] bg-white text-[#17243A]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-bold">{conv.subject}</p>
                    {conv.unreadByAdmin > 0 && <Badge variant="danger">{conv.unreadByAdmin}</Badge>}
                  </div>
                  <p className="text-xs opacity-75 truncate">
                    {conv.clientName} • {conv.lastMessagePreview}
                  </p>
                </button>
              ))
            )}
          </GlassCard>

          <GlassCard strong className="flex h-[600px] flex-col justify-between gap-4 lg:col-span-8">
            {activeConv ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE2EA] pb-3">
                  <div>
                    <h2 className="font-bold text-[#071F49]">{activeConv.subject}</h2>
                    <p className="text-xs text-[#6682AA]">
                      {activeConv.clientName} ({activeConv.clientEmail})
                    </p>
                  </div>
                  <Button size="sm" variant="secondary" onClick={() => toggleArchive(activeConv)}>
                    <Archive className="h-3.5 w-3.5" />
                    <span>{activeConv.status === "open" ? "Archive" : "Reopen"}</span>
                  </Button>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={cn(
                        "max-w-[85%] rounded-2xl p-3.5 text-sm",
                        m.senderRole === "admin"
                          ? "ms-auto bg-[#071F49] text-white"
                          : "me-auto border border-[#DCE2EA] bg-white text-[#17243A]"
                      )}
                    >
                      <div className="mb-1 flex justify-between gap-4 text-[11px] opacity-75">
                        <span className="font-bold">{m.senderName}</span>
                        <span>{formatFirestoreDate(m.createdAt, locale)}</span>
                      </div>
                      <p className="whitespace-pre-line">{m.body}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleReply} className="flex gap-2 border-t border-[#DCE2EA] pt-3">
                  <input
                    type="text"
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder={locale === "ar" ? "اكتب ردك الرسمي..." : "Write your reply..."}
                    className="flex-1 rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
                  />
                  <Button type="submit" loading={sending}>
                    <Send className="h-4 w-4" />
                    <span>{dict.common.submit}</span>
                  </Button>
                </form>
              </>
            ) : (
              <p className="m-auto text-sm text-[#6682AA]">
                {locale === "ar" ? "اختر محادثة لعرضها." : "Select a conversation thread."}
              </p>
            )}
          </GlassCard>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredInqs.length === 0 ? (
            <GlassCard className="py-10 text-center text-sm text-[#6682AA]">
              {locale === "ar" ? "لا توجد رسائل تواصل مطابقة." : "No website inquiries found."}
            </GlassCard>
          ) : (
            filteredInqs.map((inq) => {
              const cleanPhone = (inq.phone || "").replace(/[^\d+]/g, "").replace(/^\+/, "");
              return (
                <GlassCard key={inq.id} strong className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="blue">{dict.inquiryTypes[inq.type] || inq.type}</Badge>
                        <Badge variant={inq.status === "new" ? "danger" : "navy"}>{inq.status}</Badge>
                        <h3 className="font-bold text-[#071F49]">{inq.subject}</h3>
                      </div>
                      <p className="mt-1 text-xs text-[#6682AA]">
                        {inq.name} • {inq.email} {inq.phone ? `• ${inq.phone}` : ""}{" "}
                        {inq.company ? `• ${inq.company}` : ""}{" "}
                        {inq.createdAt ? `• ${formatFirestoreDate(inq.createdAt, locale)}` : ""}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${inq.email}?subject=${encodeURIComponent("Re: " + inq.subject)}`}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#DCE2EA] bg-white px-2.5 py-1.5 text-xs font-bold text-[#071F49] hover:bg-[#F7F8FA]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{locale === "ar" ? "رد بالإيميل" : "Email"}</span>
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
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          user &&
                          adminSaveDocument(
                            "inquiries",
                            inq.id,
                            { status: e.target.value },
                            { uid: user.uid, email: user.email || "" },
                            `Inquiry ${inq.id} -> ${e.target.value}`
                          ).then(reload)
                        }
                        className="rounded-xl border border-[#DCE2EA] bg-white px-2.5 py-1.5 text-xs"
                      >
                        <option value="new">new</option>
                        <option value="reviewed">reviewed</option>
                        <option value="replied">replied</option>
                        <option value="converted">converted</option>
                        <option value="archived">archived</option>
                      </select>
                      <Button size="sm" variant="secondary" onClick={() => convertInquiryToClient(inq)}>
                        {locale === "ar" ? "إضافة لـ CRM" : "Add to CRM"}
                      </Button>
                      <button
                        type="button"
                        onClick={() => deleteInquiry(inq)}
                        aria-label="Delete inquiry"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="rounded-xl bg-[#F7F8FA] p-3 text-sm text-[#17243A] whitespace-pre-line">
                    {inq.message}
                  </p>
                  {inq.attachmentUrl && (
                    <a
                      href={inq.attachmentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-bold text-[#071F49] underline"
                    >
                      {inq.attachmentName || "Attachment"}
                    </a>
                  )}
                </GlassCard>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

export default function AdminMessagesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading inbox...</div>}>
      <AdminMessagesInner />
    </Suspense>
  );
}
