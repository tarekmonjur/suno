import { IUserProfile, IAuthUser, TSingUp } from '@/shared/types';
import { PrepareApiResponse } from '@/shared/utils';
import { validateSignupRequest } from '@/shared/validations';
import { NextRequest } from 'next/server';
import * as authService from '@api/auth/auth.service';

export async function POST(request: NextRequest) {
  try {
    const providerToken = await request.headers.get('x-provider-token');
    let authUser = {} as IAuthUser;

    if (providerToken) {
      authUser = await signupWithProvider(providerToken);
    } else {
      const payload: TSingUp = await request.json();
      const validate = validateSignupRequest(payload);

      if (!validate.valid) {
        return PrepareApiResponse.response({ ...validate });
      }
      authUser = await signupWithCredentials(payload);
    }

    let message = 'Your account has been successfully created';
    message = !providerToken
      ? message +
        '. A verification email has been sent to you. Please verify your email address.'
      : message;
    return PrepareApiResponse.response({
      data: authUser,
      message,
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

async function signupWithCredentials(payload: TSingUp) {
  try {
    const userRecord = await authService.createUser(payload);
    const profileInfo: IUserProfile = {
      uid: userRecord.uid,
      displayName: userRecord.displayName,
      email: userRecord.email,
      userName: userRecord.uid,
      photoUrl: userRecord.photoURL,
      isVerified: userRecord.emailVerified,
      createdAt: userRecord.metadata.creationTime,
    };
    await authService.authPostProcess(profileInfo);
    const customToken = await authService.generateToken(userRecord?.uid);
    return authService.prepareAuthResponse({ ...userRecord, customToken });
  } catch (error) {
    console.error('Signup error', error);
    throw error;
  }
}

async function signupWithProvider(providerToken: string) {
  try {
    const { profileInfo, userRecord } =
      await authService.authPreProcess(providerToken);
    if (profileInfo?.uid) {
      await authService.authPostProcess(profileInfo);
    }
    const customToken = await authService.generateToken(userRecord?.uid);
    return authService.prepareAuthResponse({ ...userRecord, customToken });
  } catch (error) {
    console.error('Signup error', error);
    throw error;
  }
}
