
const firebaseConfig = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
};

export function getFirebaseConfig() {
  if (!firebaseConfig.projectId) {
    throw new Error('Missing NEXT_PUBLIC_FIREBASE_PROJECT_ID');
  }
  if (!firebaseConfig.appId) {
    throw new Error('Missing NEXT_PUBLIC_FIREBASE_APP_ID');
  }
  if (!firebaseConfig.apiKey) {
    throw new Error('Missing NEXT_PUBLIC_FIREBASE_API_KEY');
  }
  if (!firebaseConfig.authDomain) {
    throw new Error('Missing NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN');
  }
  return firebaseConfig;
}
