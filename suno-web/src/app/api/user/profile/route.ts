export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { headers } from 'next/headers';
import { IsAuthenticated } from '@/app/api/helpers';

export async function GET(
  request: NextRequest,
  { params }: { params: { uid: string } },
) {
  try {
    await IsAuthenticated();
    const searchParams = request.nextUrl.searchParams;
    console.log(
      params,
      searchParams,
      headers().get('authorization-access-token'),
      headers().get('authorization'),
    );
    return PrepareApiResponse.response({
      data: null,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
