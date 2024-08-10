import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import * as playlistService from '@/app/api/playlist/playlist.service';

/**
 * ADD SONGS TO PLAYLIST
 // #region POST - api/playlist/add-song/{playlist_id}
 * @param _request
 * @param param1
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { playlist_id: string } },
) {
  try {
    await IsAuthenticated();
    const playlistId = params.playlist_id;
    const { songId } = await request.json();

    // Adding song to own playlist
    await playlistService.addSongToPlaylist(playlistId, songId);

    return PrepareApiResponse.response({
      message: 'Song added to playlist successfully',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
