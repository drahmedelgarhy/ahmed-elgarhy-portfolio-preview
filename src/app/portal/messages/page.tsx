"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageSquare, Send } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  sendConversationMessage,
  subscribeClientConversations,
  subscribeConversationMessages,
} from "@/lib/firebase/firestore-service";
import type { AttachmentRecord, ConversationItem, MessageItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { FileUploader } from "@/components/ui/FileUploader";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";
import { cn, formatFirestoreDate } from "@/lib/utils";

function PortalMessagesInner() {
  const searchParams = useSearchParams();
  const { locale, dict } = useLocale();
  const { user, profile } = useAuth();
  const { showToast } = useToast();

  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [replyText, setReplyText] = useState("");
  const [attachment, setAttachment] = useState<AttachmentRecord | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!user) return;
    return subscribeClientConversations(user.uid, (list) => {
      setConversations(list);
      const qCid = searchParams?.get("cid");
      if (qCid && list.some((c) => c.id === qCid)) {
        setActiveId(qCid);
      } else if (!activeId && list.length > 0) {
        setActiveId(list[0].id);
      }
    });
  }, [user, searchParams, activeId]);

  useEffect(() => {
    if (!user || !activeId) {
      setMessages([]);
      return;
    }
    return subscribeConversationMessages(activeId, user.uid, setMessages);
  }, [user, activeId]);

  const activeConv = conversations.find((c) => c.id === activeId) || null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !activeConv) return;
    if (!replyText.trim() && !attachment) return;

    setSending(true);
    try {
      await sendConversationMessage({
        conversationId: activeConv.id,
        clientId: user.uid,
        senderId: user.uid,
        senderRole: "client",
        senderName: profile?.displayName || user.displayName || user.email || "Client",
        body: replyText,
        attachmentUrl: attachment?.downloadUrl,
        attachmentName: attachment?.name,
      });
      setReplyText("");
      setAttachment(null);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to send message.", "error");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.portal.messages}</h1>
        <p className="text-sm text-[#6682AA]">{dict.portal.onlyYourData}</p>
      </div>

      {conversations.length === 0 ? (
        <EmptyState
          icon={<MessageSquare className="h-6 w-6" />}
          title={locale === "ar" ? "لا توجد محادثات بعد" : "No Conversations Yet"}
          description={
            locale === "ar"
              ? "يتم فتح محادثة تلقائيًا عند إرسال أي طلب جديد في بوابة العملاء."
              : "A conversation thread opens automatically whenever you submit a new request."
          }
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-12">
          <GlassCard padding="sm" className="space-y-2 lg:col-span-4 max-h-[600px] overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                type="button"
                onClick={() => setActiveId(conv.id)}
                className={cn(
                  "w-full rounded-xl border p-3 text-start transition cursor-pointer",
                  conv.id === activeId
                    ? "border-[#071F49] bg-[#071F49] text-white"
                    : "border-[#DCE2EA] bg-white text-[#17243A] hover:border-[#6682AA]"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-bold">{conv.subject}</p>
                  {conv.unreadByClient > 0 && (
                    <Badge variant="danger">{conv.unreadByClient}</Badge>
                  )}
                </div>
                <p
                  className={cn(
                    "mt-1 truncate text-xs",
                    conv.id === activeId ? "text-white/80" : "text-[#6682AA]"
                  )}
                >
                  {conv.lastMessagePreview}
                </p>
              </button>
            ))}
          </GlassCard>

          <GlassCard strong className="flex h-[600px] flex-col justify-between gap-4 lg:col-span-8">
            {activeConv ? (
              <>
                <div className="border-b border-[#DCE2EA] pb-3">
                  <h2 className="text-base font-bold text-[#071F49]">{activeConv.subject}</h2>
                  <p className="text-xs text-[#6682AA]">{activeConv.clientEmail}</p>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto pe-1">
                  {messages.map((msg) => {
                    const isMine = msg.senderId === user?.uid;
                    return (
                      <div
                        key={msg.id}
                        className={cn(
                          "max-w-[85%] rounded-2xl p-3.5 text-sm space-y-1.5",
                          isMine
                            ? "ms-auto bg-[#071F49] text-white"
                            : "me-auto border border-[#DCE2EA] bg-white text-[#17243A]"
                        )}
                      >
                        <div className="flex items-center justify-between gap-3 text-[11px] opacity-75">
                          <span className="font-bold">{msg.senderName}</span>
                          <span>{formatFirestoreDate(msg.createdAt, locale)}</span>
                        </div>
                        <p className="whitespace-pre-line leading-relaxed">{msg.body}</p>
                        {msg.attachmentUrl && (
                          <a
                            href={msg.attachmentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block rounded-lg bg-white/15 px-2.5 py-1 text-xs underline"
                          >
                            {msg.attachmentName || (locale === "ar" ? "عرض المرفق" : "View File")}
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>

                <form onSubmit={handleSend} className="space-y-3 border-t border-[#DCE2EA] pt-3">
                  <FileUploader
                    folder="client-uploads"
                    visibility="private"
                    relatedCollection="conversations"
                    relatedId={activeConv.id}
                    label={
                      locale === "ar" ? "إرفاق ملف داخل المحادثة" : "Attach File to Conversation"
                    }
                    onUploaded={setAttachment}
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={
                        locale === "ar" ? "اكتب رسالتك هنا..." : "Write your message..."
                      }
                      className="flex-1 rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
                    />
                    <Button type="submit" loading={sending}>
                      <Send className="h-4 w-4" />
                      <span>{dict.common.submit}</span>
                    </Button>
                  </div>
                </form>
              </>
            ) : null}
          </GlassCard>
        </div>
      )}
    </div>
  );
}

export default function PortalMessagesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading messages...</div>}>
      <PortalMessagesInner />
    </Suspense>
  );
}
