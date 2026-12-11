"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, ExternalLink, MessageSquare } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  adminListCollection,
  adminSaveDocument,
  adminUpdateOpportunityStatus,
} from "@/lib/firebase/firestore-service";
import type { InquiryItem, OpportunityItem, OpportunityStatus } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";
import { formatFirestoreDate } from "@/lib/utils";

const STATUSES: OpportunityStatus[] = [
  "new",
  "under_review",
  "in_discussion",
  "proposal_sent",
  "in_progress",
  "completed",
  "rejected",
  "archived",
];

export default function AdminJobsPage() {
  const { locale, dict } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [opportunities, setOpportunities] = useState<OpportunityItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);

  const reload = async () => {
    const [opps, inqs] = await Promise.all([
      adminListCollection<OpportunityItem>("opportunities", 200),
      adminListCollection<InquiryItem>("inquiries", 200),
    ]);
    setOpportunities(opps.filter((o) => o.type === "job_opportunity"));
    setInquiries(inqs.filter((i) => i.type === "job"));
  };

  useEffect(() => {
    reload().catch(() => undefined);
  }, []);

  const changeOppStatus = async (opp: OpportunityItem, status: OpportunityStatus) => {
    if (!user) return;
    await adminUpdateOpportunityStatus({
      opportunity: opp,
      status,
      actor: { uid: user.uid, email: user.email || "" },
    });
    showToast("Job opportunity status updated.", "success");
    await reload();
  };

  const changeInqStatus = async (inq: InquiryItem, status: InquiryItem["status"]) => {
    if (!user) return;
    await adminSaveDocument(
      "inquiries",
      inq.id,
      { status },
      { uid: user.uid, email: user.email || "" },
      `Updated job inquiry ${inq.subject} -> ${status}`
    );
    showToast("Updated inquiry status.", "success");
    await reload();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.jobs}</h1>
        <p className="text-sm text-[#6682AA]">
          {locale === "ar"
            ? "إدارة فرص التوظيف الواردة عبر بوابة العملاء ونموذج التواصل"
            : "Manage incoming job opportunities from the Client Portal and Contact intake"}
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#071F49]">
          {locale === "ar" ? "فرص العمل من بوابة العملاء" : "Portal Job Opportunities"}
        </h2>
        {opportunities.length === 0 ? (
          <GlassCard className="text-sm text-[#6682AA]">
            {locale === "ar" ? "لا توجد فرص توظيف مسجلة في البوابة حاليًا." : "No portal job requests yet."}
          </GlassCard>
        ) : (
          opportunities.map((opp) => (
            <GlassCard key={opp.id} strong className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#071F49]" />
                    <h3 className="font-bold text-[#071F49]">{opp.title}</h3>
                    <Badge variant="blue">{dict.opportunityStatuses[opp.status]}</Badge>
                  </div>
                  <p className="text-xs text-[#6682AA]">
                    {opp.clientName} ({opp.clientEmail}) • {opp.company || "-"} •{" "}
                    {formatFirestoreDate(opp.createdAt, locale)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={opp.status}
                    onChange={(e) => changeOppStatus(opp, e.target.value as OpportunityStatus)}
                    className="rounded-xl border border-[#DCE2EA] bg-white px-3 py-1.5 text-xs font-semibold"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {dict.opportunityStatuses[s]}
                      </option>
                    ))}
                  </select>
                  {opp.conversationId && (
                    <Link href={`/admin/messages?cid=${opp.conversationId}`}>
                      <Button size="sm" variant="secondary">
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>{dict.admin.messages}</span>
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
              <p className="text-sm text-[#17243A]/85">{opp.description}</p>
              {opp.attachmentUrls.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {opp.attachmentUrls.map((url, idx) => (
                    <a
                      key={idx}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[#F7F8FA] px-3 py-1 text-xs font-semibold text-[#071F49] underline"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>Document {idx + 1}</span>
                    </a>
                  ))}
                </div>
              )}
            </GlassCard>
          ))
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#071F49]">
          {locale === "ar" ? "طلبات التوظيف من نموذج التواصل" : "Public Job Inquiries"}
        </h2>
        {inquiries.length === 0 ? (
          <GlassCard className="text-sm text-[#6682AA]">
            {locale === "ar" ? "لا توجد طلبات توظيف من نموذج التواصل حاليًا." : "No public job inquiries yet."}
          </GlassCard>
        ) : (
          inquiries.map((inq) => (
            <GlassCard key={inq.id} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-[#071F49]">
                    {inq.desiredRole || inq.subject} — {inq.name}
                  </h3>
                  <p className="text-xs text-[#6682AA]">
                    {inq.email} {inq.company ? `• ${inq.company}` : ""}
                  </p>
                </div>
                <select
                  value={inq.status}
                  onChange={(e) => changeInqStatus(inq, e.target.value as InquiryItem["status"])}
                  className="rounded-xl border border-[#DCE2EA] bg-white px-3 py-1.5 text-xs font-semibold"
                >
                  <option value="new">new</option>
                  <option value="reviewed">reviewed</option>
                  <option value="replied">replied</option>
                  <option value="converted">converted</option>
                  <option value="archived">archived</option>
                </select>
              </div>
              <p className="text-sm text-[#17243A]/85">{inq.message}</p>
            </GlassCard>
          ))
        )}
      </section>
    </div>
  );
}
