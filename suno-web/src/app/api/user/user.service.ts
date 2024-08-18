import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import {
  IUnsafeObject,
  IUserProfile,
  IUpdateUserProfile,
} from '@/shared/types';

// region Update Profile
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

// region Get Profile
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

// region Update Profile Form
export async function updateProfileWithFile(
  profileID: string,
  profileInfo: IUpdateUserProfile,
) {
  const firebase = FirebaseAdmin.init();

  try {
    const firestore = firebase.getFireStore();
    const collection = firestore.collection(firebase.collections.profiles);

    if (profileInfo?.image) {
      const fileName = `${profileID}-${Date.now()}`;
      const imageBuffer = profileInfo.image as Buffer;
      profileInfo.photoUrl = await firebase.storeFile({
        folderName: 'profile-images',
        fileName,
        file: imageBuffer,
        type: 'image/jpeg',
      });
      delete profileInfo.image;
    }

    const updatedProfile = await collection
      .doc(profileID)
      .update(profileInfo as { [key: string]: any });
    return updatedProfile;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile update error:', message);
    throw error;
  }
}
