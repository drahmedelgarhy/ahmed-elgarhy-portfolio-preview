"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Handshake, MessageSquare, UserPlus } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  adminCreateDocument,
  adminListCollection,
  adminUpdateOpportunityStatus,
} from "@/lib/firebase/firestore-service";
import type { InquiryItem, OpportunityItem, OpportunityStatus } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

const COLLAB_OPP_TYPES = new Set([
  "business_partnership",
  "real_estate_collaboration",
  "marketing_project",
  "media_buying",
  "software_development",
  "design_request",
]);

export default function AdminCollaborationsPage() {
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
    setOpportunities(opps.filter((o) => COLLAB_OPP_TYPES.has(o.type)));
    setInquiries(
      inqs.filter((i) => i.type === "collaboration" || i.type === "partnership" || i.type === "service")
    );
  };

  useEffect(() => {
    reload().catch(() => undefined);
  }, []);

  const promoteToCrm = async (input: {
    name: string;
    email: string;
    company?: string;
    value?: string;
    notes: string;
  }) => {
    if (!user) return;
    await adminCreateDocument(
      "clients",
      {
        name: input.name,
        email: input.email,
        company: input.company || "",
        source: "client-portal",
        interestType: "business_partnership",
        status: "prospect",
        estimatedValue: input.value || "",
        negotiationStage: "initial-review",
        agreementStatus: "pending",
        internalNotes: input.notes.slice(0, 5000),
      },
      { uid: user.uid, email: user.email || "" },
      `Promoted collaboration ${input.name} to CRM`
    );
    showToast(locale === "ar" ? "تمت الإضافة إلى CRM." : "Added to CRM pipeline.", "success");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.collaborations}</h1>
        <p className="text-sm text-[#6682AA]">
          {locale === "ar"
            ? "إدارة عروض التعاون التجاري والشراكات والمشروعات العقارية والبرمجية"
            : "Manage business collaborations, partnerships, marketing, and engineering proposals"}
        </p>
      </div>

      <div className="space-y-4">
        {opportunities.map((opp) => (
          <GlassCard key={opp.id} strong className="space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Handshake className="h-4 w-4 text-[#071F49]" />
                  <h2 className="font-bold text-[#071F49]">{opp.title}</h2>
                  <Badge variant="blue">{dict.opportunityTypes[opp.type]}</Badge>
                  <Badge variant="navy">{dict.opportunityStatuses[opp.status]}</Badge>
                </div>
                <p className="text-xs text-[#6682AA]">
                  {opp.clientName} ({opp.clientEmail}) • {opp.company || "-"}
                  {opp.budgetOrSalary ? ` • ${opp.budgetOrSalary}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <select
                  value={opp.status}
                  onChange={(e) =>
                    user &&
                    adminUpdateOpportunityStatus({
                      opportunity: opp,
                      status: e.target.value as OpportunityStatus,
                      actor: { uid: user.uid, email: user.email || "" },
                    }).then(reload)
                  }
                  className="rounded-xl border border-[#DCE2EA] bg-white px-3 py-1.5 text-xs font-semibold"
                >
                  {(Object.keys(dict.opportunityStatuses) as OpportunityStatus[]).map((s) => (
                    <option key={s} value={s}>
                      {dict.opportunityStatuses[s]}
                    </option>
                  ))}
                </select>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    promoteToCrm({
                      name: opp.clientName,
                      email: opp.clientEmail,
                      company: opp.company,
                      value: opp.budgetOrSalary,
                      notes: opp.description,
                    })
                  }
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>CRM</span>
                </Button>
                {opp.conversationId && (
                  <Link href={`/admin/messages?cid=${opp.conversationId}`}>
                    <Button size="sm" variant="ghost">
                      <MessageSquare className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                )}
              </div>
            </div>
            <p className="text-sm text-[#17243A]/85">{opp.description}</p>
          </GlassCard>
        ))}

        {inquiries.map((inq) => (
          <GlassCard key={inq.id} className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="silver">{dict.inquiryTypes[inq.type]}</Badge>
                  <h3 className="font-bold text-[#071F49]">{inq.subject}</h3>
                </div>
                <p className="text-xs text-[#6682AA]">
                  {inq.name} ({inq.email}) {inq.company ? `• ${inq.company}` : ""}{" "}
                  {inq.budgetOrValue ? `• ${inq.budgetOrValue}` : ""}
                </p>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  promoteToCrm({
                    name: inq.name,
                    email: inq.email,
                    company: inq.company,
                    value: inq.budgetOrValue,
                    notes: inq.message,
                  })
                }
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>CRM</span>
              </Button>
            </div>
            <p className="text-sm text-[#17243A]/85">{inq.message}</p>
          </GlassCard>
        ))}

        {opportunities.length === 0 && inquiries.length === 0 && (
          <GlassCard className="text-sm text-[#6682AA]">
            {locale === "ar"
              ? "لا توجد عروض تعاون تجاري أو شراكات واردة حتى الآن."
              : "No incoming collaboration proposals yet."}
          </GlassCard>
        )}
      </div>
    </div>
  );
}
