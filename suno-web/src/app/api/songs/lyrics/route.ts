import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { generateLyrics } from '@/lib/suno/sunoService';
import { EActionType } from '@/shared/types';
import { validateCreateLyricsRequest } from '@/shared/validations';
import { getSunoOperationAccount } from '@/app/api/suno/suno.service';

export async function POST(request: NextRequest) {
  try {
    const userSession = await IsAuthenticated();
    const payload = await request.json();
    await validateCreateLyricsRequest(payload);
    const sunoAccount = await getSunoOperationAccount(
      userSession?.uid,
      EActionType.SONG,
    );
    await generateLyrics(sunoAccount?.session_client, {
      prompt: payload?.prompt,
    });
    return PrepareApiResponse.response({
      data: {
        title: 'asd fsdaf sadf sadfasd fasdf sadf',
        description: sunoAccount?.session_client,
      },
      message: 'Generated Lyrics',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
