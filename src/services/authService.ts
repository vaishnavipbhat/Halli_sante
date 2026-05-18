import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { UserProfile, UserRole } from '../types';

const AUTH_DOMAIN = '@hallisanthe.app';

const sanitizeMobile = (mobile: string) => {
  // Remove all non-numeric characters for a clean email prefix
  return mobile.replace(/\D/g, '');
};

export const login = async (mobile: string, password: string) => {
  const cleanMobile = sanitizeMobile(mobile);
  const email = `${cleanMobile}${AUTH_DOMAIN}`;
  console.log(`Attempting login with: ${email}`);
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error: any) {
    console.error("Firebase Login Error Details:", {
      code: error.code,
      message: error.message,
      stack: error.stack
    });
    throw error;
  }
};

export const signup = async (mobile: string, password: string, name: string, role: UserRole) => {
  const cleanMobile = sanitizeMobile(mobile);
  const email = `${cleanMobile}${AUTH_DOMAIN}`;
  console.log(`Attempting signup with: ${email}`);
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const profile: UserProfile = {
      uid: user.uid,
      mobile: cleanMobile,
      name,
      role,
      createdAt: new Date(),
    };

    await setDoc(doc(db, 'users', user.uid), {
      ...profile,
      createdAt: serverTimestamp(),
    });

    return userCredential;
  } catch (error: any) {
    console.error("Firebase Signup Error Details:", {
      code: error.code,
      message: error.message,
      stack: error.stack
    });
    throw error;
  }
};

export const logout = () => signOut(auth);

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data() as UserProfile;
  }
  return null;
};
