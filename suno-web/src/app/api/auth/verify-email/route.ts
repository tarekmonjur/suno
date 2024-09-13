export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import {
  prepareAuthResponse,
  sendEmailVerification,
  updateUser,
} from '@/app/api/auth/auth.service';
import { NextRequest } from 'next/server';
import { decryptData } from '@/shared/utils/encryption.util';
import { updateProfile } from '@/app/api/user/user.service';
import { validateVerifyEmailRequest } from '@/shared/validations';
import { HttpStatus } from '@/shared/types';

export async function GET(request: NextRequest) {
  try {
    const state = request.nextUrl.searchParams.get('state');
    let userId;

    try {
      userId = decryptData(state);
    } catch (error) {
      throw Error('Invalid verification state');
    }

    const userRecord = await updateUser(userId, { emailVerified: true });
    await updateProfile({ uid: userRecord?.uid, isVerified: true });

    const user = prepareAuthResponse(userRecord);
    return PrepareApiResponse.response({
      data: user,
      message: 'User email verified success.',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    validateVerifyEmailRequest(payload);

    const user = await sendEmailVerification(payload);

    if (!user) {
      return PrepareApiResponse.response({
        data: null,
        message: 'User record does not found.',
        statusCode: HttpStatus.BAD_REQUEST,
      });
    }

    if (user?.emailVerified) {
      return PrepareApiResponse.response({
        data: null,
        message: 'Your email already verified.',
      });
    }

    return PrepareApiResponse.response({
      data: null,
      message:
        'Email verification link sent! Please check your inbox to continue with the verify process.',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
