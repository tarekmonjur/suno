import { FirebaseAdmin } from '@/lib/firebase/firebaseAdmin';
import { SUBSCRIPTION_CREDIT_BASE } from '@/shared/const';
import {
  ESubscriptionStatus,
  ISubscription,
  IUnsafeObject,
  IUserProfile,
} from '@/shared/types';
import Stripe from 'stripe';
import { updateProfile } from '@/app/api/user/user.service';

export async function getSubscription(uid: string) {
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

    if (status !== ESubscriptionStatus.FREE && isExpired) {
      const inactiveDate = new Date();
      inactiveDate.setDate(inactiveDate.getDate() + 10);
      const isInactive = inactiveDate.getTime() < Date.now();

      if (isInactive) {
        subscription.status = ESubscriptionStatus.INACTIVE;
      } else {
        subscription.status = ESubscriptionStatus.EXPIRED;
      }
    }

    if (
      !isExpired &&
      [
        ESubscriptionStatus.FREE,
        ESubscriptionStatus.ACTIVE,
        ESubscriptionStatus.COMPLETED,
      ].includes(status)
    ) {
      subscription.status = ESubscriptionStatus.ACTIVE;
    }

    return { ...profile, subscription };
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile get error:', message);
    throw error;
  }
}

export async function updateSubscription(
  profileInfo: IUserProfile,
  usage?: { job?: boolean; song?: number },
) {
  if (!profileInfo?.uid) {
    throw Error('User id is require.');
  }

  try {
    const firebase = FirebaseAdmin.init();
    const firestore = firebase.getFireStore();

    if (
      !profileInfo?.subscription ||
      !Object.keys(profileInfo?.subscription).length
    ) {
      profileInfo = (
        await firestore
          .collection(firebase.collections.profiles)
          .doc(profileInfo?.uid)
          .get()
      ).data() as IUserProfile;
    }

    const subscription = (profileInfo?.subscription ?? {}) as ISubscription;

    if (usage?.job === true) {
      subscription.jobsUsage = (subscription?.jobsUsage ?? 0) + 1;
      subscription.jobsRemain =
        subscription?.jobsRemain && subscription?.jobsRemain > 0
          ? subscription?.jobsRemain - 1
          : 0;
    }
    if (usage?.job === false) {
      subscription.jobsRemain = (subscription?.jobsRemain ?? 0) + 1;
    }

    if (usage?.song && usage?.song > 0) {
      subscription.creditsUsage =
        (subscription.creditsUsage ?? 0) +
        SUBSCRIPTION_CREDIT_BASE * usage?.song;
      subscription.creditsRemain =
        subscription.creditsRemain && subscription.creditsRemain > 0
          ? subscription.creditsRemain - SUBSCRIPTION_CREDIT_BASE * usage?.song
          : 0;

      subscription.songsUsage = (subscription.songsUsage ?? 0) + usage?.song;
      subscription.songsRemain =
        subscription.songsRemain && subscription.songsRemain > 0
          ? subscription.songsRemain - usage?.song
          : 0;
    }

    if (Object.keys(profileInfo).length) {
      const result = await firestore
        .collection(firebase.collections.profiles)
        .doc(profileInfo?.uid)
        .set(profileInfo, { merge: true });
      return result;
    }
    return profileInfo;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile update error:', message);
    throw error;
  }
}

export async function updateProfileSubscription(
  profile: IUserProfile,
  stripeSubscription: Stripe.Subscription,
) {
  try {
    const subscription = {
      ...profile?.subscription,
      startDate: new Date(
        stripeSubscription?.current_period_start * 1000,
      ).toISOString(),
      endDate: new Date(
        stripeSubscription?.current_period_end * 1000,
      ).toISOString(),
      currency: stripeSubscription?.currency,
      cancelAtPeriodEnd: stripeSubscription?.cancel_at_period_end,
      cancelAt: stripeSubscription?.cancel_at
        ? new Date(stripeSubscription?.cancel_at * 1000).toISOString()
        : null,
    } as ISubscription;
    await updateProfile({
      uid: profile?.uid,
      subscription,
    });
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Profile subscription update error:', message);
    throw error;
  }
}
