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
import { FLAGSHIP_PROJECTS, mergeWithFlagshipProjects } from "@/data/flagship-projects";
import {
  COURSES_CATALOG,
  type CourseCategoryId,
  type CourseDetail,
  type CourseLesson,
} from "@/data/courses";
import {
  formatDurationIso,
  formatRealDuration,
  hasRealVideo,
} from "@/lib/courses/course-metrics";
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
  if (!hasFirebaseConfig()) return FLAGSHIP_PROJECTS;
  try {
    const { db } = getFirebaseServices();
    const q = query(
      collection(db, "projects"),
      where("status", "==", "published"),
      orderBy("order", "asc")
    );
    const snap = await getDocs(q);
    return mergeWithFlagshipProjects(mapDocs<ProjectItem>(snap as never));
  } catch {
    return FLAGSHIP_PROJECTS;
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
    { id: "cat-media-buying", scope: "portfolio", slug: "media-buying", name: { ar: "ميديا باينج", en: "Media Buying" }, order: 3 },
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

// ---------- Dynamic Cloud-Synced Courses CMS (Zero App-Store Rebuild) ----------

export type AdminCourseRecord = CourseDetail & {
  id?: string;
  status: "published" | "draft";
  order?: number;
  isRemote?: boolean;
  isBuiltIn?: boolean;
};

const VALID_COURSE_CATEGORIES: CourseCategoryId[] = [
  "ai-video-motion",
  "web-ecommerce",
  "marketing-tracking",
  "career-leadership",
];

function safeCategory(value: unknown): CourseCategoryId {
  if (typeof value === "string" && VALID_COURSE_CATEGORIES.includes(value as CourseCategoryId)) {
    return value as CourseCategoryId;
  }
  return "ai-video-motion";
}

function safeBilingual(value: unknown, fallbackAr = "", fallbackEn = ""): { ar: string; en: string } {
  if (value && typeof value === "object") {
    const obj = value as { ar?: unknown; en?: unknown };
    const ar = typeof obj.ar === "string" ? obj.ar : fallbackAr;
    const en = typeof obj.en === "string" ? obj.en : fallbackEn || ar;
    return { ar, en };
  }
  return { ar: fallbackAr, en: fallbackEn || fallbackAr };
}

export function isDirectVideoUrl(rawUrl?: string): boolean {
  const input = (rawUrl || "").trim().toLowerCase();
  if (!input) return false;
  const clean = input.split("?")[0].split("#")[0];
  return (
    clean.endsWith(".mp4") ||
    clean.endsWith(".webm") ||
    clean.endsWith(".m3u8") ||
    clean.endsWith(".mov")
  );
}

export function normalizeCourseVideoUrl(rawUrl?: string): string {
  const input = (rawUrl || "").trim();
  if (!input) return "";

  // Standard YouTube watch URL -> embed
  try {
    const parsed = new URL(input);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      if (id) return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/embed/")) {
        return input;
      }
      if (parsed.pathname === "/watch") {
        const id = parsed.searchParams.get("v");
        if (id) return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/")[2];
        if (id) return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;
      }
      if (parsed.pathname.startsWith("/live/")) {
        const id = parsed.pathname.split("/")[2];
        if (id) return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;
      }
    }

    if (host === "vimeo.com") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    // Allow relative or non-standard URLs to pass through unchanged
  }

  return input;
}

