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

    // update songs author data also by id of user_id in songs collection do with batch firebase
    const batch = firestore.batch();
    const songsCollection = firestore.collection(firebase.collections.songs);
    const songsSnapshot = await songsCollection
      .where('user_id', '==', profileID)
      .get();

    songsSnapshot.forEach((song) => {
      const songDoc = songsCollection.doc(song.id);
      batch.update(songDoc, {
        author: {
          ...song.data().author,
          display_name: profileInfo.displayName,
          avatar_image_url: profileInfo.photoUrl,
        },
      });
    });

    // update playlist author data also by id of user_id in playlist collection do with batch firebase
    const playlistCollection = firestore.collection(
      firebase.collections.playlists,
    );
    const playlistSnapshot = await playlistCollection
      .where('user_id', '==', profileID)
      .get();
    playlistSnapshot.forEach((playlist) => {
      const playlistDoc = playlistCollection.doc(playlist.id);
      batch.update(playlistDoc, {
        author: {
          ...playlist.data(),
          display_name: profileInfo.displayName,
          avatar_image_url: profileInfo.photoUrl,
        },
      });
    });

    // Update profile documents with the new data..
    batch.set(collection.doc(profileID), profileInfo, { merge: true });
    await batch.commit();

    // Return the updated profile document
    const updatedProfileDoc = await collection.doc(profileID).get();
    return updatedProfileDoc.data();
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile update error:', message);
    throw error;
  }
}

// region Get Top Profile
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
      .where('uid', 'in', userIds)
      .get();

    const profiles = profileSnapshot.docs.map((doc: any) =>
      preparePublicProfile(doc.data()),
    );
    return profiles;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile get error:', message);
    throw error;
  }
}
