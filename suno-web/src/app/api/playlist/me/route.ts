import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import * as playlistService from '@/app/api/playlist/playlist.service';

/**
 * GET PLAYLIST
 // #region GET - api/playlist/me
 * @param _request 
 * @returns 
 */
export async function GET(_request: NextRequest) {
  try {
    const authData = await IsAuthenticated();
    const playlists = await playlistService.getPlaylists(authData?.uid);
    return PrepareApiResponse.response({
      data: playlists,
      message: 'Playlist data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
