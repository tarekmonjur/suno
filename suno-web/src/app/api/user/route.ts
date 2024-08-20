export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { getProfileWithSongs } from './user.service';

/**
 * GET USER PROFILE
 // region GET - /user
 * @param _request 
 * @returns 
 */
export async function GET(_request: NextRequest) {
  try {
    const authData = await IsAuthenticated();
    const profile = await getProfileWithSongs(authData?.uid);
    return PrepareApiResponse.response({
      data: profile,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
