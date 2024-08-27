import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import admin from 'firebase-admin';
import { IUnsafeObject } from '@/shared/types';

const firebaseAdminInit = FirebaseAdmin.init();
const DB = firebaseAdminInit.getFireStore();

/**
 * FOLLOW / UNFOLLOW TARGETED USER BY USER
 // region Follow-Unfollow
 * @param userId
 * @param targetUserId
 * @param follow boolean indicating follow (true) or unfollow (false)
 * @returns
 */
export async function followUnfollow(
  userId: string,
  targetUserId: string,
  follow: boolean,
) {
  try {
    const currentProfileRef = DB.collection(
      firebaseAdminInit.collections.following_follower,
    ).doc(userId);
    const targetProfileRef = DB.collection(
      firebaseAdminInit.collections.following_follower,
    ).doc(targetUserId);
    const profileCollection = DB.collection(
      firebaseAdminInit.collections.profiles,
    );
    const batch = DB.batch();

    // Get the current user and followings..
    const currentUserDoc = await currentProfileRef.get();
    const currentUserFollowings = currentUserDoc.data()?.followings || [];

    if (currentUserFollowings.includes(targetUserId) && !follow) {
      // Unfollow..
      batch.set(
        currentProfileRef,
        {
          uid: userId,
          followings: admin.firestore.FieldValue.arrayRemove(targetUserId),
        },
        { merge: true },
      );

      batch.set(
        targetProfileRef,
        {
          uid: targetUserId,
          followers: admin.firestore.FieldValue.arrayRemove(userId),
        },
        { merge: true },
      );

      batch.update(profileCollection.doc(userId), {
        following_count: admin.firestore.FieldValue.increment(-1),
      });

      batch.update(profileCollection.doc(targetUserId), {
        follower_count: admin.firestore.FieldValue.increment(-1),
      });
    } else if (!currentUserFollowings.includes(targetUserId) && follow) {
      // Follow..
      batch.set(
        currentProfileRef,
        {
          uid: userId,
          followings: admin.firestore.FieldValue.arrayUnion(targetUserId),
        },
        { merge: true },
      );

      batch.set(
        targetProfileRef,
        {
          uid: targetUserId,
          followers: admin.firestore.FieldValue.arrayUnion(userId),
        },
        { merge: true },
      );

      batch.update(profileCollection.doc(userId), {
        following_count: admin.firestore.FieldValue.increment(1),
      });

      batch.update(profileCollection.doc(targetUserId), {
        follower_count: admin.firestore.FieldValue.increment(1),
      });
    }

    await batch.commit();
    return (await targetProfileRef.get()).data();
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Follow/Unfollow update error:', message);
    throw error;
  }
}

/**
 * REMOVE FOLLOWER FROM USER
 // region Remove Follower
 * @param userId 
 * @param followerId 
 * @returns 
 */
export async function removeFollower(userId: string, followerId: string) {
  try {
    const followerProfileRef = DB.collection(
      firebaseAdminInit.collections.following_follower,
    ).doc(followerId);
    const userProfileRef = DB.collection(
      firebaseAdminInit.collections.following_follower,
    ).doc(userId);
    const profileCollection = DB.collection(
      firebaseAdminInit.collections.profiles,
    );

    const batch = DB.batch();

    // Remove the follower from the user's followers list
    batch.set(
      userProfileRef,
      {
        followers: admin.firestore.FieldValue.arrayRemove(followerId),
      },
      { merge: true },
    );

    // Remove the user from the follower's followings list
    batch.set(
      followerProfileRef,
      {
        followings: admin.firestore.FieldValue.arrayRemove(userId),
      },
      { merge: true },
    );

    // Update the user's followers_count
    batch.update(profileCollection.doc(userId), {
      follower_count: admin.firestore.FieldValue.increment(-1),
    });
    batch.update(profileCollection.doc(followerId), {
      following_count: admin.firestore.FieldValue.increment(-1),
    });

    await batch.commit();
    return (await userProfileRef.get()).data();
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Follow/Unfollow update error:', message);
    throw error;
  }
}

/**
 * GET ALL FOLLOWERS
 // region Get Followers
 * @param userId
 * @returns Array of follower profiles
 */
export async function getFollowers(userId: string) {
  try {
    const userDoc = await DB.collection(
      firebaseAdminInit.collections.following_follower,
    )
      .doc(userId)
      .get();
    const followersIds = userDoc.data()?.followers || [];

    const followersProfiles = await getUserProfilesByIds(followersIds);
    return followersProfiles;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Get followers error:', message);
    throw error;
  }
}

/**
 * GET ALL FOLLOWINGS
 // region Get Followings
 * @param userId
 * @returns Array of following profiles
 */
export async function getFollowings(userId: string) {
  try {
    const userDoc = await DB.collection(
      firebaseAdminInit.collections.following_follower,
    )
      .doc(userId)
      .get();
    const followingsIds = userDoc.data()?.followings || [];

    const followingsProfiles = await getUserProfilesByIds(followingsIds);
    return followingsProfiles;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Get followings error:', message);
    throw error;
  }
}

/**
 * GET USER PROFILES BY IDS
 // region Retrive Profiles By Ids
 * @param ids Array of user IDs (followers or followings)
 * @returns Array of user profiles
 */
async function getUserProfilesByIds(ids: string[]) {
  if (ids.length === 0) {
    return [];
  }

  try {
    const chunkSize = 30;
    const userProfiles = [];

    for (let i = 0; i < ids.length; i += chunkSize) {
      const chunk = ids.slice(i, i + chunkSize);

      const profilesSnapshot = await DB.collection(
        firebaseAdminInit.collections.profiles,
      )
        .where(admin.firestore.FieldPath.documentId(), 'in', chunk)
        .get();

      const chunkProfiles = profilesSnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          uid: doc.id,
          displayName: data?.displayName,
          photoUrl: data?.photoUrl,
          following_count: data.following_count,
          follower_count: data.follower_count,
          description: data?.description,
        };
      });

      userProfiles.push(...chunkProfiles);
    }

    return userProfiles;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Get user profiles error:', message);
    throw error;
  }
}
