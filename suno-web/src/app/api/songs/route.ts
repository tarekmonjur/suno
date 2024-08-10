import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { EActionType, IApiResponseMetadata, ISong } from '@/shared/types';
import { generateSong, getSunoSongs } from '@/lib/suno/sunoService';
import { validateCreateSongRequest } from '@/shared/validations/validation';
import {
  getSunoAccount,
  getSunoOperationAccount,
} from '@/app/api/suno/suno.service';
import { updateSubscription } from '@/app/api/subscription/subscription.service';
import {
  getSongs,
  prepareSunoSongs,
  upsertSunoSongs,
} from '@/app/api/songs/songs.service';

export async function POST(request: NextRequest) {
  try {
    const userSession = await IsAuthenticated();
    const payload = await request.json();
    validateCreateSongRequest(payload);
    const sunoAccount = await getSunoOperationAccount(
      userSession?.uid,
      EActionType.SONG_CREATE,
    );
    const result = await generateSong(sunoAccount, payload);
    await updateSubscription(
      { uid: userSession?.uid, lastSunoAccountID: sunoAccount?.account_id },
      { job: true, song: result.length },
    );
    const { ids: songIds, data } = await upsertSunoSongs(
      userSession?.uid,
      result,
    );

    return PrepareApiResponse.response({
      metadata: {
        total: data?.length,
        ids: songIds.join(','),
      },
      data: data,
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
    const isSuno = request.nextUrl.searchParams.get('source') === 'true';

    let songsData: ISong[];
    const metadata = {} as IApiResponseMetadata;
    if (isSuno === true) {
      const sunoAccount = await getSunoAccount();
      const sunoSongs = await getSunoSongs(sunoAccount, songIds);
      songsData = prepareSunoSongs(sunoSongs);
      metadata.total = songsData ? songsData?.length : 0;
    } else {
      songsData = await getSongs({
        isPublic: true,
      });
      metadata.total = songsData ? songsData?.length : 0;
    }

    return PrepareApiResponse.response({
      metadata,
      data: songsData,
      message: 'Get songs data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
