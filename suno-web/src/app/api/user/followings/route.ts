export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import * as followService from '@/app/api/user/follow.service';

/**
 * GET - /user/followers
 * @param _request
 * @returns
 */
export async function GET(_request: NextRequest) {
  try {
    const authUser = await IsAuthenticated();
    const currentUserId = authUser?.uid;

    const followingsData = await followService.getFollowings(currentUserId);
    return PrepareApiResponse.response({
      data: followingsData,
      message: 'Followings Data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
