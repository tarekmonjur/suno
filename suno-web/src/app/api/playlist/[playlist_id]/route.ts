import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
// import { IsAuthenticated } from '@/app/api/helpers';
import * as playlistService from '@/app/api/playlist/playlist.service';

/**
 * GET PLAYLIST DETAILS
 // #region GET - api/playlist/{playlist_id}
 * @param _request 
 * @returns 
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: { playlist_id: string } },
) {
  try {
    // await IsAuthenticated();
    const playlistId = params.playlist_id;
    const playlistDetails =
      await playlistService.getPlaylistDetails(playlistId);

    return PrepareApiResponse.response({
      data: playlistDetails,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
