import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { getProfile } from '../user/user.service';
import {
  ERankBy,
  IApiResponseMetadata,
  IPlaylist,
  IPlaylistData,
  ISongsQuery,
} from '@/shared/types';
import * as playlistsService from '@/app/api/playlists/playlists.service';
import { v7 as uuidv7 } from 'uuid';

/**
 * PLAYLIST CREATE
 // #region POST - api/playlists
 * @param request 
 * @returns 
 */
export async function POST(request: NextRequest) {
  try {
    const authData = await IsAuthenticated();
    const requestBody = await request.json();
    const profile = await getProfile(authData?.uid);
    const uid = uuidv7();
    const playlistData: IPlaylistData = playlistsService.preparePlaylistData(
      {} as any,
      {
        id: uid,
        name: requestBody?.name ?? 'Untitled',
      } as IPlaylist,
      profile,
    );

    const playlist = await playlistsService.createPlaylist(playlistData);

    return PrepareApiResponse.response({
      data: playlist,
      message: 'Playlist created',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
 * GET PLAYLIST DATA
 // #region GET - api/playlists
 * @param _request 
 * @returns 
 */
export async function GET(request: NextRequest) {
  try {
    const isSuno = request.nextUrl.searchParams.get('source') === 'true';
    const search = request.nextUrl.searchParams.get('search') ?? '';
    const isPublic = request.nextUrl.searchParams.get('is_public');
    const isPopular = request.nextUrl.searchParams.get('is_popular');
    const isRecent = request.nextUrl.searchParams.get('is_recent');
    const rankBy = request.nextUrl.searchParams.get('rank_by') as ERankBy;
    const perPage = +(
      request.nextUrl.searchParams.get('per_page') ?? 20
    ) as number;

    let playlistData: any[] = [];
    const metadata = {
      total: 0,
      perPage,
    } as IApiResponseMetadata;

    if (isSuno !== true) {
      const query: ISongsQuery = {
        search,
        isTrashed: false,
      };
      if (isPublic) {
        query.isPublic = isPublic == 'true' ? true : false;
      }
      if (isPopular) {
        query.isPopular = isPopular == 'true' ? true : false;
      }
      if (isRecent) {
        query.isRecent = isRecent == 'true' ? true : false;
      }
      if (perPage) {
        query.limit = perPage;
      }
      playlistData = await playlistsService.getPlaylistsWithSongs(query);
      metadata.total = playlistData ? playlistData?.length : 0;
    }

    if (isSuno === true || (metadata?.total ?? 0) < perPage || rankBy) {
      const sunoPlaylistData = await playlistsService.getPlaylistsFromSuno({
        search,
        rankBy,
      });
      playlistData = [...playlistData, ...sunoPlaylistData];
      metadata.total = playlistData ? playlistData?.length : 0;
    }

    return PrepareApiResponse.response({
      metadata,
      data: playlistData,
      message: 'Get playlist list',
    });
  } catch (error) {
    console.log('ERROR: ', error);
  }
}
