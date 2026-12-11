import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { HttpsError, onCall } from "firebase-functions/v2/https";

initializeApp();

const OWNER_ADMIN_EMAIL = "ahmed.elgarhy10@gmail.com";

/**
 * Syncs custom claims (`admin: true`, `role: 'admin'`) exclusively for the verified owner account.
 * Can only be invoked by the verified owner themselves.
 */
export const syncOwnerClaims = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Authentication required.");
  }

  const email = (request.auth.token.email || "").toLowerCase();
  const verified = request.auth.token.email_verified === true;

  if (email !== OWNER_ADMIN_EMAIL || !verified) {
    throw new HttpsError("permission-denied", "Only the verified platform owner can claim admin privileges.");
  }

  await getAuth().setCustomUserClaims(request.auth.uid, {
    admin: true,
    role: "admin",
  });

  await getFirestore().collection("users").doc(request.auth.uid).set(
    {
      role: "admin",
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  return { status: "ok", role: "admin" };
});

/**
 * Automatically creates an admin notification whenever a new public inquiry arrives.
 */
export const onInquiryCreated = onDocumentCreated("inquiries/{inquiryId}", async (event) => {
  const data = event.data?.data();
  if (!data) return;

  await getFirestore().collection("notifications").add({
    recipientId: "admin",
    recipientRole: "admin",
    type: "new_inquiry",
    title: {
      ar: `طلب تواصل جديد: ${String(data.type || "general")}`,
      en: `New inquiry received: ${String(data.type || "general")}`,
    },
    body: {
      ar: `من ${String(data.name || "زائر")} — ${String(data.subject || "")}`,
      en: `From ${String(data.name || "Visitor")} — ${String(data.subject || "")}`,
    },
    link: "/admin/messages",
    read: false,
    relatedId: event.params.inquiryId,
    createdAt: FieldValue.serverTimestamp(),
  });
});

/**
 * Automatically creates an admin notification when a client creates a new opportunity request.
 */
export const onOpportunityCreated = onDocumentCreated("opportunities/{opportunityId}", async (event) => {
  const data = event.data?.data();
  if (!data) return;

  await getFirestore().collection("notifications").add({
    recipientId: "admin",
    recipientRole: "admin",
    type: "new_opportunity",
    title: {
      ar: `طلب بوابة عملاء جديد: ${String(data.type || "other")}`,
      en: `New Client Portal request: ${String(data.type || "other")}`,
    },
    body: {
      ar: `${String(data.clientName || "عميل")} — ${String(data.title || "")}`,
      en: `${String(data.clientName || "Client")} — ${String(data.title || "")}`,
    },
    link: "/admin/messages",
    read: false,
    relatedId: event.params.opportunityId,
    createdAt: FieldValue.serverTimestamp(),
  });
});
