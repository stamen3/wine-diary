import { initializeApp, getApps } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  Timestamp
} from 'firebase/firestore';
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject
} from 'firebase/storage';
import { Wine } from '@/types/wine';

// Firebase設定
// 注意: 実際のプロジェクトでは環境変数から取得してください
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'YOUR_API_KEY',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_SENDER_ID',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || 'YOUR_APP_ID'
};

// Firebase初期化（重複初期化を防ぐ）
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);
const storage = getStorage(app);

// ワインコレクションの参照
const winesCollection = collection(db, 'wines');

// 画像をStorageにアップロード
export const uploadImage = async (file: File, wineId: string): Promise<string> => {
  const imageRef = ref(storage, `images/${wineId}.jpg`);
  await uploadBytes(imageRef, file);
  const downloadUrl = await getDownloadURL(imageRef);
  return downloadUrl;
};

// 画像を削除
export const deleteImage = async (wineId: string): Promise<void> => {
  const imageRef = ref(storage, `images/${wineId}.jpg`);
  try {
    await deleteObject(imageRef);
  } catch (error) {
    console.log('画像の削除に失敗:', error);
  }
};

// Firestoreのデータを Wine 型に変換
const convertToWine = (docId: string, data: Record<string, unknown>): Wine => {
  return {
    id: docId,
    imageUrl: data.imageUrl as string,
    wineName: data.wineName as string,
    wineType: data.wineType as Wine['wineType'],
    vintage: data.vintage as number | null,
    region: data.region as string,
    price: data.price as number | null,
    tastingDate: (data.tastingDate as Timestamp).toDate(),
    appearance: data.appearance as Wine['appearance'],
    nose: data.nose as Wine['nose'],
    palate: data.palate as Wine['palate'],
    conclusions: data.conclusions as Wine['conclusions'],
    notes: data.notes as string,
    createdAt: (data.createdAt as Timestamp).toDate(),
    updatedAt: (data.updatedAt as Timestamp).toDate()
  };
};

// ワイン記録を追加
export const addWine = async (wine: Omit<Wine, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  const now = Timestamp.now();
  const docRef = await addDoc(winesCollection, {
    ...wine,
    tastingDate: Timestamp.fromDate(wine.tastingDate),
    createdAt: now,
    updatedAt: now
  });
  return docRef.id;
};

// 全てのワイン記録を取得
export const getWines = async (): Promise<Wine[]> => {
  const q = query(winesCollection, orderBy('tastingDate', 'desc'));
  const snapshot = await getDocs(q);
  const wines: Wine[] = [];
  snapshot.forEach((doc) => {
    wines.push(convertToWine(doc.id, doc.data()));
  });
  return wines;
};

// 特定の月のワイン記録を取得
export const getWinesByMonth = async (year: number, month: number): Promise<Wine[]> => {
  const startDate = new Date(year, month, 1);
  const endDate = new Date(year, month + 1, 0, 23, 59, 59);

  const q = query(
    winesCollection,
    where('tastingDate', '>=', Timestamp.fromDate(startDate)),
    where('tastingDate', '<=', Timestamp.fromDate(endDate)),
    orderBy('tastingDate', 'desc')
  );

  const snapshot = await getDocs(q);
  const wines: Wine[] = [];
  snapshot.forEach((doc) => {
    wines.push(convertToWine(doc.id, doc.data()));
  });
  return wines;
};

// 特定のワイン記録を取得
export const getWineById = async (id: string): Promise<Wine | null> => {
  const docRef = doc(db, 'wines', id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return convertToWine(docSnap.id, docSnap.data());
  }
  return null;
};

// ワイン記録を更新
export const updateWine = async (id: string, wine: Partial<Wine>): Promise<void> => {
  const wineRef = doc(db, 'wines', id);
  const updateData: Record<string, unknown> = {
    ...wine,
    updatedAt: Timestamp.now()
  };

  if (wine.tastingDate) {
    updateData.tastingDate = Timestamp.fromDate(wine.tastingDate);
  }

  await updateDoc(wineRef, updateData);
};

// ワイン記録を削除
export const deleteWine = async (id: string): Promise<void> => {
  await deleteImage(id);
  const wineRef = doc(db, 'wines', id);
  await deleteDoc(wineRef);
};
