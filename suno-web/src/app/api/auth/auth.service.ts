import { FirebaseAdmin, FirebaseClient } from '@/lib/firebase';
import * as usersService from '@api/users/user.service';
import StripeService from '@/lib/stripe/stripe';
import { IUserProfile, TSingUp } from '@/shared/types';

export async function createUser(payload: TSingUp) {
  const firebase = FirebaseAdmin.init();
  try {
    const userRecord = await firebase.getAuth().createUser({
      email: payload?.email,
      emailVerified: false,
      displayName: payload?.name,
      password: payload?.password,
      photoURL: `${process.env.NEXT_PUBLIC_API_URL}/default-avatar.png`,
      disabled: false,
    });
    return userRecord;
  } catch (error) {
    console.error('Create user error:', error);
    throw error;
  }
}

export async function verifyAuthToken(authToken: string) {
  const firebase = FirebaseAdmin.init();
  try {
    const result = await firebase.getAuth().verifyIdToken(authToken);
    console.log(result);
    return result;
  } catch (error) {
    console.error('Token verify error:', error);
    throw error;
  }
}

export async function generateToken(userUID: string) {
  const firebase = FirebaseAdmin.init();
  try {
    const idToken = await firebase.getAuth().createCustomToken(userUID);
    console.log(idToken);
    return idToken;
  } catch (error) {
    console.error('Token verify error:', error);
    throw error;
  }
}

export async function signupPostProcess(userProfile: IUserProfile) {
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
    const subPlan = await stripe.getFreePlanDetails();
    userProfile.subscription = subPlan;
    userProfile.uses = {
      creditsUse: 0,
      songsUse: 0,
      jobsUse: 0,
    };
    await usersService.updateProfile(userProfile);
    return userProfile;
  } catch (error) {
    console.error('Signup process error:', error);
    throw error;
  }
}

export async function signinWithCredentials(credentials: any) {
  try {
    // console.log(FirebaseClient.auth);
    const result = await FirebaseClient.signInWithEmailAndPassword(
      FirebaseClient.auth,
      credentials.email,
      credentials.password,
    );
    console.log(result);
    return result;
  } catch (error) {
    console.error('Token verify error:', error);
    throw error;
  }
}
