import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, collection, getDocs, setDoc, deleteDoc } from 'firebase/firestore';
import {
  auth,
  db,
  signInWithGoogle,
  signInWithGsiToken,
  logOut,
  handleFirestoreError,
  OperationType,
  testFirestoreConnection
} from '../lib/firebase';
import { Claimant, FraClaim, UserProfile, UserActivity, UserDocument } from '../types';

export const ADMIN_EMAILS = ['mohdakhter9858@gmail.com'];

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  loading: boolean;
  signIn: () => Promise<void>;
  signInWithGsi: (idToken: string) => Promise<void>;
  signOut: () => Promise<void>;
  fetchClaimants: () => Promise<Claimant[]>;
  saveClaimant: (claimant: Claimant) => Promise<void>;
  deleteClaimant: (claimantId: string) => Promise<void>;
  fetchClaimsForClaimant: (claimantId: string) => Promise<FraClaim[]>;
  saveClaimForClaimant: (claimantId: string, claim: FraClaim) => Promise<void>;
  deleteClaimForClaimant: (claimantId: string, claimId: string) => Promise<void>;
  fetchUserActivities: () => Promise<UserActivity[]>;
  logActivity: (action: string, details?: string) => Promise<void>;
  fetchUserDocuments: () => Promise<UserDocument[]>;
  saveUserDocument: (docData: UserDocument) => Promise<void>;
  deleteUserDocument: (docId: string) => Promise<void>;
  fetchUserClaimsFromCloud: () => Promise<FraClaim[]>;
  updateUserProfile: (profileData: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const isAdmin = Boolean(
    user?.email && (ADMIN_EMAILS.includes(user.email.toLowerCase()) || profile?.role === 'admin')
  );

  useEffect(() => {
    testFirestoreConnection();
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const now = new Date().toISOString();
          const userRef = doc(db, 'users', currentUser.uid);
          const snap = await getDoc(userRef);
          
          let initialRole = currentUser.email && ADMIN_EMAILS.includes(currentUser.email.toLowerCase()) ? 'admin' : 'claimant';
          
          if (snap.exists()) {
            const data = snap.data() as UserProfile;
            const updatedProfile: UserProfile = {
              userId: currentUser.uid,
              email: currentUser.email || data.email || '',
              displayName: currentUser.displayName || data.displayName || 'FRA Citizen',
              photoURL: currentUser.photoURL || data.photoURL || '',
              role: data.role || initialRole,
              status: data.status || 'ACTIVE',
              createdAt: data.createdAt || now,
              lastLogin: now,
            };
            await setDoc(userRef, updatedProfile, { merge: true });
            setProfile(updatedProfile);
          } else {
            const newProfile: UserProfile = {
              userId: currentUser.uid,
              email: currentUser.email || '',
              displayName: currentUser.displayName || 'FRA Citizen',
              photoURL: currentUser.photoURL || '',
              role: initialRole,
              status: 'ACTIVE',
              createdAt: now,
              lastLogin: now,
            };
            await setDoc(userRef, newProfile);
            setProfile(newProfile);
            
            // Log first login
            await logUserActivity(currentUser.uid, 'Account Created & Logged In', `User signed in with ${currentUser.email}`);
          }
        } catch (e) {
          console.error("Failed to sync user doc", e);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, []);

  const logUserActivity = async (uid: string, action: string, details?: string) => {
    try {
      const activityId = `act-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
      const activity: UserActivity = {
        activityId,
        userId: uid,
        action,
        details: details || '',
        timestamp: new Date().toISOString()
      };
      await setDoc(doc(db, `users/${uid}/activities`, activityId), activity);
    } catch (e) {
      console.warn("Could not log activity:", e);
    }
  };

  const handleSignInWithGsi = async (idToken: string) => {
    try {
      const loggedUser = await signInWithGsiToken(idToken);
      if (loggedUser) {
        await logUserActivity(loggedUser.uid, 'User Login (Google GIS)', `Successful login from ${loggedUser.email}`);
      }
    } catch (err) {
      console.error('Sign In Failed:', err);
      throw err;
    }
  };

  const handleSignIn = async () => {
    try {
      const loggedUser = await signInWithGoogle();
      if (loggedUser) {
        await logUserActivity(loggedUser.uid, 'User Login (Google Popup)', `Successful login from ${loggedUser.email}`);
      }
    } catch (err) {
      console.error('Sign In Failed:', err);
      throw err;
    }
  };

  const handleSignOut = async () => {
    try {
      if (user) {
        await logUserActivity(user.uid, 'User Logout', `Signed out from session`);
      }
      await logOut();
    } catch (err) {
      console.error('Sign Out Failed:', err);
    }
  };

  const fetchClaimants = async (): Promise<Claimant[]> => {
    if (!user) return [];
    try {
      const claimantsRef = collection(db, `users/${user.uid}/claimants`);
      const snapshot = await getDocs(claimantsRef);
      return snapshot.docs.map(doc => doc.data() as Claimant);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `users/${user.uid}/claimants`);
      return [];
    }
  };

  const saveClaimant = async (claimant: Claimant) => {
    if (!user) return;
    try {
      claimant.userId = user.uid; // strict enforcement
      await setDoc(doc(db, `users/${user.uid}/claimants`, claimant.claimantId), claimant);
      await logUserActivity(user.uid, 'Saved Claimant Record', `Claimant: ${claimant.name} (${claimant.village || 'N/A'})`);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/claimants/${claimant.claimantId}`);
    }
  };

  const deleteClaimant = async (claimantId: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/claimants`, claimantId));
      await logUserActivity(user.uid, 'Deleted Claimant Record', `Claimant ID: ${claimantId}`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/claimants/${claimantId}`);
    }
  };

  const fetchClaimsForClaimant = async (claimantId: string): Promise<FraClaim[]> => {
    if (!user) return [];
    try {
      const claimsRef = collection(db, `users/${user.uid}/claimants/${claimantId}/claims`);
      const snapshot = await getDocs(claimsRef);
      return snapshot.docs.map(doc => doc.data() as FraClaim);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `users/${user.uid}/claimants/${claimantId}/claims`);
      return [];
    }
  };

  const saveClaimForClaimant = async (claimantId: string, claim: FraClaim) => {
    if (!user) return;
    try {
      claim.userId = user.uid;
      claim.claimantId = claimantId;
      await setDoc(doc(db, `users/${user.uid}/claimants/${claimantId}/claims`, claim.claimId), claim);
      await logUserActivity(user.uid, 'Updated Claim Form', `Form: ${claim.formType} | Status: ${claim.status || 'DRAFT'}`);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/claimants/${claimantId}/claims/${claim.claimId}`);
    }
  };

  const deleteClaimForClaimant = async (claimantId: string, claimId: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/claimants/${claimantId}/claims`, claimId));
      await logUserActivity(user.uid, 'Deleted Claim Form', `Claim: ${claimId}`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/claimants/${claimantId}/claims/${claimId}`);
    }
  };

  const fetchUserActivities = async (): Promise<UserActivity[]> => {
    if (!user) return [];
    try {
      const actRef = collection(db, `users/${user.uid}/activities`);
      const snapshot = await getDocs(actRef);
      const acts = snapshot.docs.map(doc => doc.data() as UserActivity);
      return acts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `users/${user.uid}/activities`);
      return [];
    }
  };

  const logActivity = async (action: string, details?: string) => {
    if (!user) return;
    await logUserActivity(user.uid, action, details);
  };

  const fetchUserDocuments = async (): Promise<UserDocument[]> => {
    if (!user) return [];
    try {
      const docRef = collection(db, `users/${user.uid}/documents`);
      const snapshot = await getDocs(docRef);
      const docs = snapshot.docs.map(doc => doc.data() as UserDocument);
      return docs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `users/${user.uid}/documents`);
      return [];
    }
  };

  const saveUserDocument = async (docData: UserDocument) => {
    if (!user) return;
    try {
      docData.userId = user.uid;
      await setDoc(doc(db, `users/${user.uid}/documents`, docData.docId), docData);
      await logUserActivity(user.uid, 'Generated Official Document', `${docData.title} (${docData.docType})`);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/documents/${docData.docId}`);
    }
  };

  const deleteUserDocument = async (docId: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/documents`, docId));
      await logUserActivity(user.uid, 'Deleted Document', `Document ID: ${docId}`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/documents/${docId}`);
    }
  };

  const fetchUserClaimsFromCloud = async (): Promise<FraClaim[]> => {
    if (!user) return [];
    try {
      const claimants = await fetchClaimants();
      const allClaims: FraClaim[] = [];
      for (const c of claimants) {
        const claims = await fetchClaimsForClaimant(c.claimantId);
        allClaims.push(...claims);
      }
      return allClaims;
    } catch (e) {
      console.error(e);
      return [];
    }
  };

  const updateUserProfile = async (profileData: Partial<UserProfile>) => {
    if (!user) return;
    try {
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, profileData, { merge: true });
      if (profile) {
        setProfile({ ...profile, ...profileData });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAdmin,
        loading,
        signIn: handleSignIn,
        signInWithGsi: handleSignInWithGsi,
        signOut: handleSignOut,
        fetchClaimants,
        saveClaimant,
        deleteClaimant,
        fetchClaimsForClaimant,
        saveClaimForClaimant,
        deleteClaimForClaimant,
        fetchUserActivities,
        logActivity,
        fetchUserDocuments,
        saveUserDocument,
        deleteUserDocument,
        fetchUserClaimsFromCloud,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

