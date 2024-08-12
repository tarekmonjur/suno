import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import {
  EActionType,
  IApiResponseMetadata,
  ISong,
  ISongsQuery,
  ERankBy,
} from '@/shared/types';
import { generateSong } from '@/lib/suno/sunoService';
import { validateCreateSongRequest } from '@/shared/validations/validation';
import { getSunoOperationAccount } from '@/app/api/suno/suno.service';
import { updateSubscription } from '@/app/api/subscription/subscription.service';
import {
  getSongs,
  getSongsFromSuno,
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
    const search = request.nextUrl.searchParams.get('search') ?? '';
    const isPublic = request.nextUrl.searchParams.get('is_public');
    const rankBy = request.nextUrl.searchParams.get('rank_by') as ERankBy;

    let songsData: ISong[] = [];
    const metadata = {
      total: 0,
    } as IApiResponseMetadata;

    if (isSuno !== true) {
      const query: ISongsQuery = { search };
      if (isPublic) {
        query.isPublic = isPublic == 'true' ?? false;
      }
      songsData = await getSongs(query);
      metadata.total = songsData ? songsData?.length : 0;
    }

    if (isSuno === true || (metadata?.total ?? 0) < 20 || rankBy) {
      const sunoSongsData = await getSongsFromSuno({ songIds, search, rankBy });
      songsData = [...songsData, ...sunoSongsData];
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
