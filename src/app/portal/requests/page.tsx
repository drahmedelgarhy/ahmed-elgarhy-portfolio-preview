"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FilePlus2, FolderKanban, MessageSquare } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { subscribeClientOpportunities } from "@/lib/firebase/firestore-service";
import type { OpportunityItem, OpportunityStatus } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatFirestoreDate } from "@/lib/utils";

const STAGES: OpportunityStatus[] = [
  "new",
  "under_review",
  "in_discussion",
  "proposal_sent",
  "in_progress",
  "completed",
];

export default function PortalRequestsPage() {
  const { locale, dict } = useLocale();
  const { user } = useAuth();
  const [items, setItems] = useState<OpportunityItem[]>([]);

  useEffect(() => {
    if (!user) return;
    return subscribeClientOpportunities(user.uid, setItems);
  }, [user]);

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.portal.requests}</h1>
          <p className="text-sm text-[#6682AA]">{dict.portal.onlyYourData}</p>
        </div>
        <Link href="/portal/requests/new">
          <Button>
            <FilePlus2 className="h-4 w-4" />
            <span>{dict.portal.newRequest}</span>
          </Button>
        </Link>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<FolderKanban className="h-6 w-6" />}
          title={locale === "ar" ? "لا توجد طلبات مسجلة" : "No Requests Yet"}
          description={
            locale === "ar"
              ? "أرسل طلب تعاون تجاري، مشروع تسويقي، تطوير برمجي، استشارة، أو فرصة عمل وتابع حالته خطوة بخطوة."
              : "Submit a project, collaboration, job opportunity, or consultation request and follow every stage."
          }
          action={
            <Link href="/portal/requests/new">
              <Button>{dict.portal.newRequest}</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {items.map((opp) => {
            const stageIdx = STAGES.indexOf(opp.status);
            return (
              <GlassCard key={opp.id} strong className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="blue">{dict.opportunityTypes[opp.type]}</Badge>
                      <Badge
                        variant={
                          opp.status === "completed"
                            ? "success"
                            : opp.status === "rejected"
                              ? "danger"
                              : "navy"
                        }
                      >
                        {dict.opportunityStatuses[opp.status]}
                      </Badge>
                    </div>
                    <h2 className="text-lg font-bold text-[#071F49]">{opp.title}</h2>
                    <p className="text-xs text-[#6682AA]">
                      {formatFirestoreDate(opp.createdAt, locale)}
                      {opp.budgetOrSalary ? ` • ${opp.budgetOrSalary}` : ""}
                    </p>
                  </div>

                  {opp.conversationId && (
                    <Link href={`/portal/messages?cid=${opp.conversationId}`}>
                      <Button size="sm" variant="secondary">
                        <MessageSquare className="h-4 w-4" />
                        <span>{dict.portal.messages}</span>
                      </Button>
                    </Link>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-[#17243A]/85">{opp.description}</p>

                {opp.attachmentUrls.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {opp.attachmentUrls.map((url, idx) => (
                      <a
                        key={idx}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-[#DCE2EA] bg-[#F7F8FA] px-3 py-1 text-xs font-semibold text-[#071F49] hover:bg-white"
                      >
                        {locale === "ar" ? `مرفق ${idx + 1}` : `Attachment ${idx + 1}`}
                      </a>
                    ))}
                  </div>
                )}

                {opp.status !== "rejected" && opp.status !== "archived" && (
                  <div className="grid grid-cols-3 gap-1.5 border-t border-[#DCE2EA] pt-4 sm:grid-cols-6">
                    {STAGES.map((st, idx) => {
                      const reached = stageIdx >= idx;
                      return (
                        <div key={st} className="space-y-1">
                          <div
                            className={`h-1.5 rounded-full ${
                              reached ? "bg-[#071F49]" : "bg-[#DCE2EA]"
                            }`}
                          />
                          <p
                            className={`text-[10px] font-semibold ${
                              reached ? "text-[#071F49]" : "text-[#6682AA]"
                            }`}
                          >
                            {dict.opportunityStatuses[st]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
