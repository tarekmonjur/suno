export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { getProfile } from '@/app/api/user/user.service';

/**
 * GET USER PROFILE
 // region GET - /user
 * @param _request 
 * @returns 
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: { user_name: string } },
) {
  try {
    const userName = params.user_name;
    const profile = await getProfile(userName);
    return PrepareApiResponse.response({
      data: profile,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
