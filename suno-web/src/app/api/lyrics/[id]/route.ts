import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { getLyrics } from '@/lib/suno/sunoService';
import { EActionType } from '@/shared/types';
import { ValidationError } from '@/shared/validations';
import { getSunoOperationAccount } from '@/app/api/suno/suno.service';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const userSession = await IsAuthenticated();
    const id = params?.id as string;
    if (!id) {
      throw new ValidationError(Error('Lyrics id is required'));
    }

    const sunoAccount = await getSunoOperationAccount(
      userSession?.uid,
      EActionType.OTHER,
    );
    const result = await getLyrics(sunoAccount?.session_client, id);

    return PrepareApiResponse.response({
      data: result,
      message: 'Generated Lyrics',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
