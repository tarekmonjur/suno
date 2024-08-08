import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { EActionType, ISong } from '@/shared/types';
import {
  generateSong,
  getGeneratedSongs,
  getSunoSongs,
} from '@/lib/suno/sunoService';
import { validateCreateSongRequest } from '@/shared/validations/validation';
import { getSunoOperationAccount } from '@/app/api/suno/suno.service';
import { updateSubscription } from '@/app/api/subscription/subscription.service';
import { createSong } from '@/app/api/songs/songs.service';

export async function POST(request: NextRequest) {
  try {
    const userSession = await IsAuthenticated();
    const payload = await request.json();
    validateCreateSongRequest(payload);
    const sunoAccount = await getSunoOperationAccount(
      userSession?.uid,
      EActionType.SONG,
    );
    const result = await generateSong(sunoAccount, payload);
    await updateSubscription(
      { uid: userSession?.uid },
      { job: true, song: result.length },
    );
    const songIds = await createSong(
      userSession?.uid,
      result as unknown as ISong[],
    );
    return PrepareApiResponse.response({
      data: songIds.join(','),
      message: 'Generate song request success',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

export async function GET(request: NextRequest) {
  try {
    const ids = request.nextUrl.searchParams.get('song_ids');
    const songIds: string[] = ids ? ids.split(',') : [];
    const isSuno = Boolean(request.nextUrl.searchParams.get('is_source'));
    const isSatusCheck = Boolean(
      request.nextUrl.searchParams.get('status_check'),
    );

    let results;
    if (isSuno) {
      const userSession = await IsAuthenticated();
      const sunoAccount = await getSunoOperationAccount(
        userSession?.uid,
        EActionType.SONG,
      );
      if (isSatusCheck) {
        const response = await getGeneratedSongs(sunoAccount, songIds);
        // udpate songs
        await updateSubscription({ uid: userSession?.uid }, { job: false });
      } else {
        results = await getSunoSongs(sunoAccount, songIds);
      }
    } else {
      // do here own songs
    }

    return PrepareApiResponse.response({
      data: results,
      message: 'Get songs success',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
