import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import { IUnsafeObject, IUserProfile } from '@/shared/types';

export async function updateProfile(profileInfo: IUserProfile) {
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    const result = await firestore
      .collection('profiles')
      .doc(profileInfo?.uid)
      .set(profileInfo, { merge: true });
    return result;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile update error:', message);
    throw error;
  }
}

export async function getProfile(uid: string) {
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    const result = await firestore.collection('profiles').doc(uid).get();
    return result.data();
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile update error:', message);
    throw error;
  }
}

export async function updateSubscriptionAndUses(profileInfo: IUserProfile) {
  if (!profileInfo?.uid) {
    throw Error('User id is require.');
  }

  try {
    const firebase = FirebaseAdmin.init();
    const firestore = firebase.getFireStore();

    const user = await firestore
      .collection('profiles')
      .doc(profileInfo?.uid)
      .get();

    console.log(user);

    if (Object.keys(profileInfo).length) {
      const result = await firestore
        .collection('profiles')
        .doc(profileInfo?.uid)
        .set(profileInfo, { merge: true });
      console.log(result);
      return result;
    }
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile update error:', message);
    throw error;
  }
}
