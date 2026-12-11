"use client";

import { getDownloadURL, ref, uploadBytesResumable, deleteObject } from "firebase/storage";
import { addDoc, collection, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import type { AttachmentRecord } from "@/types/ecosystem";
import { getFirebaseServices } from "./client";

export type StorageFolder = AttachmentRecord["folder"];

const CLIENT_ALLOWED_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
]);

const ADMIN_ALLOWED_TYPES = new Set([
  ...CLIENT_ALLOWED_TYPES,
  "image/avif",
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 96);
}

export function validateUploadFile(file: File, folder: StorageFolder): string | null {
  const isClientFolder = folder === "client-uploads";
  const maxSize = isClientFolder
    ? 10 * 1024 * 1024
    : file.type.startsWith("video/")
      ? 50 * 1024 * 1024
      : 25 * 1024 * 1024;

  if (file.size > maxSize) {
    return isClientFolder
      ? "File size exceeds the 10MB limit for client uploads."
      : "File size exceeds maximum allowed limit.";
  }

  const allowed = isClientFolder ? CLIENT_ALLOWED_TYPES : ADMIN_ALLOWED_TYPES;
  if (!allowed.has(file.type)) {
    return `Unsupported file type: ${file.type || "unknown"}`;
  }
  return null;
}

export async function uploadEcosystemFile(params: {
  file: File;
  folder: StorageFolder;
  uid: string;
  visibility?: "public" | "private";
  relatedCollection?: string;
  relatedId?: string;
  onProgress?: (percent: number) => void;
}): Promise<AttachmentRecord> {
  const validationError = validateUploadFile(params.file, params.folder);
  if (validationError) {
    throw new Error(validationError);
  }

  const { storage, db } = getFirebaseServices();
  const safeName = `${Date.now()}_${sanitizeFilename(params.file.name)}`;
  const storagePath =
    params.folder === "client-uploads"
      ? `client-uploads/${params.uid}/${safeName}`
      : `${params.folder}/${safeName}`;

  const storageRef = ref(storage, storagePath);

  await new Promise<void>((resolve, reject) => {
    const task = uploadBytesResumable(storageRef, params.file, {
      contentType: params.file.type,
    });
    task.on(
      "state_changed",
      (snap) => {
        if (params.onProgress && snap.totalBytes > 0) {
          params.onProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100));
        }
      },
      reject,
      () => resolve()
    );
  });

  const downloadUrl = await getDownloadURL(storageRef);
  const visibility = params.visibility ?? (params.folder === "client-uploads" ? "private" : "public");

  const docRef = await addDoc(collection(db, "attachments"), {
    name: params.file.name,
    folder: params.folder,
    storagePath,
    downloadUrl,
    mimeType: params.file.type,
    sizeBytes: params.file.size,
    visibility,
    uploadedBy: params.uid,
    relatedCollection: params.relatedCollection || "",
    relatedId: params.relatedId || "",
    createdAt: serverTimestamp(),
  });

  return {
    id: docRef.id,
    name: params.file.name,
    folder: params.folder,
    storagePath,
    downloadUrl,
    mimeType: params.file.type,
    sizeBytes: params.file.size,
    visibility,
    uploadedBy: params.uid,
    relatedCollection: params.relatedCollection,
    relatedId: params.relatedId,
  };
}

export async function deleteEcosystemAttachment(attachment: AttachmentRecord): Promise<void> {
  const { storage, db } = getFirebaseServices();
  if (attachment.storagePath) {
    try {
      await deleteObject(ref(storage, attachment.storagePath));
    } catch {
      // Proceed to remove Firestore record if object already removed.
    }
  }
  await deleteDoc(doc(db, "attachments", attachment.id));
}
