import { PrepareApiResponse } from '@/shared/utils';
import { IsAuthenticated } from '@/app/api/helpers';

export async function GET() {
  try {
    const userRecord = await IsAuthenticated();
    if (userRecord?.uid) {
      
    }
    return PrepareApiResponse.response({
      data: null,
      message: 'User successfully sing out',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
