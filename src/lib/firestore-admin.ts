/**
 * Firestore Admin SDK — server-side only.
 * Import trong API routes và NextAuth config.
 * KHÔNG BAO GIỜ import từ client components.
 */
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';

let _db: ReturnType<typeof getFirestore> | null = null;

function getDb() {
  if (_db) return _db;

  if (getApps().length === 0) {
    const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n');
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
        clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
        privateKey,
      }),
    });
  }
  _db = getFirestore();
  return _db;
}

export const db = getDb();
export { Timestamp };
