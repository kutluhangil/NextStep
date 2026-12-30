import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
    sendPasswordResetEmail,
    onAuthStateChanged,
    GoogleAuthProvider,
    signInWithPopup,
    EmailAuthProvider,
    deleteUser,
    reauthenticateWithCredential,
    reauthenticateWithPopup,
    sendEmailVerification,
    type User,
} from 'firebase/auth';
import { auth } from './firebase';

const signedInUser = () => {
    if (!auth.currentUser) throw new Error('Not signed in');
    return auth.currentUser;
};

// ── Register new user ────────────────────────────────────────────
export const registerUser = async (email: string, password: string, displayName: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName });
    return cred.user;
};

// ── Login ────────────────────────────────────────────────────────
export const loginUser = async (email: string, password: string) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
};

// ── Google Sign-In ───────────────────────────────────────────────
export const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    provider.addScope('email');
    provider.addScope('profile');
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await signInWithPopup(auth, provider);
    return cred.user;
};

// ── Logout ───────────────────────────────────────────────────────
export const logoutUser = () => signOut(auth);

// ── Password reset ───────────────────────────────────────────────
export const resetPassword = (email: string, lang: 'tr' | 'en') => {
    auth.languageCode = lang;
    return sendPasswordResetEmail(auth, email);
};

// ── Email confirmation ───────────────────────────────────────────
/** True when the address is confirmed; otherwise sends the confirmation link. */
export const confirmEmail = async (lang: 'tr' | 'en') => {
    const user = signedInUser();
    await user.reload();
    if (user.emailVerified) {
        // The saved token may still say the address is unconfirmed.
        await user.getIdToken(true);
        return true;
    }
    auth.languageCode = lang;
    await sendEmailVerification(user);
    return false;
};

// ── Account deletion ─────────────────────────────────────────────
export const hasPassword = () => auth.currentUser?.providerData.some(p => p.providerId === 'password') ?? false;

/** Firebase only deletes an account right after its owner signed in again. */
export const confirmIdentity = (password?: string) => {
    const user = signedInUser();
    return password === undefined
        ? reauthenticateWithPopup(user, new GoogleAuthProvider())
        : reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email ?? '', password));
};

export const deleteAccount = () => deleteUser(signedInUser());

// ── Auth state observer ──────────────────────────────────────────
export const onAuthChange = (callback: (user: User | null) => void) =>
    onAuthStateChanged(auth, callback);
