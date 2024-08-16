import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import * as playlistsService from '@/app/api/playlists/playlists.service';
import { IPlaylistData } from '@/shared/types';

/**
 * GET PLAYLIST
 // #region GET - api/playlist/me
 * @param _request 
 * @returns 
 */
export async function GET(request: NextRequest) {
  try {
    const authData = await IsAuthenticated();
    const sortBy = request.nextUrl.searchParams.get('sort_by') as string;

    console.log('THE SORT BY THINGS HERE -- ', sortBy);
    let playlists: IPlaylistData[] = [];

    if (sortBy) {
      playlists = await playlistsService.getPlaylists(authData?.uid, sortBy);
    }
    return PrepareApiResponse.response({
      data: playlists,
      message: 'Playlist data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
