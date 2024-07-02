import { IUserProfile, TSingUp } from '@/shared/types';
import { PrepareApiResponse } from '@/shared/utils';
import { validateSignupRequest } from '@/shared/validations';
import { NextRequest } from 'next/server';
import { FirebaseAdmin } from '@/lib/firebase';
import * as usersService from '@api/users/user.service';
import * as authService from '@api/auth/auth.service';

const firebase = FirebaseAdmin.init();

/**
 * @swagger
 * /api/auth/signup:
 *  post:
 *    description: Signup a new user using credentials or providers
 *    summary: Signup new user
 *    tags:
 *      - authentication
 *    parameters:
 *      - $ref: '#/components/parameters/SignupParameter'
 *    requestBody:
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/SignupRequest'
 *    responses:
 *      200:
 *        description: signup success response
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/SignupResponse'
 *      default:
 *        $ref: '#/components/schemas/DefaultResponse'
 */
export async function POST(request: NextRequest) {
  // console.log(firebase);
  try {
    const providerToken = await request.headers.get('x-provider-token');
    let userProfile = {} as IUserProfile;

    if (providerToken) {
      console.log(providerToken);
      userProfile = await signupWithProvider(providerToken);
    } else {
      // console.log(payload);
      const payload: TSingUp = await request.json();
      const validate = validateSignupRequest(payload);
      if (!validate.valid) {
        return PrepareApiResponse.response({ ...validate });
      }

      userProfile = await signupWithCredentials(payload);
    }

    userProfile.idToken = await authService.generateToken(userProfile?.uid);
    return PrepareApiResponse.response<IUserProfile>({
      data: userProfile,
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

async function signupWithCredentials(payload: TSingUp) {
  try {
    const userRecord = await firebase.getAuth().createUser({
      email: payload?.email,
      emailVerified: false,
      displayName: payload?.name,
      password: payload?.password,
      photoURL: `${process.env.NEXT_PUBLIC_API_URL}/default-avatar.png`,
      disabled: false,
    });
    console.log(userRecord);
    const profileInfo: IUserProfile = {
      uid: userRecord.uid,
      displayName: userRecord.displayName,
      email: userRecord.email,
      userName: userRecord.uid,
      photoUrl: userRecord.photoURL,
      isVerified: userRecord.emailVerified,
      createdAt: userRecord.metadata.creationTime,
    };
    await usersService.updateProfile(profileInfo);
    return profileInfo;
  } catch (error) {
    console.error('Signup error', error);
    throw error;
  }
}

async function signupWithProvider(providerToken: string) {
  try {
    const userRecord = await authService.verifyAuthToken(providerToken);
    console.log(userRecord);
    const profileInfo: IUserProfile = {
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
    await usersService.updateProfile(profileInfo);
    return profileInfo;
  } catch (error) {
    console.error('Signup error', error);
    throw error;
  }
}

export async function GET(_request: NextRequest) {
  try {
    const userRecord = await authService.verifyAuthToken('');
    console.log(userRecord);
  } catch (error) {
    console.log(error);
    return PrepareApiResponse.errorsResponse(error);
  }
}
