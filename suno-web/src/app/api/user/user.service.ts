import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import { IUnsafeObject, IUserProfile } from '@/shared/types';

export async function updateProfile(profileInfo: IUserProfile) {
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    const result = await firestore
      .collection(firebase.collections.profiles)
      .doc(profileInfo?.uid)
      .set(profileInfo, { merge: true });
    return result;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile update error:', message);
    throw error;
  }
}

export async function getProfile<T = IUserProfile>(uid: string): Promise<T> {
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    const result = await firestore
      .collection(firebase.collections.profiles)
      .doc(uid)
      .get();
    return result.data() as T;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile get error:', message);
    throw error;
  }
}