function hydrateCourseRecord(
  raw: Partial<AdminCourseRecord> & { id: string },
  base?: CourseDetail
): CourseDetail {
  const slug = (typeof raw.slug === "string" && raw.slug.trim()) || base?.slug || raw.id;
  const title = safeBilingual(raw.title, base?.title.ar || slug, base?.title.en || slug);
  const shortTitle = safeBilingual(raw.shortTitle, base?.shortTitle.ar || title.ar, base?.shortTitle.en || title.en);
  const summary = safeBilingual(raw.summary, base?.summary.ar || "", base?.summary.en || "");

  const rawLessons = Array.isArray(raw.lessons) ? (raw.lessons as CourseLesson[]) : base?.lessons || [];
  const lessons: CourseLesson[] = rawLessons.map((lesson, idx) => ({
    id: lesson?.id || `${slug}-ep-${idx + 1}`,
    slug: lesson?.slug || `lesson-${idx + 1}`,
    access:
      lesson?.access === "web_free" || lesson?.access === "app_free" || lesson?.access === "vip_exclusive"
        ? lesson.access
        : idx === 0
          ? "web_free"
          : "app_free",
    durationMinutes:
      typeof lesson?.durationMinutes === "number" && Number.isFinite(lesson.durationMinutes)
        ? Math.max(1, lesson.durationMinutes)
        : 15,
    title: safeBilingual(lesson?.title, `درس ${idx + 1}`, `Lesson ${idx + 1}`),
    summary: safeBilingual(lesson?.summary, "", ""),
    outcome: safeBilingual(lesson?.outcome, "", ""),
    videoUrl: typeof lesson?.videoUrl === "string" ? lesson.videoUrl.trim() : "",
    episodeLabel: safeBilingual(
      lesson?.episodeLabel,
      idx === 0 ? "الدرس الافتتاحي" : "درس عملي",
      idx === 0 ? "Opening Lesson" : "Hands-On Lesson"
    ),
    chapters: Array.isArray(lesson?.chapters) ? lesson.chapters : [],
    setupChecklist: Array.isArray(lesson?.setupChecklist) ? lesson.setupChecklist : [],
    tools: Array.isArray(lesson?.tools) ? lesson.tools : [],
    prompts: Array.isArray(lesson?.prompts) ? lesson.prompts : [],
  }));

  return {
    slug,
    categoryId: safeCategory(raw.categoryId ?? base?.categoryId),
    iconSrc:
      typeof raw.iconSrc === "string" && raw.iconSrc.trim()
        ? raw.iconSrc.trim()
        : base?.iconSrc || "/brand/hero-icons/ai.png",
    relatedServiceSlug:
      typeof raw.relatedServiceSlug === "string" && raw.relatedServiceSlug.trim()
        ? raw.relatedServiceSlug.trim()
        : base?.relatedServiceSlug || "digital-marketing",
    relatedServiceLabel: safeBilingual(
      raw.relatedServiceLabel,
      base?.relatedServiceLabel.ar || "خدمات أحمد الجارحي",
      base?.relatedServiceLabel.en || "Ahmed Elgarhy Services"
    ),
    title,
    shortTitle,
    seoTitle: safeBilingual(raw.seoTitle, base?.seoTitle.ar || title.ar, base?.seoTitle.en || title.en),
    summary,
    metaDescription: safeBilingual(
      raw.metaDescription,
      base?.metaDescription.ar || summary.ar,
      base?.metaDescription.en || summary.en
    ),
    keywords: Array.isArray(raw.keywords) ? raw.keywords.filter((k) => typeof k === "string") : base?.keywords || [],
    level: safeBilingual(raw.level, base?.level.ar || "مبتدئ إلى متقدم", base?.level.en || "Beginner to Pro"),
    totalDurationIso:
      typeof raw.totalDurationIso === "string" && raw.totalDurationIso.trim()
        ? raw.totalDurationIso.trim()
        : base?.totalDurationIso || "PT1H",
    totalDurationLabel: safeBilingual(
      raw.totalDurationLabel,
      base?.totalDurationLabel.ar || "ساعة واحدة",
      base?.totalDurationLabel.en || "1h"
    ),
    accessBadge: safeBilingual(
      raw.accessBadge,
      base?.accessBadge.ar || "متاح الآن داخل التطبيق",
      base?.accessBadge.en || "Live in App"
    ),
    toolsHighlight: Array.isArray(raw.toolsHighlight)
      ? raw.toolsHighlight.filter((t) => typeof t === "string")
      : base?.toolsHighlight || [],
    aeoDirectAnswer: safeBilingual(
      raw.aeoDirectAnswer,
      base?.aeoDirectAnswer.ar || summary.ar,
      base?.aeoDirectAnswer.en || summary.en
    ),
    geoFacts: Array.isArray(raw.geoFacts) ? raw.geoFacts : base?.geoFacts || [],
    teaches: Array.isArray(raw.teaches) ? raw.teaches : base?.teaches || [],
    faqs: Array.isArray(raw.faqs) ? raw.faqs : base?.faqs || [],
    lessons,
  };
}

export function mergeCoursesWithRemote(
  remoteDocs: Array<Partial<AdminCourseRecord> & { id: string }>
): CourseDetail[] {
  const builtInMap = new Map<string, CourseDetail>(COURSES_CATALOG.map((c) => [c.slug, c]));
  const overrides = new Map<string, CourseDetail>();
  const customAdditions: Array<{ order: number; course: CourseDetail }> = [];

  for (const docItem of remoteDocs) {
    if (docItem.status && docItem.status !== "published") continue;
    const slug = (typeof docItem.slug === "string" && docItem.slug.trim()) || docItem.id;
    const base = builtInMap.get(slug);
    const hydrated = hydrateCourseRecord(docItem, base);
    if (base) {
      overrides.set(slug, hydrated);
    } else {
      customAdditions.push({
        order: typeof docItem.order === "number" ? docItem.order : 0,
        course: hydrated,
      });
    }
  }

  customAdditions.sort((a, b) => a.order - b.order);
  const mergedBuiltIn = COURSES_CATALOG.map((course) => overrides.get(course.slug) || course);

  return [...customAdditions.map((item) => item.course), ...mergedBuiltIn];
}

