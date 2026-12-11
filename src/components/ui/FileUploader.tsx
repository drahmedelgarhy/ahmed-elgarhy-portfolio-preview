"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, FileText, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/firebase/auth-context";
import { uploadEcosystemFile, type StorageFolder } from "@/lib/firebase/storage-service";
import type { AttachmentRecord } from "@/types/ecosystem";
import { useToast } from "./ToastProvider";

interface FileUploaderProps {
  folder: StorageFolder;
  accept?: string;
  label: string;
  onUploaded: (attachment: AttachmentRecord) => void;
  visibility?: "public" | "private";
  relatedCollection?: string;
  relatedId?: string;
  disabled?: boolean;
}

export function FileUploader({
  folder,
  accept = ".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx",
  label,
  onUploaded,
  visibility,
  relatedCollection,
  relatedId,
  disabled,
}: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth();
  const { showToast } = useToast();
  const [progress, setProgress] = useState<number | null>(null);
  const [uploadedName, setUploadedName] = useState<string>("");

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!user) {
      showToast("Please sign in before uploading files.", "error");
      return;
    }

    setProgress(0);
    try {
      const record = await uploadEcosystemFile({
        file,
        folder,
        uid: user.uid,
        visibility,
        relatedCollection,
        relatedId,
        onProgress: setProgress,
      });
      setUploadedName(file.name);
      onUploaded(record);
      showToast(`${file.name} uploaded.`, "success");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Upload failed.";
      showToast(msg, "error");
    } finally {
      setProgress(null);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
        disabled={disabled || progress !== null}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={disabled || progress !== null}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-dashed border-[#6682AA]/50 bg-[#F7F8FA] px-4 py-3 text-sm font-medium text-[#071F49] transition hover:border-[#071F49] hover:bg-white cursor-pointer disabled:opacity-60"
      >
        {progress !== null ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{progress}%</span>
          </>
        ) : uploadedName ? (
          <>
            <FileText className="h-4 w-4 text-emerald-700" />
            <span className="truncate">{uploadedName}</span>
          </>
        ) : (
          <>
            <UploadCloud className="h-4 w-4" />
            <span>{label}</span>
          </>
        )}
      </button>
    </div>
  );
}
