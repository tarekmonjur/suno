export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { EActionType, ISong } from '@/shared/types';
import { getGeneratedSongs } from '@/lib/suno/sunoService';
import { getSunoOperationAccount } from '@/app/api/suno/suno.service';
import { updateSubscription } from '@/app/api/subscription/subscription.service';
import { getSongs, upsertSunoSongs } from '@/app/api/songs/songs.service';
import { Suno } from '@/lib/suno/types/Suno';

export async function GET(request: NextRequest) {
  try {
    const ids = request.nextUrl.searchParams.get('song_ids');
    const songIds: string[] = ids ? ids.split(',') : [];
    const isSync = request.nextUrl.searchParams.get('sync') === 'true';
    const isRecent = request.nextUrl.searchParams.get('recent') === 'true';
    const isLIke = request.nextUrl.searchParams.get('is_like') === 'true';
    const perPage = request.nextUrl.searchParams.get('per_page');
    let songsData: ISong[];
    const userSession = await IsAuthenticated();

    if (isSync === true && songIds) {
      const sunoAccount = await getSunoOperationAccount(
        userSession?.uid,
        EActionType.SONG,
      );
      const response = await getGeneratedSongs(sunoAccount, songIds);
      const { data } = await upsertSunoSongs(
        userSession?.uid,
        response as Suno.TClip[],
      );
      songsData = data;

      await updateSubscription({ uid: userSession?.uid }, { job: false });
    } else {
      songsData = await getSongs({
        userId: userSession?.uid,
        isRecent: isRecent,
        isTrashed: false,
        limit: perPage ? +perPage : 0,
        isLike: isLIke ? true : false,
      });
    }

    return PrepareApiResponse.response({
      metadata: {
        total: songsData?.length,
      },
      data: songsData,
      message: 'Get songs data',
    });
  } catch (error) {
    console.error('get songs error:', error);
    return PrepareApiResponse.errorsResponse(error);
  }
}
