export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { getProfileWithSongs } from '@/app/api/user/user.service';

/**
 * GET USER PROFILE
 // region GET - /user/{user_name}
 * @param _request 
 * @returns 
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: { user_name: string } },
) {
  try {
    const userName = params.user_name;
    const profile = await getProfileWithSongs(userName, 'USER_NAME');
    return PrepareApiResponse.response({
      data: profile,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
