import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { generateLyrics } from '@/lib/suno/sunoService';
import { EActionType } from '@/shared/types';
import { validateCreateLyricsRequest } from '@/shared/validations/validation';
import { getSunoOperationAccount } from '@/app/api/suno/suno.service';

export async function POST(request: NextRequest) {
  try {
    const userSession = await IsAuthenticated();
    const payload = await request.json();
    validateCreateLyricsRequest(payload);
    const sunoAccount = await getSunoOperationAccount(
      userSession?.uid,
      EActionType.LYRICS,
    );
    const result = await generateLyrics(sunoAccount, {
      prompt: payload?.prompt,
    });

    return PrepareApiResponse.response({
      data: result,
      message: 'Generate lyrics request success',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
