export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { getSubscription } from '@/app/api/subscription/subscription.service';
import { IsAuthenticated } from '@/app/api/helpers';

export async function GET(_request: NextRequest) {
  try {
    const userSession = await IsAuthenticated();
    const subscription = await getSubscription(userSession?.uid);
    return PrepareApiResponse.response({
      data: subscription,
      message: 'User subscription details',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
