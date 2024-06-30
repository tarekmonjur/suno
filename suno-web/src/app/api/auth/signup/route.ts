import {
  HttpStatus,
  IProfileInfo,
  IUnsafeObject,
  TSingUp,
} from '@/shared/types';
import { PrepareApiResponse } from '@/shared/utils';
import { validateSignupRequest } from '@/shared/validations';
import { NextRequest } from 'next/server';
import FirebaseAdmin from '@/lib/firebaseAdmin';
import { updateProfile } from '../../users/user.service';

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
    if (providerToken) {
      console.log(providerToken);
    } else {
      // console.log(payload);
      const payload: TSingUp = await request.json();
      const validate = validateSignupRequest(payload);
      if (!validate.valid) {
        return PrepareApiResponse.response({ ...validate });
      }

      await signupWithCredentials(payload);
    }

    return PrepareApiResponse.response({
      data: { live: true },
    });
  } catch (error) {
    const { message, name, stack } = error as unknown as IUnsafeObject<string>;
    console.error({ name, message, stack });
    return PrepareApiResponse.response(
      {
        error: { name, message },
      },
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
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
    const profileInfo: IProfileInfo = {
      uid: userRecord.uid,
      displayName: userRecord.displayName,
      email: userRecord.email,
      userName: userRecord.uid,
      photoUrl: userRecord.photoURL,
      isVerified: userRecord.emailVerified,
      createdAt: userRecord.metadata.creationTime,
    };
    await updateProfile(profileInfo);
  } catch (error) {
    console.log(error);
  }
}
