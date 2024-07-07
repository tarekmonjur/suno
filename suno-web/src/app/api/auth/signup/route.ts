import { IUserProfile, IAuthUser, TSingUp } from '@/shared/types';
import { PrepareApiResponse } from '@/shared/utils';
import { validateSignupRequest } from '@/shared/validations';
import { NextRequest } from 'next/server';
import * as authService from '@api/auth/auth.service';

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

    return PrepareApiResponse.response<IAuthUser>({
      data: authUser,
      message: 'User signup success',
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

export async function GET(_request: NextRequest) {
  try {
    const userRecord = await authService.verifyAuthToken('');
    console.log(userRecord);
  } catch (error) {
    console.log(error);
    return PrepareApiResponse.errorsResponse(error);
  }
}
