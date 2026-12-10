import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../firebase';

export interface CloudTrial {
  id: string;
  userId: string;
  expId: 'exp1' | 'exp2' | 'exp3' | 'exp4' | 'exp5' | 'exp6' | 'exp7';
  correct: boolean;
  reactionMs: number;
  label: string;
  createdAtMs: number;
}

export interface CloudObservation {
  id: string;
  userId: string;
  moduleId: string;
  elementId: string;
  note: string;
  createdAtMs: number;
}

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  trials: CloudTrial[];
  observations: CloudObservation[];
  saveTrial: (trial: Omit<CloudTrial, 'id' | 'userId' | 'createdAtMs'>) => Promise<void>;
  deleteTrial: (trialId: string) => Promise<void>;
  clearAllTrials: () => Promise<void>;
  saveObservation: (obs: { moduleId: string; elementId: string; note: string }) => Promise<void>;
  deleteObservation: (obsId: string) => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [profileReady, setProfileReady] = useState(false);
  const [trials, setTrials] = useState<CloudTrial[]>([]);
  const [observations, setObservations] = useState<CloudObservation[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setProfileReady(false);
      if (nextUser) {
        try {
          const userRef = doc(db, 'users', nextUser.uid);
          const snap = await getDoc(userRef);
          if (!snap.exists()) {
            await setDoc(userRef, {
              uid: nextUser.uid,
              displayName: (nextUser.displayName || 'Investigador').slice(0, 100),
              role: 'student',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
          setProfileReady(true);
        } catch (err) {
          console.error('Erro ao preparar perfil Firebase:', err);
          setAuthError('Não foi possível inicializar o perfil na nuvem Firebase.');
        }
      } else {
        setTrials([]);
        setObservations([]);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const uid = user?.uid;

  useEffect(() => {
    if (!authReady || !uid || !profileReady) return;
    const trialsPath = `users/${uid}/trials`;
    const q = query(
      collection(db, trialsPath),
      where('userId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list: CloudTrial[] = snapshot.docs.map((d) => {
          const data = d.data();
          const ts = data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now();
          return {
            id: d.id,
            userId: data.userId,
            expId: data.expId,
            correct: Boolean(data.correct),
            reactionMs: Number(data.reactionMs || 0),
            label: String(data.label || ''),
            createdAtMs: ts,
          };
        });
        setTrials(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, trialsPath);
      }
    );
    return unsub;
  }, [authReady, uid, profileReady]);

  useEffect(() => {
    if (!authReady || !uid || !profileReady) return;
    const obsPath = `users/${uid}/observations`;
    const q = query(
      collection(db, obsPath),
      where('userId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list: CloudObservation[] = snapshot.docs.map((d) => {
          const data = d.data();
          const ts = data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now();
          return {
            id: d.id,
            userId: data.userId,
            moduleId: String(data.moduleId || ''),
            elementId: String(data.elementId || ''),
            note: String(data.note || ''),
            createdAtMs: ts,
          };
        });
        setObservations(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, obsPath);
      }
    );
    return unsub;
  }, [authReady, uid, profileReady]);

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Falha na autenticação Google com o Firebase.'
      );
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const saveTrial = async (trial: Omit<CloudTrial, 'id' | 'userId' | 'createdAtMs'>) => {
    if (!uid || !profileReady) return;
    const trialsPath = `users/${uid}/trials`;
    try {
      await addDoc(collection(db, trialsPath), {
        userId: uid,
        expId: trial.expId,
        correct: Boolean(trial.correct),
        reactionMs: Math.max(0, Math.min(600000, Math.round(trial.reactionMs))),
        label: trial.label.trim().slice(0, 160) || 'Ensaio',
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, trialsPath);
    }
  };

  const deleteTrial = async (trialId: string) => {
    if (!uid) return;
    const path = `users/${uid}/trials/${trialId}`;
    try {
      await deleteDoc(doc(db, 'users', uid, 'trials', trialId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const clearAllTrials = async () => {
    if (!uid) return;
    await Promise.all(trials.map((t) => deleteTrial(t.id)));
  };

  const saveObservation = async (obs: { moduleId: string; elementId: string; note: string }) => {
    if (!uid || !profileReady) return;
    const cleanNote = obs.note.trim().slice(0, 1000);
    if (!cleanNote) return;
    const cleanElementId = obs.elementId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80) || 'item';
    const obsPath = `users/${uid}/observations`;
    try {
      await addDoc(collection(db, obsPath), {
        userId: uid,
        moduleId: obs.moduleId,
        elementId: cleanElementId,
        note: cleanNote,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, obsPath);
    }
  };

  const deleteObservation = async (obsId: string) => {
    if (!uid) return;
    const path = `users/${uid}/observations/${obsId}`;
    try {
      await deleteDoc(doc(db, 'users', uid, 'observations', obsId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  return (
    <FirebaseContext.Provider
      value={{
        user,
        authReady,
        authError,
        signInWithGoogle,
        logout,
        trials,
        observations,
        saveTrial,
        deleteTrial,
        clearAllTrials,
        saveObservation,
        deleteObservation,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) throw new Error('useFirebase deve ser usado dentro de FirebaseProvider.');
  return ctx;
}
