import fbAdminAuth from 'firebase-admin/auth';
import { FirebaseAdmin, FirebaseServerClient } from '@/lib/firebase';
import * as usersService from '@api/user/user.service';
import StripeService from '@/lib/stripe/stripe';

import {
  IAdditionalClaims,
  IAuthUser,
  IUnsafeObject,
  IUserProfile,
  TSingUp,
} from '@/shared/types';
import { assignUserToSunoAccount } from '@/app/api/suno/suno.service';
import { encryptData } from '@/shared/utils/encryption.util';
import { sunoDefaultAccounts } from '@/lib/suno/account';

export async function createUser(payload: TSingUp) {
  const firebase = FirebaseAdmin.init();
  try {
    const userRecord = await firebase.getAuth().createUser({
      email: payload?.email as string,
      emailVerified: false,
      displayName: payload?.name as string,
      password: payload?.password as string,
      photoURL: `${process.env.NEXT_PUBLIC_API_URL}/default-avatar.png`,
      disabled: false,
    });
    await sendEmailVerification(payload);
    return userRecord;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Create user error:', message);
    throw error;
  }
}

export async function updateUser(
  uid: string,
  payload: fbAdminAuth.UpdateRequest,
) {
  try {
    const firebase = FirebaseAdmin.init();
    const userRecord = await firebase.getAuth().updateUser(uid, payload);
    return userRecord;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Update user error:', message);
    throw error;
  }
}

export async function verifyAuthToken(authToken: string) {
  const firebase = FirebaseAdmin.init();
  try {
    const result = await firebase.getAuth().verifyIdToken(authToken);
    return result;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Token verify error:', message);
    throw error;
  }
}

export async function generateToken(
  userUID: string,
  additionalClaims: IAdditionalClaims = { role: 'user', type: 'free' },
) {
  const firebase = FirebaseAdmin.init();
  try {
    const idToken = await firebase
      .getAuth()
      .createCustomToken(userUID, additionalClaims);
    return idToken;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Token generate error:', message);
    throw error;
  }
}

export async function authPreProcess(providerToken: string) {
  try {
    const userRecord = await verifyAuthToken(providerToken);
    const hasProfile = await isProfileExist(userRecord.uid);
    let profileInfo = {} as IUserProfile;
    if (!hasProfile) {
      profileInfo = {
        uid: userRecord?.uid ?? userRecord?.sub,
        displayName: userRecord?.name,
        email: userRecord?.email,
        userName: userRecord.uid,
        photoUrl:
          userRecord?.picture ??
          `${process.env.NEXT_PUBLIC_API_URL}/default-avatar.png`,
        isVerified: userRecord?.email_verified,
        createdAt: userRecord?.auth_time,
      };
    }
    return { profileInfo, userRecord };
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Auth pre process error:', message);
    throw error;
  }
}

export async function authPostProcess(userProfile: IUserProfile) {
  try {
    const stripe = StripeService.init();
    const customer = await stripe.createCustomer({
      name: userProfile?.displayName || '',
      email: userProfile.email || '',
      metadata: {
        uid: userProfile?.uid,
      },
    });
    userProfile.stripeCustomerId = customer?.id;
    userProfile.subscription = await stripe.getFreePlanDetails();
    const sunoAccount = await assignUserToSunoAccount(userProfile.uid);
    userProfile.sunoAccountID =
      sunoAccount?.account_id || sunoDefaultAccounts[0]?.account_id;
    await usersService.updateProfile(userProfile);
    return userProfile;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Auth post process error:', message);
    throw error;
  }
}

export async function signinWithCredentials(credentials: any) {
  try {
    const result = await FirebaseServerClient.signInWithEmailAndPassword(
      FirebaseServerClient.auth,
      credentials.email,
      credentials.password,
    );
    return result;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.error('Signin credentials error:', message);
    throw error;
  }
}

export async function sendEmailVerification(payload: any) {
  try {
    if (payload?.email && payload?.password) {
      console.log(payload);
      const userCredential = await signinWithCredentials(payload);
      if (!userCredential) {
        return;
      }

      if (userCredential?.user?.emailVerified) {
        return userCredential?.user;
      }

      const redirectUrl = `${process.env.NEXT_PUBLIC_API_URL}/verify-email?state=${encryptData(userCredential?.user?.uid)}`;
      await FirebaseServerClient.sendEmailVerification(userCredential?.user, {
        url: redirectUrl,
      });
      return userCredential?.user;
    }
    return null;
  } catch (error) {
    const { message } = error as unknown as IUnsafeObject;
    console.log('Send email verification error: ', message);
  }
}

export function prepareAuthResponse(userRecord: IUnsafeObject<any>): IAuthUser {
  return {
    uid: userRecord?.uid,
    displayName: userRecord?.name ?? userRecord?.displayName,
    email: userRecord?.email,
    photoUrl: userRecord?.picture ?? userRecord?.photoURL,
    emailVerified: userRecord?.email_verified ?? userRecord?.emailVerified,
    tokenExpireAt: userRecord?.exp,
    accessToken: userRecord?.customToken ?? userRecord?.accessToken,
  };
}

export async function isProfileExist(uid: string) {
  const firebase = FirebaseAdmin.init();
  try {
    const firestore = firebase.getFireStore();
    const user = await firestore.collection('profiles').doc(uid).get();
    return user?.exists ? true : false;
  } catch (error) {
    throw error;
  }
}

export async function userSignOut(uid: string) {
  try {
    const firebase = FirebaseAdmin.init();
    await firebase.getAuth().revokeRefreshTokens(uid);
    return true;
  } catch (error) {
    throw error;
  }
}
