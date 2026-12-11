"use client";

import React, { useEffect, useState } from "react";
import { Copy, ExternalLink, FolderOpen, Trash2 } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { adminListCollection } from "@/lib/firebase/firestore-service";
import { deleteEcosystemAttachment, type StorageFolder } from "@/lib/firebase/storage-service";
import type { AttachmentRecord } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FileUploader } from "@/components/ui/FileUploader";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";
import { formatBytes } from "@/lib/utils";

const FOLDERS: ("all" | StorageFolder)[] = [
  "all",
  "profile",
  "logos",
  "portfolio",
  "certificates",
  "articles",
  "cv",
  "client-uploads",
];

export default function AdminMediaPage() {
  const { locale, dict } = useLocale();
  const { showToast } = useToast();
  const [items, setItems] = useState<AttachmentRecord[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<"all" | StorageFolder>("all");
  const [uploadFolder, setUploadFolder] = useState<StorageFolder>("portfolio");

  const reload = async () => {
    const list = await adminListCollection<AttachmentRecord>("attachments", 250);
    setItems(list);
  };

  useEffect(() => {
    reload().catch(() => undefined);
  }, []);

  const filtered =
    selectedFolder === "all" ? items : items.filter((i) => i.folder === selectedFolder);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.media}</h1>

      <GlassCard strong className="grid gap-4 sm:grid-cols-2 items-end">
        <div>
          <label className="mb-1 block text-xs font-bold text-[#071F49]">
            {locale === "ar" ? "المجلد المستهدف للرفع" : "Target Upload Folder"}
          </label>
          <select
            value={uploadFolder}
            onChange={(e) => setUploadFolder(e.target.value as StorageFolder)}
            className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
          >
            {FOLDERS.filter((f) => f !== "all").map((f) => (
              <option key={f} value={f}>
                /{f}/
              </option>
            ))}
          </select>
        </div>

        <FileUploader
          folder={uploadFolder}
          visibility={uploadFolder === "client-uploads" ? "private" : "public"}
          accept="image/*,video/*,.pdf,.doc,.docx"
          label={locale === "ar" ? `رفع ملف إلى /${uploadFolder}/` : `Upload to /${uploadFolder}/`}
          onUploaded={() => {
            reload().catch(() => undefined);
          }}
        />
      </GlassCard>

      <div className="flex flex-wrap gap-2">
        {FOLDERS.map((folder) => (
          <button
            key={folder}
            type="button"
            onClick={() => setSelectedFolder(folder)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer ${
              selectedFolder === folder
                ? "border-[#071F49] bg-[#071F49] text-white"
                : "border-[#DCE2EA] bg-white text-[#17243A]"
            }`}
          >
            {folder === "all" ? "All" : `/${folder}/`}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((att) => (
          <GlassCard key={att.id} className="space-y-3">
            {att.mimeType.startsWith("image/") ? (
              <img
                src={att.downloadUrl}
                alt={att.name}
                className="aspect-video w-full rounded-xl object-cover bg-[#ECEFF4]"
              />
            ) : (
              <div className="flex aspect-video w-full items-center justify-center rounded-xl bg-[#F7F8FA] text-[#6682AA]">
                <FolderOpen className="h-8 w-8" />
              </div>
            )}

            <div className="space-y-1">
              <p className="truncate text-sm font-bold text-[#071F49]">{att.name}</p>
              <div className="flex items-center gap-2 text-[11px] text-[#6682AA]">
                <Badge variant="silver">/{att.folder}/</Badge>
                <span>{formatBytes(att.sizeBytes)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  navigator.clipboard.writeText(att.downloadUrl);
                  showToast("URL copied.", "success");
                }}
              >
                <Copy className="h-3.5 w-3.5" />
                <span>URL</span>
              </Button>
              <a href={att.downloadUrl} target="_blank" rel="noopener noreferrer">
                <Button size="sm" variant="ghost">
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </a>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => deleteEcosystemAttachment(att).then(reload)}
              >
                <Trash2 className="h-3.5 w-3.5 text-red-600" />
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