export function subscribePublishedCourses(
  callback: (courses: CourseDetail[]) => void
): Unsubscribe {
  if (!hasFirebaseConfig()) {
    callback(COURSES_CATALOG);
    return () => undefined;
  }

  try {
    const { db } = getFirebaseServices();
    const q = query(collection(db, "courses"), where("status", "==", "published"));
    return onSnapshot(
      q,
      (snap) => {
        const remote = mapDocs<Partial<AdminCourseRecord> & { id: string }>(snap as never);
        callback(mergeCoursesWithRemote(remote));
      },
      () => {
        callback(COURSES_CATALOG);
      }
    );
  } catch {
    callback(COURSES_CATALOG);
    return () => undefined;
  }
}

export async function getPublishedCourses(): Promise<CourseDetail[]> {
  if (!hasFirebaseConfig()) return COURSES_CATALOG;
  try {
    const { db } = getFirebaseServices();
    const q = query(collection(db, "courses"), where("status", "==", "published"));
    const snap = await getDocs(q);
    const remote = mapDocs<Partial<AdminCourseRecord> & { id: string }>(snap as never);
    return mergeCoursesWithRemote(remote);
  } catch {
    return COURSES_CATALOG;
  }
}

export async function getAdminCourses(): Promise<AdminCourseRecord[]> {
  const builtInDefaults: AdminCourseRecord[] = COURSES_CATALOG.map((course, idx) => ({
    ...course,
    id: course.slug,
    status: "published" as const,
    order: idx + 1,
    isBuiltIn: true,
    isRemote: false,
  }));

  if (!hasFirebaseConfig()) return builtInDefaults;

  try {
    const { db } = getFirebaseServices();
    const snap = await getDocs(query(collection(db, "courses"), limit(200)));
    const remoteDocs = mapDocs<Partial<AdminCourseRecord> & { id: string }>(snap as never);
    const remoteMap = new Map<string, Partial<AdminCourseRecord> & { id: string }>();
    for (const r of remoteDocs) {
      const slug = (typeof r.slug === "string" && r.slug.trim()) || r.id;
      remoteMap.set(slug, r);
    }

    const builtInSlugs = new Set(COURSES_CATALOG.map((c) => c.slug));
    const mergedBuiltIn: AdminCourseRecord[] = builtInDefaults.map((item) => {
      const remote = remoteMap.get(item.slug);
      if (!remote) return item;
      const hydrated = hydrateCourseRecord(remote, item);
      return {
        ...hydrated,
        id: remote.id || item.slug,
        status: remote.status === "draft" ? "draft" : "published",
        order: typeof remote.order === "number" ? remote.order : item.order,
        isBuiltIn: true,
        isRemote: true,
      };
    });

    const customOnly: AdminCourseRecord[] = [];
    for (const remote of remoteDocs) {
      const slug = (typeof remote.slug === "string" && remote.slug.trim()) || remote.id;
      if (builtInSlugs.has(slug)) continue;
      const hydrated = hydrateCourseRecord(remote);
      customOnly.push({
        ...hydrated,
        id: remote.id || slug,
        status: remote.status === "draft" ? "draft" : "published",
        order: typeof remote.order === "number" ? remote.order : 0,
        isBuiltIn: false,
        isRemote: true,
      });
    }

    customOnly.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    return [...customOnly, ...mergedBuiltIn];
  } catch {
    return builtInDefaults;
  }
}

