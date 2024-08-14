import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import * as playlistsService from '@/app/api/playlists/playlists.service';

/**
 * REMOVE SONG FROM PLAYLIST
 // #region DELETE - api/playlists/remove-song/{playlist_id}
 * @param _request
 * @param param1
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { playlist_id: string } },
) {
  try {
    await IsAuthenticated();
    const playlistId = params.playlist_id;
    const { songId } = await request.json();

    // Removing song from playlist
    await playlistsService.removeSongFromPlaylist(playlistId, songId);

    return PrepareApiResponse.response({
      message: 'Song added to playlist successfully',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
