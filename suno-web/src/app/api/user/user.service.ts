import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import {
  ESubscriptionStatus,
  IUnsafeObject,
  IUserProfile,
} from '@/shared/types';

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

export async function getProfileSubscription(uid: string) {
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    const profile: IUserProfile = (
      await firestore.collection(firebase.collections.profiles).doc(uid).get()
    ).data() as IUserProfile;
    const { subscription } = profile;
    if (!subscription) {
      throw Error('Subscription not found');
    }

    const status = (subscription?.status ?? '') as ESubscriptionStatus;
    const isExpired =
      new Date(String(subscription?.endDate)).getTime() < Date.now();

    if (
      [ESubscriptionStatus.ACTIVE, ESubscriptionStatus.COMPLETED].includes(
        status,
      )
    ) {
      subscription.status = ESubscriptionStatus.ACTIVE;
    }

    if (isExpired) {
      const inactiveDate = new Date();
      inactiveDate.setDate(inactiveDate.getDate() + 7);
      const isInactive = inactiveDate.getTime() < Date.now();

      if (isInactive) {
        subscription.status = ESubscriptionStatus.EXPIRED;
      } else {
        subscription.status = ESubscriptionStatus.EXPIRED;
      }
    }

    return { ...profile, subscription };
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile get error:', message);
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
