import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from "@firebase/rules-unit-testing";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";

const PROJECT_ID = "ahmedelgarhy-dc160";
const rules = fs.readFileSync(path.resolve("firestore.rules"), "utf8");

const testEnv = await initializeTestEnvironment({
  projectId: PROJECT_ID,
  firestore: {
    rules,
    host: "127.0.0.1",
    port: 8080,
  },
});

try {
  // Seed baseline test fixtures bypassing security rules
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, "projects", "pub-1"), {
      slug: "pub-1",
      title: { ar: "مشروع", en: "Published Project" },
      category: "web-development",
      coverImage: "",
      galleryImages: [],
      summary: { ar: "ملخص", en: "Summary" },
      challenge: { ar: "تحدي", en: "Challenge" },
      solution: { ar: "حل", en: "Solution" },
      role: { ar: "مطور", en: "Engineer" },
      technologies: ["Next.js"],
      results: { ar: ["نتيجة"], en: ["Result"] },
      languageScope: "both",
      featured: true,
      order: 1,
      status: "published",
    });

    await setDoc(doc(db, "projects", "draft-1"), {
      slug: "draft-1",
      title: { ar: "مسودة", en: "Draft Project" },
      category: "web-development",
      coverImage: "",
      galleryImages: [],
      summary: { ar: "ملخص", en: "Summary" },
      challenge: { ar: "تحدي", en: "Challenge" },
      solution: { ar: "حل", en: "Solution" },
      role: { ar: "مطور", en: "Engineer" },
      technologies: ["Next.js"],
      results: { ar: ["نتيجة"], en: ["Result"] },
      languageScope: "both",
      featured: false,
      order: 2,
      status: "draft",
    });

    await setDoc(doc(db, "users", "u1"), {
      uid: "u1",
      email: "u1@example.com",
      displayName: "Client One",
      role: "client",
      preferredLocale: "ar",
      emailVerified: true,
    });

    await setDoc(doc(db, "users", "u2"), {
      uid: "u2",
      email: "u2@example.com",
      displayName: "Client Two",
      role: "client",
      preferredLocale: "en",
      emailVerified: true,
    });

    await setDoc(doc(db, "clients", "c1"), {
      name: "Private CRM Record",
      email: "crm@example.com",
      source: "direct",
      interestType: "consultation",
      status: "lead",
      internalNotes: "Secret note",
    });

    await setDoc(doc(db, "inquiries", "i1"), {
      type: "message",
      name: "Visitor",
      email: "visitor@example.com",
      subject: "Hello",
      message: "Private inquiry",
      locale: "ar",
      consentAccepted: true,
      honeypot: "",
      status: "new",
      priority: "normal",
      createdAt: serverTimestamp(),
    });

    await setDoc(doc(db, "opportunities", "o2"), {
      clientId: "u2",
      clientName: "Client Two",
      clientEmail: "u2@example.com",
      type: "marketing_project",
      title: "U2 Project",
      description: "Confidential request",
      status: "new",
      priority: "normal",
      attachmentUrls: [],
    });

    await setDoc(doc(db, "messages", "m2"), {
      conversationId: "conv-2",
      clientId: "u2",
      senderId: "u2",
      senderRole: "client",
      senderName: "Client Two",
      body: "Confidential message",
      read: false,
      createdAt: serverTimestamp(),
    });
  });

  const anonDb = testEnv.unauthenticatedContext().firestore();
  const u1Db = testEnv
    .authenticatedContext("u1", { email: "u1@example.com", email_verified: true })
    .firestore();
  const adminDb = testEnv
    .authenticatedContext("admin-uid", {
      email: "ahmed.elgarhy10@gmail.com",
      email_verified: true,
    })
    .firestore();

  // 1. Published vs Draft project reads (unauthenticated)
  await assertSucceeds(getDoc(doc(anonDb, "projects", "pub-1")));
  await assertSucceeds(
    getDocs(query(collection(anonDb, "projects"), where("status", "==", "published")))
  );
  await assertFails(getDoc(doc(anonDb, "projects", "draft-1")));

  // 2. Unauthenticated read of users, clients, inquiries, opportunities denied
  await assertFails(getDoc(doc(anonDb, "users", "u1")));
  await assertFails(getDoc(doc(anonDb, "clients", "c1")));
  await assertFails(getDoc(doc(anonDb, "inquiries", "i1")));
  await assertFails(getDoc(doc(anonDb, "opportunities", "o2")));

  // 3. Client u1 isolation against u2 data
  await assertSucceeds(getDoc(doc(u1Db, "users", "u1")));
  await assertFails(getDoc(doc(u1Db, "users", "u2")));
  await assertFails(getDoc(doc(u1Db, "opportunities", "o2")));
  await assertFails(getDoc(doc(u1Db, "messages", "m2")));

  // 4. Client privilege escalation prevention
  await assertFails(
    setDoc(doc(u1Db, "users", "u1-esc"), {
      uid: "u1-esc",
      email: "u1@example.com",
      displayName: "Escalator",
      role: "admin",
      preferredLocale: "ar",
      emailVerified: true,
    })
  );
  await assertSucceeds(
    setDoc(doc(testEnv.authenticatedContext("u3", { email: "u3@example.com", email_verified: true }).firestore(), "users", "u3"), {
      uid: "u3",
      email: "u3@example.com",
      displayName: "Client Three",
      role: "client",
      preferredLocale: "ar",
      emailVerified: true,
    })
  );

  // 5. Verified Admin access & immutable activity_logs
  await assertSucceeds(getDoc(doc(adminDb, "clients", "c1")));
  await assertSucceeds(
    setDoc(doc(adminDb, "clients", "c2"), {
      name: "Partner",
      email: "partner@example.com",
      source: "direct",
      interestType: "collaboration",
      status: "prospect",
      internalNotes: "Valid admin write",
    })
  );
  const logRef = await assertSucceeds(
    addDoc(collection(adminDb, "activity_logs"), {
      actorUid: "admin-uid",
      actorEmail: "ahmed.elgarhy10@gmail.com",
      action: "create",
      collectionName: "clients",
      targetId: "c2",
      summary: "Created partner CRM record",
      createdAt: serverTimestamp(),
    })
  );
  await assertFails(deleteDoc(doc(adminDb, "activity_logs", logRef.id)));

  // 6. Spam-hardened public inquiries creation
  await assertSucceeds(
    addDoc(collection(anonDb, "inquiries"), {
      type: "message",
      name: "Legit Visitor",
      email: "visitor@example.com",
      subject: "Project Inquiry",
      message: "Interested in collaboration.",
      locale: "ar",
      consentAccepted: true,
      honeypot: "",
      status: "new",
      priority: "normal",
      userId: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );
  await assertFails(
    addDoc(collection(anonDb, "inquiries"), {
      type: "message",
      name: "Bot",
      email: "bot@example.com",
      subject: "Spam",
      message: "Spam payload",
      locale: "ar",
      consentAccepted: true,
      honeypot: "http://spam.example",
      status: "new",
      priority: "normal",
      createdAt: serverTimestamp(),
    })
  );
  await assertFails(
    addDoc(collection(anonDb, "inquiries"), {
      type: "message",
      name: "No Consent",
      email: "noconsent@example.com",
      subject: "Test",
      message: "Missing consent",
      locale: "ar",
      consentAccepted: false,
      honeypot: "",
      status: "new",
      priority: "normal",
      createdAt: serverTimestamp(),
    })
  );

  console.log("ALL FIRESTORE SECURITY RULES TESTS PASSED.");
  assert.ok(true);
} finally {
  await testEnv.cleanup();
}
