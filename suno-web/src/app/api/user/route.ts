export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { getTopUsersProfile } from './user.service';

/**
 * GET USERS PROFILE
 // region GET - /user
 * @param _request 
 * @returns 
 */
export async function GET(_request: NextRequest) {
  try {
    const profile = await getTopUsersProfile();
    return PrepareApiResponse.response({
      data: profile,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
