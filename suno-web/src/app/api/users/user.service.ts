import FirebaseAdmin from '@/lib/firebaseAdmin';
import { IProfileInfo } from '@/shared/types';
const firebase = FirebaseAdmin.init();

export async function updateProfile(profileInfo: IProfileInfo) {
  const firestore = firebase.getFireStore();
  const result = await firestore
    .collection('profiles')
    .doc(profileInfo?.uid)
    .set(profileInfo, { merge: true });
  console.log(result);
  return result;
}
