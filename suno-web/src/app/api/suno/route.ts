import { syncSunoDefaultAccounts, syncSunoAccounts } from '@/lib/suno/account';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { headers } from 'next/headers';
import { AuthenticationError } from '@api/helpers';
import { validateSunoAccountRequest } from '@/shared/validations/validation';
import { addSunoAccount, getSunoAccounts } from '@/app/api/suno/suno.service';

export async function GET(request: NextRequest) {
  try {
    const secretToken = headers().get('x-secret-token');
    if (secretToken !== process.env.SECRET_TOKEN) {
      throw new AuthenticationError('Access Denied. Secret token mismatch');
    }
    const syncOption = request.nextUrl.searchParams.get('sync');
    if (syncOption === 'default') {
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

export async function POST(request: NextRequest) {
  try {
    const secretToken = headers().get('x-secret-token');
    if (secretToken !== process.env.SECRET_TOKEN) {
      throw new AuthenticationError('Access Denied. Secret token mismatch');
    }
    const payload = await request.json();
    validateSunoAccountRequest(payload);
    const result = await addSunoAccount({
      user_limit: payload?.user_limit,
      session_client: payload?.session_client,
      account_id: payload?.account_id,
    });
    return PrepareApiResponse.response({
      data: result,
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
