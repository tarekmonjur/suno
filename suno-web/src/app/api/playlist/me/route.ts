import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import { getProfile } from '@/app/api/user/user.service';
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
    const profile = await getProfile(authData?.uid);
    const playlists = await playlistService.getPlaylists(profile?.uid);
    return PrepareApiResponse.response({
      data: playlists,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
