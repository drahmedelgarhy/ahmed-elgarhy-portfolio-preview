"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from "firebase/firestore";
import {
  DEFAULT_CERTIFICATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_EXPERTISE,
  DEFAULT_OWNER_PROFILE,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SKILLS,
  DEFAULT_TRAINING_PROGRAMS,
} from "@/data/verified-content";
import type {
  ActivityLogItem,
  AnalyticsEvent,
  AppointmentItem,
  ArticleItem,
  AttachmentRecord,
  CategoryItem,
  CertificationItem,
  ClientRecord,
  ConversationItem,
  ExperienceItem,
  ExpertiseItem,
  InquiryItem,
  Locale,
  MessageItem,
  NotificationItem,
  OpportunityItem,
  OpportunityStatus,
  OpportunityType,
  OwnerProfile,
  ProjectItem,
  SiteSettings,
  SkillItem,
  TaskItem,
  TestimonialItem,
  TrainingProgram,
  UserProfile,
} from "@/types/ecosystem";
import { getFirebaseServices, hasFirebaseConfig } from "./client";

const LAST_INQUIRY_TS_KEY = "ae_last_inquiry_ts";

function mapDocs<T extends { id: string }>(snap: { docs: { id: string; data: () => Record<string, unknown> }[] }): T[] {
  return snap.docs.map((d) => ({ ...(d.data() as Omit<T, "id">), id: d.id }) as T);
}

// ---------- Public Content Fetchers (Firestore + Verified Content Fallback) ----------

export async function getPublicProfile(): Promise<OwnerProfile> {
  if (!hasFirebaseConfig()) return DEFAULT_OWNER_PROFILE;
  try {
    const { db } = getFirebaseServices();
    const snap = await getDoc(doc(db, "profiles", "owner"));
    if (!snap.exists()) return DEFAULT_OWNER_PROFILE;
    return { ...DEFAULT_OWNER_PROFILE, ...(snap.data() as Partial<OwnerProfile>), id: snap.id };
  } catch {
    return DEFAULT_OWNER_PROFILE;
  }
}

