export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { IsAuthenticated } from '@/app/api/helpers';
import { prepareAuthResponse } from '@/app/api/auth/auth.service';

export async function GET() {
  try {
    const userRecord = await IsAuthenticated();
    const user = prepareAuthResponse(userRecord);
    return PrepareApiResponse.response({
      data: user,
      message: 'User token verified success.',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
