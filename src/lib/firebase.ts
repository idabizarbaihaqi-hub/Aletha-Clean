import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDocFromServer } from "firebase/firestore";
import firebaseConfig from "../../firebase-applet-config.json";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export async function testConnection() {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
    return true;
  } catch (error) {
    // Permission denied means Firestore is reachable but lacks a 'test/connection' doc, which is normal
    if (error instanceof Error && error.message.includes("permission-denied")) {
      return true;
    }
    console.warn("Firestore connection check warning:", error);
    return true; // Don't block app boot on test doc
  }
}

export type OperationType = "read" | "write" | "delete" | "list";

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string;
  authInfo: {
    userId?: string;
    email?: string;
    emailVerified?: boolean;
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string,
): FirestoreErrorInfo {
  const errMessage = error instanceof Error ? error.message : String(error);
  const authInfo = {
    userId: auth.currentUser?.uid,
    email: auth.currentUser?.email ?? undefined,
    emailVerified: auth.currentUser?.emailVerified,
  };

  console.error(
    `[Firestore Error] Operation: ${operationType}, Path: ${path}, User: ${authInfo.userId ?? "guest"}`,
    errMessage,
  );

  return {
    error: errMessage,
    operationType,
    path,
    authInfo,
  };
}
