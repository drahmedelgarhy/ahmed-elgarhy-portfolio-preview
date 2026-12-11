"use client";

import React, { useEffect, useState } from "react";
import { Activity, Search } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { adminListCollection } from "@/lib/firebase/firestore-service";
import type { ActivityLogItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatFirestoreDate } from "@/lib/utils";

export default function AdminActivityPage() {
  const { locale, dict } = useLocale();
  const [logs, setLogs] = useState<ActivityLogItem[]>([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    adminListCollection<ActivityLogItem>("activity_logs", 250)
      .then(setLogs)
      .catch(() => undefined);
  }, []);

  const q = searchText.trim().toLowerCase();
  const filtered = logs.filter(
    (l) =>
      !q ||
      l.summary.toLowerCase().includes(q) ||
      l.collectionName.toLowerCase().includes(q) ||
      l.actorEmail.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Activity className="h-6 w-6 text-[#071F49]" />
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.activity}</h1>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
        <input
          type="search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder={dict.common.search}
          className="w-full rounded-xl border border-[#DCE2EA] bg-white py-2.5 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
        />
      </div>

      <GlassCard strong className="space-y-2">
        {filtered.length === 0 ? (
          <p className="text-sm text-[#6682AA]">No audit records found.</p>
        ) : (
          filtered.map((log) => (
            <div
              key={log.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-xs"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="navy">{log.action}</Badge>
                <Badge variant="silver">{log.collectionName}</Badge>
                <span className="font-semibold text-[#071F49]">{log.summary}</span>
              </div>
              <span className="text-[#6682AA]">
                {log.actorEmail} • {formatFirestoreDate(log.createdAt, locale)}
              </span>
            </div>
          ))
        )}
      </GlassCard>
    </div>
  );
}
