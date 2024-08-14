import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import * as playlistsService from '@/app/api/playlists/playlists.service';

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
    await playlistsService.addSongToPlaylist(playlistId, songId);

    return PrepareApiResponse.response({
      message: 'Song added to playlist successfully',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
