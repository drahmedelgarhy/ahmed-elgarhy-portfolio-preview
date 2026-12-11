/**
 * Server-side script to assign Custom Claims (admin: true, role: 'admin')
 * to the verified platform owner in Firebase Authentication.
 *
 * Usage (requires GOOGLE_APPLICATION_CREDENTIALS or service account JSON):
 *   node scripts/set-admin-claim.mjs ahmed.elgarhy10@gmail.com
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const emailArg = process.argv[2] || "ahmed.elgarhy10@gmail.com";

if (emailArg.toLowerCase() !== "ahmed.elgarhy10@gmail.com") {
  console.error("Refusing to grant owner claims to non-owner email:", emailArg);
  process.exit(1);
}

try {
  const admin = require("firebase-admin");
  if (!admin.apps.length) {
    admin.initializeApp({
      projectId: "ahmedelgarhy-dc160",
    });
  }

  const user = await admin.auth().getUserByEmail(emailArg);
  await admin.auth().setCustomUserClaims(user.uid, {
    admin: true,
    role: "admin",
  });
  console.log(`Assigned admin custom claims to ${user.email} (${user.uid}).`);
} catch (error) {
  console.error("Failed to assign custom claims. Ensure firebase-admin and GOOGLE_APPLICATION_CREDENTIALS are configured:", error.message);
  process.exit(1);
}
