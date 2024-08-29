export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import * as followService from '@/app/api/user/follow.service';
import { validateFollowRequest } from '@/shared/validations';

// region POST - /user/follow
export async function POST(request: NextRequest) {
  try {
    const authUser = await IsAuthenticated();
    const authUserId = authUser?.uid;
    const payload = await request.json();
    validateFollowRequest(payload);

    if (authUserId !== payload?.follower_id) {
      throw new Error('You are not able to follow/unfollow Your-Self');
    }

    if (!payload?.following_id) {
      throw new Error('Not Following ID Selected');
    }

    if (
      payload?.follower_id === payload?.following_id ||
      authUser?.uid === payload?.following_id
    ) {
      throw new Error('You cannot follow/unfollow yourself');
    }

    const followData = await followService.followUnfollow(
      payload?.follower_id,
      payload?.following_id,
      payload?.follow,
    );

    return PrepareApiResponse.response({
      data: followData,
      message: 'Followed Success',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
