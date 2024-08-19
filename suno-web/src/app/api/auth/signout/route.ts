export const dynamic = 'force-dynamic';
import * as authService from '@api/auth/auth.service';
import { PrepareApiResponse } from '@/shared/utils';
import { IsAuthenticated } from '@/app/api/helpers';

export async function GET() {
  try {
    const userRecord = await IsAuthenticated();
    if (userRecord?.uid) {
      await authService.userSignOut(userRecord?.uid);
    }
    return PrepareApiResponse.response({
      data: null,
      message: 'User signed out successfully',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
