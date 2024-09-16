import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import { IUnsafeObject } from '@/shared/types';
import { validateUsername } from '@/shared/utils/validate.util';
import {
  getAuth,
  signInWithEmailAndPassword,
  updatePassword,
} from 'firebase/auth';

const firebaseAdminInit = FirebaseAdmin.init();
const DB = firebaseAdminInit.getFireStore();

/**
 * CHANGE PASSWORD SERVICE FUNCTION
 // region Change Password
 * @param userId
 * @returns result of updated user password
 */
export async function updateUserPassword(
  authUserEmail: string,
  payload: IUnsafeObject,
): Promise<void> {
  try {
    // currentPassword, newPassword
    // find out user from users profile
    // check the current password with req. currentPassword
    // update the current password with newPassword..

    // const profileDocs = await DB.collection(
    //   firebaseAdminInit.collections.profiles,
    // )
    //   .doc(authUser?.uid)
    //   .get();

    if (!payload?.currentPassword) {
      throw new Error('Current Password not provided');
    }

    const auth = getAuth();

    // Reauthenticate the user using current email and password
    const userCredentials = await signInWithEmailAndPassword(
      auth,
      authUserEmail,
      payload.currentPassword as string,
    );

    if (!userCredentials) {
      throw new Error(
        'Reauthentication failed, current password is incorrect.',
      );
    }

    // If reauthentication is successful, update the password
    const user = userCredentials.user;

    if (!payload.newPassword || typeof payload.newPassword !== 'string') {
      throw new Error('New Password not provided or is not a string');
    }

    await updatePassword(user, payload.newPassword);
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Update password error:', message);
    throw error;
  }
}

/**
 * UPDATE USERNAME WITH NEW-USERNAME
 // region Change Username
 * @param authUserId
 * @param newUsername
 */
export async function updateUsername(
  authUserId: string,
  newUsername: string,
): Promise<void> {
  try {
    // find that authUser from the profile
    // check that username is unique or not.
    // if not unique then throw error with message
    // if its unique then consider that username is avaiable for change or update.

    if (!newUsername) {
      throw new Error('Username is required');
    }

    // Use the helper function to validate username
    if (!validateUsername(newUsername)) {
      throw new Error(
        'Username must contain only letters, numbers, or underscores, with no spaces or hyphens.',
      );
    }

    // Check if the username already exists in the profiles collection
    const existingUsernameSnapshot = await DB.collection(
      firebaseAdminInit.collections.profiles,
    )
      .where('userName', '==', newUsername)
      .get();

    if (!existingUsernameSnapshot.empty) {
      throw new Error('Username is already taken.');
    }

    // Update profile..
    const profileRef = DB.collection(
      firebaseAdminInit.collections.profiles,
    ).doc(authUserId);

    await profileRef.update({
      userName: newUsername,
    });
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Update password error:', message);
    throw error;
  }
}

/**
  * DELETE USER ACCOUNT TO WIPE ALL RELATED DATA ALSO
  // region Delete User Account
  * @param authUserId 
  */
export async function deleteUserAccount(authUserId: string): Promise<void> {
  try {
    const batch = DB.batch();

    // Delete/Wipe User Songs..
    const userSongsSnapshot = await DB.collection(
      firebaseAdminInit.collections.songs,
    )
      .where('user_id', '==', authUserId)
      .get();

    if (!userSongsSnapshot.empty) {
      userSongsSnapshot.forEach((doc) => {
        batch.delete(doc.ref);
      });
    }

    // Delete/Wipe User Playlists..
    const userPlaylistSnapshot = await DB.collection(
      firebaseAdminInit.collections.playlists,
    )
      .where('user_id', '==', authUserId)
      .get();

    if (!userPlaylistSnapshot.empty) {
      userPlaylistSnapshot.forEach((doc) => {
        batch.delete(doc.ref);
      });
    }

    // Delete/Wipe Following..
    const userFollowingFollowerSnapshot = await DB.collection(
      firebaseAdminInit.collections.following_follower,
    )
      .doc(authUserId)
      .get();

    if (userFollowingFollowerSnapshot.exists) {
      batch.delete(userFollowingFollowerSnapshot.ref);
    }

    // Delete/Wipe Profile..
    const profileDoc = await DB.collection(
      firebaseAdminInit.collections.profiles,
    ).doc(authUserId);

    batch.delete(profileDoc);

    // Commit batch to apply all the deletions
    await batch.commit();

    // Delete user authentication (from Firebase Auth)
    const auth = firebaseAdminInit.getAuth();
    await auth.deleteUser(authUserId);
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Update password error:', message);
    throw error;
  }
}
