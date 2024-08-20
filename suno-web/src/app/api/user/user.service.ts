import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import {
  IUnsafeObject,
  IUserProfile,
  IUpdateUserProfile,
} from '@/shared/types';
import {
  DocumentData,
  DocumentSnapshot,
  QuerySnapshot,
} from 'firebase/firestore';

export function preparePublicProfile(profile: IUserProfile) {
  return {
    userName: profile?.userName,
    displayName: profile?.displayName,
    description: profile?.description,
    photoUrl: profile.photoUrl,
  };
}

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

/**
 * GET PROIFLE
 * @param uid
 * @returns
 */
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

/**
 * GET PROFILE WITH SONGS
 // #region Get Profile with songs
 * @param identifier
 * @param identifierType
 * @returns
 */
export async function getProfileWithSongs<T = IUserProfile>(
  identifier: string,
  identifierType: 'USER_NAME' | 'USER_ID' = 'USER_ID',
): Promise<T> {
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    let profileDocs;

    // Determine the field to query by (either userName or uid)
    if (identifierType === 'USER_NAME') {
      profileDocs = await firestore
        .collection(firebase.collections.profiles)
        .where('userName', '==', identifier)
        .get();
    } else {
      profileDocs = await firestore
        .collection(firebase.collections.profiles)
        .doc(identifier)
        .get();
    }

    // Handle case where profile is not found
    if (
      identifierType === 'USER_NAME' &&
      (profileDocs as unknown as QuerySnapshot<DocumentData>).empty
    ) {
      throw new Error('Profile not found');
    } else if (
      identifierType === 'USER_ID' &&
      (!(profileDocs as unknown as DocumentSnapshot<DocumentData>).exists ||
        identifier !==
          (profileDocs as unknown as DocumentSnapshot<DocumentData>).data()
            ?.uid)
    ) {
      throw new Error('Profile not found');
    }

    const profileData =
      identifierType === 'USER_NAME'
        ? (profileDocs as unknown as QuerySnapshot<DocumentData>).docs[0].data()
        : (profileDocs as unknown as DocumentSnapshot<DocumentData>).data();

    const userId = profileData?.uid;
    const userSongs = await getUserSongs(userId);

    const userProfile = {
      ...profileData,
      songs: userSongs,
    };

    return userProfile as T;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile get error:', message);
    throw error;
  }
}

// User/Author Specific Songs..
// region User Specific songs
export async function getUserSongs(userId: string) {
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();

    const songsSnapshot = await firestore
      .collection(firebase.collections.songs)
      .where('user_id', '==', userId)
      .where('is_trashed', '==', false)
      .where('is_public', '==', true)
      .get();
    const songs = songsSnapshot.docs.map((song) => ({
      id: song.id,
      ...song.data(),
    }));

    return songs;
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
      .set(profileInfo as { [key: string]: any }, { merge: true });
    return updatedProfile;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile update error:', message);
    throw error;
  }
}

export async function getTopUsersProfile() {
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    const songCollection = firestore.collection(firebase.collections.songs);
    const songsSnapshot = await songCollection
      .select('user_id')
      .where('is_public', '==', true)
      .where('is_trashed', '==', false)
      .orderBy('like_count', 'desc')
      .orderBy('play_count', 'desc')
      .get();
    const userIds = songsSnapshot.docs.map((doc: any) => doc.data()?.user_id);
    const profileCollection = firestore.collection(
      firebase.collections.profiles,
    );
    const profileSnapshot = await profileCollection
      .where('is_public', '==', false)
      .where('uid', 'in', userIds)
      .get();

    const profiles = profileSnapshot.docs.map((doc: any) =>
      preparePublicProfile(doc.data()),
    );
    console.log(userIds, profiles);
    return profiles;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile get error:', message);
    throw error;
  }
}