export async function getPublicSettings(): Promise<SiteSettings> {
  if (!hasFirebaseConfig()) return DEFAULT_SITE_SETTINGS;
  try {
    const { db } = getFirebaseServices();
    const snap = await getDoc(doc(db, "settings", "global"));
    if (!snap.exists()) return DEFAULT_SITE_SETTINGS;
    return { ...DEFAULT_SITE_SETTINGS, ...(snap.data() as Partial<SiteSettings>), id: snap.id };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getPublishedExperiences(): Promise<ExperienceItem[]> {
  if (!hasFirebaseConfig()) return DEFAULT_EXPERIENCES;
  try {
    const { db } = getFirebaseServices();
    const q = query(
      collection(db, "experiences"),
      where("status", "==", "published"),
      orderBy("order", "asc")
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_EXPERIENCES;
    return mapDocs<ExperienceItem>(snap as never);
  } catch {
    return DEFAULT_EXPERIENCES;
  }
}

export async function getPublishedExpertise(): Promise<ExpertiseItem[]> {
  if (!hasFirebaseConfig()) return DEFAULT_EXPERTISE;
  try {
    const { db } = getFirebaseServices();
    const q = query(
      collection(db, "expertise"),
      where("status", "==", "published"),
      orderBy("order", "asc")
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_EXPERTISE;
    return mapDocs<ExpertiseItem>(snap as never);
  } catch {
    return DEFAULT_EXPERTISE;
  }
}

export async function getPublishedSkills(): Promise<SkillItem[]> {
  if (!hasFirebaseConfig()) return DEFAULT_SKILLS;
  try {
    const { db } = getFirebaseServices();
    const q = query(
      collection(db, "skills"),
      where("visible", "==", true),
      orderBy("order", "asc")
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_SKILLS;
    return mapDocs<SkillItem>(snap as never);
  } catch {
    return DEFAULT_SKILLS;
  }
}

export async function getPublishedProjects(): Promise<ProjectItem[]> {
  if (!hasFirebaseConfig()) return [];
  try {
    const { db } = getFirebaseServices();
    const q = query(
      collection(db, "projects"),
      where("status", "==", "published"),
      orderBy("order", "asc")
    );
    const snap = await getDocs(q);
    return mapDocs<ProjectItem>(snap as never);
  } catch {
    return [];
  }
}

export async function getPublishedCertifications(): Promise<CertificationItem[]> {
  if (!hasFirebaseConfig()) return DEFAULT_CERTIFICATIONS;
  try {
    const { db } = getFirebaseServices();
    const q = query(
      collection(db, "certifications"),
      where("status", "==", "published"),
      orderBy("order", "asc")
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_CERTIFICATIONS;
    return mapDocs<CertificationItem>(snap as never);
  } catch {
    return DEFAULT_CERTIFICATIONS;
  }
}

export async function getPublishedTraining(): Promise<TrainingProgram[]> {
  if (!hasFirebaseConfig()) return DEFAULT_TRAINING_PROGRAMS;
  try {
    const { db } = getFirebaseServices();
    const q = query(
      collection(db, "training"),
      where("status", "==", "published"),
      orderBy("order", "asc")
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_TRAINING_PROGRAMS;
    return mapDocs<TrainingProgram>(snap as never);
  } catch {
    return DEFAULT_TRAINING_PROGRAMS;
  }
}

export async function getPublishedArticles(): Promise<ArticleItem[]> {
  if (!hasFirebaseConfig()) return [];
  try {
    const { db } = getFirebaseServices();
    const q = query(
      collection(db, "articles"),
      where("status", "==", "published"),
      orderBy("publishedAt", "desc")
    );
    const snap = await getDocs(q);
    return mapDocs<ArticleItem>(snap as never);
  } catch {
    return [];
  }
}

export async function getPublishedTestimonials(): Promise<TestimonialItem[]> {
  if (!hasFirebaseConfig()) return [];
  try {
    const { db } = getFirebaseServices();
    const q = query(
      collection(db, "testimonials"),
      where("status", "==", "published"),
      orderBy("order", "asc")
    );
    const snap = await getDocs(q);
    return mapDocs<TestimonialItem>(snap as never);
  } catch {
    return [];
  }
}

// ---------- Public Inquiry & Analytics ----------

export async function submitPublicInquiry(input: {
  type: InquiryItem["type"];
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  desiredRole?: string;
  budgetOrValue?: string;
  attachmentUrl?: string;
  attachmentName?: string;
  locale: Locale;
  consentAccepted: boolean;
  honeypot?: string;
  userId?: string | null;
}): Promise<string> {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    throw new Error("Spam protection triggered.");
  }
  if (!input.consentAccepted) {
    throw new Error("Privacy consent is required.");
  }

  if (typeof window !== "undefined") {
    const lastTs = Number(window.sessionStorage.getItem(LAST_INQUIRY_TS_KEY) || "0");
    if (Date.now() - lastTs < 20_000) {
      throw new Error("Please wait a moment before sending another request.");
    }
  }

  const { db } = getFirebaseServices();
  const payload = {
    type: input.type,
    name: input.name.trim().slice(0, 120),
    email: input.email.trim().slice(0, 160),
    phone: (input.phone || "").trim().slice(0, 40),
    company: (input.company || "").trim().slice(0, 120),
    subject: input.subject.trim().slice(0, 200),
    message: input.message.trim().slice(0, 5000),
    desiredRole: (input.desiredRole || "").trim().slice(0, 120),
    budgetOrValue: (input.budgetOrValue || "").trim().slice(0, 100),
    attachmentUrl: input.attachmentUrl || "",
    attachmentName: input.attachmentName || "",
    locale: input.locale,
    consentAccepted: true,
    honeypot: "",
    status: "new",
    priority: "normal",
    userId: input.userId || null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const ref = await addDoc(collection(db, "inquiries"), payload);

  if (typeof window !== "undefined") {
    window.sessionStorage.setItem(LAST_INQUIRY_TS_KEY, String(Date.now()));
  }

  // Notify admin (allowed by Firestore rules when notification matches inquiry type)
  try {
    await addDoc(collection(db, "notifications"), {
      recipientId: "admin",
      recipientRole: "admin",
      type: "new_inquiry",
      title: {
        ar: `طلب تواصل جديد: ${input.type}`,
        en: `New inquiry: ${input.type}`,
      },
      body: {
        ar: `${input.name} — ${input.subject}`,
        en: `${input.name} — ${input.subject}`,
      },
      link: "/admin/messages",
      read: false,
      relatedId: ref.id,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Cloud Function trigger or inbox polling still handles notification.
  }

  return ref.id;
}

export async function trackAnalyticsEvent(
  path: string,
  locale: Locale,
  eventType: AnalyticsEvent["eventType"] = "pageview"
): Promise<void> {
  if (typeof window === "undefined" || !hasFirebaseConfig()) return;
  try {
    const { db } = getFirebaseServices();
    const width = window.innerWidth;
    const deviceType: AnalyticsEvent["deviceType"] =
      width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop";

    await addDoc(collection(db, "analytics"), {
      path: path.slice(0, 200),
      locale,
      referrer: (document.referrer || "direct").slice(0, 200),
      deviceType,
      timezone: (Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC").slice(0, 80),
      eventType,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking telemetry.
  }
}

// ---------- Client & Opportunity Portal Operations ----------

export async function createClientOpportunity(input: {
  clientId: string;
  clientName: string;
  clientEmail: string;
  company?: string;
  type: OpportunityType;
  title: string;
  description: string;
  budgetOrSalary?: string;
  timeline?: string;
  attachmentUrls?: string[];
}): Promise<{ opportunityId: string; conversationId: string }> {
  const { db } = getFirebaseServices();

  const convRef = await addDoc(collection(db, "conversations"), {
    clientId: input.clientId,
    clientName: input.clientName.slice(0, 120),
    clientEmail: input.clientEmail.slice(0, 160),
    subject: input.title.trim().slice(0, 200),
    opportunityId: "",
    status: "open",
    priority: "normal",
    unreadByAdmin: 1,
    unreadByClient: 0,
    lastMessagePreview: input.description.trim().slice(0, 160),
    lastMessageAt: serverTimestamp(),
    createdAt: serverTimestamp(),
  });

  const oppRef = await addDoc(collection(db, "opportunities"), {
    clientId: input.clientId,
    clientName: input.clientName.slice(0, 120),
    clientEmail: input.clientEmail.slice(0, 160),
    company: (input.company || "").trim().slice(0, 120),
    type: input.type,
    title: input.title.trim().slice(0, 200),
    description: input.description.trim().slice(0, 5000),
    budgetOrSalary: (input.budgetOrSalary || "").trim().slice(0, 100),
    timeline: (input.timeline || "").trim().slice(0, 100),
    status: "new" satisfies OpportunityStatus,
    priority: "normal",
    attachmentUrls: (input.attachmentUrls || []).slice(0, 10),
    conversationId: convRef.id,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await updateDoc(doc(db, "conversations", convRef.id), {
    opportunityId: oppRef.id,
  });

  await addDoc(collection(db, "messages"), {
    conversationId: convRef.id,
    clientId: input.clientId,
    senderId: input.clientId,
    senderRole: "client",
    senderName: input.clientName.slice(0, 120),
    body: input.description.trim().slice(0, 5000),
    attachmentUrl: input.attachmentUrls?.[0] || "",
    attachmentName: "",
    read: false,
    createdAt: serverTimestamp(),
  });

  try {
    await addDoc(collection(db, "notifications"), {
      recipientId: "admin",
      recipientRole: "admin",
      type: "new_opportunity",
      title: {
        ar: `طلب عميل جديد: ${input.title}`,
        en: `New client request: ${input.title}`,
      },
      body: {
        ar: `من ${input.clientName}`,
        en: `From ${input.clientName}`,
      },
      link: "/admin/messages",
      read: false,
      relatedId: oppRef.id,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Cloud Function fallback covers this too.
  }

  return { opportunityId: oppRef.id, conversationId: convRef.id };
}

export function subscribeClientOpportunities(
  uid: string,
  callback: (items: OpportunityItem[]) => void
): Unsubscribe {
  const { db } = getFirebaseServices();
  const q = query(
    collection(db, "opportunities"),
    where("clientId", "==", uid),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => callback(mapDocs<OpportunityItem>(snap as never)), () => callback([]));
}

export function subscribeClientConversations(
  uid: string,
  callback: (items: ConversationItem[]) => void
): Unsubscribe {
  const { db } = getFirebaseServices();
  const q = query(
    collection(db, "conversations"),
    where("clientId", "==", uid),
    orderBy("lastMessageAt", "desc")
  );
  return onSnapshot(q, (snap) => callback(mapDocs<ConversationItem>(snap as never)), () => callback([]));
}

export function subscribeConversationMessages(
  conversationId: string,
  clientId: string | null,
  callback: (items: MessageItem[]) => void
): Unsubscribe {
  const { db } = getFirebaseServices();
  const q = clientId
    ? query(
        collection(db, "messages"),
        where("clientId", "==", clientId),
        where("conversationId", "==", conversationId),
        orderBy("createdAt", "asc")
      )
    : query(
        collection(db, "messages"),
        where("conversationId", "==", conversationId),
        orderBy("createdAt", "asc")
      );
  return onSnapshot(q, (snap) => callback(mapDocs<MessageItem>(snap as never)), () => callback([]));
}

export async function sendConversationMessage(input: {
  conversationId: string;
  clientId: string;
  senderId: string;
  senderRole: "admin" | "client";
  senderName: string;
  body: string;
  attachmentUrl?: string;
  attachmentName?: string;
}): Promise<void> {
  const { db } = getFirebaseServices();
  const cleanBody = input.body.trim().slice(0, 5000);
  if (!cleanBody && !input.attachmentUrl) return;

  await addDoc(collection(db, "messages"), {
    conversationId: input.conversationId,
    clientId: input.clientId,
    senderId: input.senderId,
    senderRole: input.senderRole,
    senderName: input.senderName.slice(0, 120),
    body: cleanBody || (input.attachmentName ? `[File] ${input.attachmentName}` : "Attachment"),
    attachmentUrl: input.attachmentUrl || "",
    attachmentName: input.attachmentName || "",
    read: false,
    createdAt: serverTimestamp(),
  });

  await updateDoc(doc(db, "conversations", input.conversationId), {
    lastMessagePreview: (cleanBody || input.attachmentName || "Attachment").slice(0, 160),
    lastMessageAt: serverTimestamp(),
    ...(input.senderRole === "admin"
      ? { unreadByClient: 1, unreadByAdmin: 0 }
      : { unreadByAdmin: 1, unreadByClient: 0 }),
  });

  await addDoc(collection(db, "notifications"), {
    recipientId: input.senderRole === "admin" ? input.clientId : "admin",
    recipientRole: input.senderRole === "admin" ? "client" : "admin",
    type: "new_message",
    title: {
      ar: input.senderRole === "admin" ? "رد جديد من أحمد الجارحي" : `رسالة جديدة من ${input.senderName}`,
      en: input.senderRole === "admin" ? "New reply from Ahmed Elgarhy" : `New message from ${input.senderName}`,
    },
    body: {
      ar: cleanBody.slice(0, 140),
      en: cleanBody.slice(0, 140),
    },
    link: input.senderRole === "admin" ? "/portal/messages" : "/admin/messages",
    read: false,
    relatedId: input.conversationId,
    createdAt: serverTimestamp(),
  });
}

export async function requestClientAppointment(input: {
  clientId: string;
  clientName: string;
  clientEmail: string;
  opportunityId?: string;
  topic: string;
  preferredDate: string;
  preferredTime: string;
  meetingType: AppointmentItem["meetingType"];
  notes?: string;
}): Promise<string> {
  const { db } = getFirebaseServices();
  const ref = await addDoc(collection(db, "appointments"), {
    clientId: input.clientId,
    clientName: input.clientName.slice(0, 120),
    clientEmail: input.clientEmail.slice(0, 160),
    opportunityId: input.opportunityId || "",
    topic: input.topic.trim().slice(0, 200),
    preferredDate: input.preferredDate,
    preferredTime: input.preferredTime,
    meetingType: input.meetingType,
    meetingLink: "",
    notes: (input.notes || "").trim().slice(0, 1000),
    status: "requested",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await addDoc(collection(db, "notifications"), {
      recipientId: "admin",
      recipientRole: "admin",
      type: "appointment_request",
      title: {
        ar: `طلب موعد اجتماع: ${input.topic}`,
        en: `Meeting request: ${input.topic}`,
      },
      body: {
        ar: `${input.clientName} — ${input.preferredDate} ${input.preferredTime}`,
        en: `${input.clientName} — ${input.preferredDate} ${input.preferredTime}`,
      },
      link: "/admin/crm",
      read: false,
      relatedId: ref.id,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking.
  }

  return ref.id;
}

export function subscribeClientAppointments(
  uid: string,
  callback: (items: AppointmentItem[]) => void
): Unsubscribe {
  const { db } = getFirebaseServices();
  const q = query(
    collection(db, "appointments"),
    where("clientId", "==", uid),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => callback(mapDocs<AppointmentItem>(snap as never)), () => callback([]));
}

export function subscribeNotifications(
  recipientId: string,
  callback: (items: NotificationItem[]) => void
): Unsubscribe {
  const { db } = getFirebaseServices();
  const q = query(
    collection(db, "notifications"),
    where("recipientId", "==", recipientId),
    orderBy("createdAt", "desc"),
    limit(40)
  );
  return onSnapshot(q, (snap) => callback(mapDocs<NotificationItem>(snap as never)), () => callback([]));
}

export async function markNotificationRead(id: string): Promise<void> {
  const { db } = getFirebaseServices();
  await updateDoc(doc(db, "notifications", id), { read: true });
}

export async function listClientAttachments(uid: string): Promise<AttachmentRecord[]> {
  const { db } = getFirebaseServices();
  const q = query(
    collection(db, "attachments"),
    where("uploadedBy", "==", uid),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return mapDocs<AttachmentRecord>(snap as never);
}

// ---------- Admin Control Center Operations ----------

export async function logAdminActivity(input: {
  actorUid: string;
  actorEmail: string;
  action: ActivityLogItem["action"];
  collectionName: string;
  targetId: string;
  summary: string;
}): Promise<void> {
  try {
    const { db } = getFirebaseServices();
    await addDoc(collection(db, "activity_logs"), {
      actorUid: input.actorUid,
      actorEmail: input.actorEmail,
      action: input.action,
      collectionName: input.collectionName,
      targetId: input.targetId,
      summary: input.summary.slice(0, 300),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking audit write.
  }
}

export async function adminListCollection<T extends { id: string }>(
  collectionName: string,
  maxItems = 200
): Promise<T[]> {
  const { db } = getFirebaseServices();
  const snap = await getDocs(query(collection(db, collectionName), limit(maxItems)));
  return mapDocs<T>(snap as never);
}

export async function adminSaveDocument(
  collectionName: string,
  id: string,
  data: Record<string, unknown>,
  actor: { uid: string; email: string },
  summary: string
): Promise<void> {
  const { db } = getFirebaseServices();
  await setDoc(
    doc(db, collectionName, id),
    {
      ...data,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  await logAdminActivity({
    actorUid: actor.uid,
    actorEmail: actor.email,
    action: "update",
    collectionName,
    targetId: id,
    summary,
  });
}

export async function adminCreateDocument(
  collectionName: string,
  data: Record<string, unknown>,
  actor: { uid: string; email: string },
  summary: string
): Promise<string> {
  const { db } = getFirebaseServices();
  const ref = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  await logAdminActivity({
    actorUid: actor.uid,
    actorEmail: actor.email,
    action: "create",
    collectionName,
    targetId: ref.id,
    summary,
  });
  return ref.id;
}

export async function adminDeleteDocument(
  collectionName: string,
  id: string,
  actor: { uid: string; email: string },
  summary: string
): Promise<void> {
  const { db } = getFirebaseServices();
  await deleteDoc(doc(db, collectionName, id));
  await logAdminActivity({
    actorUid: actor.uid,
    actorEmail: actor.email,
    action: "delete",
    collectionName,
    targetId: id,
    summary,
  });
}

export async function adminUpdateOpportunityStatus(params: {
  opportunity: OpportunityItem;
  status: OpportunityStatus;
  actor: { uid: string; email: string };
}): Promise<void> {
  const { db } = getFirebaseServices();
  await updateDoc(doc(db, "opportunities", params.opportunity.id), {
    status: params.status,
    updatedAt: serverTimestamp(),
  });

  await addDoc(collection(db, "notifications"), {
    recipientId: params.opportunity.clientId,
    recipientRole: "client",
    type: "status_update",
    title: {
      ar: `تحديث حالة الطلب: ${params.opportunity.title}`,
      en: `Request status updated: ${params.opportunity.title}`,
    },
    body: {
      ar: `الحالة الحالية: ${params.status}`,
      en: `Current status: ${params.status}`,
    },
    link: `/portal/requests`,
    read: false,
    relatedId: params.opportunity.id,
    createdAt: serverTimestamp(),
  });

  await logAdminActivity({
    actorUid: params.actor.uid,
    actorEmail: params.actor.email,
    action: "status_change",
    collectionName: "opportunities",
    targetId: params.opportunity.id,
    summary: `Updated opportunity ${params.opportunity.title} -> ${params.status}`,
  });
}

export async function syncVerifiedContentToFirestore(actor: { uid: string; email: string }): Promise<number> {
  const { db } = getFirebaseServices();
  let count = 0;

  await setDoc(
    doc(db, "profiles", "owner"),
    { ...DEFAULT_OWNER_PROFILE, updatedAt: serverTimestamp() },
    { merge: true }
  );
  count += 1;

  await setDoc(
    doc(db, "settings", "global"),
    { ...DEFAULT_SITE_SETTINGS, updatedAt: serverTimestamp() },
    { merge: true }
  );
  count += 1;

  for (const exp of DEFAULT_EXPERIENCES) {
    await setDoc(
      doc(db, "experiences", exp.id),
      { ...exp, createdAt: serverTimestamp(), updatedAt: serverTimestamp() },
      { merge: true }
    );
    count += 1;
  }

  for (const item of DEFAULT_EXPERTISE) {
    await setDoc(
      doc(db, "expertise", item.id),
      { ...item, updatedAt: serverTimestamp() },
      { merge: true }
    );
    count += 1;
  }

  for (const skill of DEFAULT_SKILLS) {
    await setDoc(
      doc(db, "skills", skill.id),
      { ...skill, updatedAt: serverTimestamp() },
      { merge: true }
    );
    count += 1;
  }

  for (const cert of DEFAULT_CERTIFICATIONS) {
    await setDoc(
      doc(db, "certifications", cert.id),
      { ...cert, updatedAt: serverTimestamp() },
      { merge: true }
    );
    count += 1;
  }

  for (const prog of DEFAULT_TRAINING_PROGRAMS) {
    await setDoc(
      doc(db, "training", prog.id),
      { ...prog, updatedAt: serverTimestamp() },
      { merge: true }
    );
    count += 1;
  }

  const defaultCategories: CategoryItem[] = [
    { id: "cat-real-estate", scope: "portfolio", slug: "real-estate", name: { ar: "العقارات", en: "Real Estate" }, order: 1 },
    { id: "cat-marketing", scope: "portfolio", slug: "marketing-campaigns", name: { ar: "الحملات التسويقية", en: "Marketing Campaigns" }, order: 2 },
    { id: "cat-media-buying", scope: "portfolio", slug: "media-buying", name: { ar: "شراء الإعلانات", en: "Media Buying" }, order: 3 },
    { id: "cat-branding", scope: "portfolio", slug: "branding-graphic-design", name: { ar: "الهوية والتصميم", en: "Branding & Graphic Design" }, order: 4 },
    { id: "cat-web", scope: "portfolio", slug: "web-development", name: { ar: "تطوير الويب", en: "Web Development" }, order: 5 },
    { id: "cat-mobile", scope: "portfolio", slug: "mobile-applications", name: { ar: "تطبيقات الموبايل", en: "Mobile Applications" }, order: 6 },
    { id: "cat-uiux", scope: "portfolio", slug: "ui-ux", name: { ar: "UI/UX", en: "UI/UX" }, order: 7 },
    { id: "cat-photo", scope: "portfolio", slug: "photography", name: { ar: "التصوير الفوتوغرافي", en: "Photography" }, order: 8 },
    { id: "cat-video", scope: "portfolio", slug: "video-production", name: { ar: "إنتاج الفيديو", en: "Video Production" }, order: 9 },
    { id: "cat-ai", scope: "portfolio", slug: "ai-automation", name: { ar: "الذكاء الاصطناعي والأتمتة", en: "AI & Automation" }, order: 10 },
  ];

  for (const cat of defaultCategories) {
    await setDoc(doc(db, "categories", cat.id), cat, { merge: true });
    count += 1;
  }

  await logAdminActivity({
    actorUid: actor.uid,
    actorEmail: actor.email,
    action: "sync",
    collectionName: "system",
    targetId: "verified-initial-seed",
    summary: `Synchronized ${count} verified profile/CMS records to Firestore`,
  });

  return count;
}

export type AdminSnapshotPayload = {
  users: UserProfile[];
  clients: ClientRecord[];
  inquiries: InquiryItem[];
  opportunities: OpportunityItem[];
  conversations: ConversationItem[];
  appointments: AppointmentItem[];
  tasks: TaskItem[];
  projects: ProjectItem[];
  articles: ArticleItem[];
  analytics: AnalyticsEvent[];
  activityLogs: ActivityLogItem[];
};
