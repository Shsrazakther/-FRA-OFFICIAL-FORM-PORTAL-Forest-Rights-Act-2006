const fs = require('fs');
let code = fs.readFileSync('src/lib/firebase.ts', 'utf8');

if (!code.includes('signInWithCredential')) {
    code = code.replace(/import \{[\s\n]*getAuth,[\s\n]*GoogleAuthProvider,/, "import {\n  getAuth,\n  GoogleAuthProvider,\n  signInWithCredential,");
}

code += `
// Sign-in with Google Identity Services (GSI) Token
export async function signInWithGsiToken(idToken: string): Promise<User | null> {
  try {
    const credential = GoogleAuthProvider.credential(idToken);
    const result = await signInWithCredential(auth, credential);
    if (result.user) {
      // Save or update user profile in Firestore
      const userRef = doc(db, 'users', result.user.uid);
      await setDoc(
        userRef,
        {
          userId: result.user.uid,
          email: result.user.email || '',
          displayName: result.user.displayName || 'FRA Citizen',
          photoURL: result.user.photoURL || '',
          role: 'claimant',
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    }
    return result.user;
  } catch (error) {
    console.error('GSI Sign-In Error:', error);
    throw error;
  }
}
`;

fs.writeFileSync('src/lib/firebase.ts', code);
