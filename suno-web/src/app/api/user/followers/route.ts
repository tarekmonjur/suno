export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import * as followService from '@/app/api/user/follow.service';

/**
 // region GET - /user/followers
 * @param _request
 * @returns
 */
export async function GET(_request: NextRequest) {
  try {
    const authUser = await IsAuthenticated();
    const currentUserId = authUser?.uid;

    const followersData = await followService.getFollowers(currentUserId);
    return PrepareApiResponse.response({
      data: followersData,
      message: 'Followers Data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
  // region DELETE - /user/followers
 * @param request 
 * @returns 
 */
export async function DELETE(request: NextRequest) {
  try {
    const authUser = await IsAuthenticated();
    const currentUserId = authUser?.uid;
    const payload = await request.json();

    if (!payload?.follower_id) {
      throw new Error('Not Follower ID Selected');
    }

    if (currentUserId === payload?.follower_id) {
      throw new Error('You are not able to remove this follower');
    }

    const removeFollowerData = await followService.removeFollower(
      currentUserId,
      payload?.follower_id,
    );
    return PrepareApiResponse.response({
      data: removeFollowerData,
      message: 'Follower Removed',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
