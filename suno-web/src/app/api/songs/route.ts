import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';

export async function POST(request: NextRequest) {
  try {
    await IsAuthenticated();
    //prompt
    const payload = await request.json();
    console.log();
    return PrepareApiResponse.response({
      data: [],
      message: 'Generated Lyrics',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
