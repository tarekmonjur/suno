import {
  syncSunoDefaultAccounts,
  syncSunoAccounts,
  getSunoAccounts,
} from '@/lib/suno/account';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { headers } from 'next/headers';
import { AuthenticationError } from '@api/helpers';

export async function GET(request: NextRequest) {
  try {
    const secretToken = headers().get('x-secret-token');
    if (secretToken !== process.env.SECRET_TOKEN) {
      throw new AuthenticationError('Access Denied. Secret token mismatch');
    }
    const syncOption = request.nextUrl.searchParams.get('sync');
    if (syncOption === 'default') {
      console.log(syncOption);
      await syncSunoDefaultAccounts();
    }
    if (syncOption === 'others') {
      await syncSunoAccounts();
    }

    const result = await getSunoAccounts();
    return PrepareApiResponse.response({
      data: result,
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