export async function saveAdminCourse(
  course: AdminCourseRecord,
  actor: { uid: string; email: string }
): Promise<void> {
  const cleanSlug = course.slug.trim().toLowerCase();
  if (!cleanSlug || cleanSlug.length < 2) {
    throw new Error("Course slug must be at least 2 characters.");
  }

  const sanitizedLessons: CourseLesson[] = (course.lessons || []).slice(0, 60).map((lesson, idx) => ({
    id: lesson.id || `${cleanSlug}-ep-${idx + 1}`,
    slug: lesson.slug || `lesson-${idx + 1}`,
    access: lesson.access || (idx === 0 ? "web_free" : "app_free"),
    durationMinutes: Math.max(1, Number(lesson.durationMinutes) || 15),
    title: {
      ar: (lesson.title?.ar || `درس ${idx + 1}`).trim(),
      en: (lesson.title?.en || lesson.title?.ar || `Lesson ${idx + 1}`).trim(),
    },
    summary: {
      ar: (lesson.summary?.ar || "").trim(),
      en: (lesson.summary?.en || lesson.summary?.ar || "").trim(),
    },
    outcome: {
      ar: (lesson.outcome?.ar || "").trim(),
      en: (lesson.outcome?.en || lesson.outcome?.ar || "").trim(),
    },
    videoUrl: normalizeCourseVideoUrl(lesson.videoUrl),
    episodeLabel: {
      ar: (lesson.episodeLabel?.ar || (idx === 0 ? "الدرس الافتتاحي" : "درس عملي")).trim(),
      en: (lesson.episodeLabel?.en || (idx === 0 ? "Opening Lesson" : "Hands-On Lesson")).trim(),
    },
    chapters: Array.isArray(lesson.chapters) ? lesson.chapters : [],
    setupChecklist: Array.isArray(lesson.setupChecklist) ? lesson.setupChecklist : [],
    tools: Array.isArray(lesson.tools) ? lesson.tools : [],
    prompts: Array.isArray(lesson.prompts)
      ? lesson.prompts.filter((p) => (p.promptText || "").trim().length > 0)
      : [],
  }));

  const realUploadedMinutes = sanitizedLessons
    .filter(hasRealVideo)
    .reduce((sum, l) => sum + l.durationMinutes, 0);
  const realTotalDurationIso = formatDurationIso(realUploadedMinutes);
  const realTotalDurationLabel = {
    ar: realUploadedMinutes > 0 ? formatRealDuration(realUploadedMinutes, true) : "قريباً",
    en: realUploadedMinutes > 0 ? formatRealDuration(realUploadedMinutes, false) : "Coming Soon",
  };

  const payload = {
    id: cleanSlug,
    slug: cleanSlug,
    categoryId: safeCategory(course.categoryId),
    status: course.status === "draft" ? "draft" : "published",
    order: typeof course.order === "number" && Number.isFinite(course.order) ? Math.max(0, Math.min(10000, course.order)) : 0,
    iconSrc: (course.iconSrc || "/brand/hero-icons/ai.png").trim(),
    relatedServiceSlug: (course.relatedServiceSlug || "digital-marketing").trim(),
    relatedServiceLabel: {
      ar: (course.relatedServiceLabel?.ar || "خدمات أحمد الجارحي").trim(),
      en: (course.relatedServiceLabel?.en || "Ahmed Elgarhy Services").trim(),
    },
    title: {
      ar: course.title.ar.trim(),
      en: (course.title.en || course.title.ar).trim(),
    },
    shortTitle: {
      ar: (course.shortTitle.ar || course.title.ar).trim(),
      en: (course.shortTitle.en || course.shortTitle.ar || course.title.en || course.title.ar).trim(),
    },
    seoTitle: {
      ar: (course.seoTitle?.ar || `${course.title.ar} | أحمد الجارحي`).trim(),
      en: (course.seoTitle?.en || `${course.title.en || course.title.ar} | Ahmed Elgarhy`).trim(),
    },
    summary: {
      ar: course.summary.ar.trim(),
      en: (course.summary.en || course.summary.ar).trim(),
    },
    metaDescription: {
      ar: (course.metaDescription?.ar || course.summary.ar).trim(),
      en: (course.metaDescription?.en || course.summary.en || course.summary.ar).trim(),
    },
    keywords: (course.keywords || []).slice(0, 30),
    level: {
      ar: (course.level?.ar || "مبتدئ إلى متقدم").trim(),
      en: (course.level?.en || "Beginner to Pro").trim(),
    },
    totalDurationIso: realTotalDurationIso,
    totalDurationLabel: realTotalDurationLabel,
    accessBadge: {
      ar: (course.accessBadge?.ar || "الحلقة الأولى مفتوحة · الباقي داخل التطبيق").trim(),
      en: (course.accessBadge?.en || "Episode 1 Open · Full Track in App").trim(),
    },
    toolsHighlight: (course.toolsHighlight || []).slice(0, 20),
    aeoDirectAnswer: {
      ar: (course.aeoDirectAnswer?.ar || course.summary.ar).trim(),
      en: (course.aeoDirectAnswer?.en || course.summary.en || course.summary.ar).trim(),
    },
    geoFacts: (course.geoFacts || []).slice(0, 12),
    teaches: (course.teaches || []).slice(0, 20),
    faqs: (course.faqs || []).slice(0, 20),
    lessons: sanitizedLessons,
    updatedAt: serverTimestamp(),
  };

  const { db } = getFirebaseServices();
  await setDoc(doc(db, "courses", cleanSlug), payload, { merge: true });

  await logAdminActivity({
    actorUid: actor.uid,
    actorEmail: actor.email,
    action: "update",
    collectionName: "courses",
    targetId: cleanSlug,
    summary: `Published/updated course "${course.shortTitle.ar || course.title.ar}" (${payload.status})`,
  });
}

export async function deleteAdminCourse(
  slug: string,
  actor: { uid: string; email: string }
): Promise<void> {
  const { db } = getFirebaseServices();
  await deleteDoc(doc(db, "courses", slug));
  await logAdminActivity({
    actorUid: actor.uid,
    actorEmail: actor.email,
    action: "delete",
    collectionName: "courses",
    targetId: slug,
    summary: `Deleted cloud course document "${slug}"`,
  });
}
