import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import * as followService from '@/app/api/user/follow.service';

// region POST - /user/follow/:{following_user_id}
export async function POST(
  _request: NextRequest,
  { params }: { params: { following_user_id: string } },
) {
  const { following_user_id } = params;
  try {
    const authUser = await IsAuthenticated();
    const currentUserId = authUser?.uid;

    if (!following_user_id) {
      throw new Error('Not Following ID Selected');
    }

    if (currentUserId === following_user_id) {
      throw new Error('You cannot follow/unfollow yourself');
    }

    const followData = await followService.followUnfollow(
      currentUserId,
      following_user_id,
    );

    return PrepareApiResponse.response({
      data: followData,
      message: 'Followed Success',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}