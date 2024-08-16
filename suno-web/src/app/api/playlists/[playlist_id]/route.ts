import { type NextRequest } from 'next/server';
import { PrepareApiResponse } from '@/shared/utils';
import * as playlistsService from '@/app/api/playlists/playlists.service';
import { IsAuthenticated } from '@/app/api/helpers';
import { HttpStatus } from '@/shared/types';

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
    const authUser = await IsAuthenticated();
    const playlistId = params.playlist_id;
    const playlistDetails = await playlistsService.getPlaylistDetails(
      playlistId,
      authUser?.uid,
    );

    return PrepareApiResponse.response({
      data: playlistDetails,
      message: playlistDetails
        ? 'Playlist details success'
        : 'Playlist not found.',
      statusCode: playlistDetails ? HttpStatus.OK : HttpStatus?.NOT_FOUND,
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
 * UPDATE PLAYLIST WITH FILE
 // #region PUT - api/playlist
 * @param _request 
 * @returns 
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { playlist_id: string } },
) {
  try {
    await IsAuthenticated();
    const playlistId = params.playlist_id;
    const contentType = request.headers.get('content-type');

    if (contentType?.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file') as File | null;
      const name = formData.get('name') as string;
      const description = formData.get('description') as string;

      const requestBody: {
        name?: string;
        description?: string;
        image?: Buffer;
      } = {
        name,
        description,
      };
      let buffer: Buffer | undefined;

      if (file && file instanceof File) {
        // convert file to buffer..
        buffer = Buffer.from(await file.arrayBuffer());
        requestBody.image = buffer;
      }

      const updatedPlaylist = await playlistsService.updatePlaylistWithFile(
        playlistId,
        requestBody,
      );

      return PrepareApiResponse.response({
        data: updatedPlaylist,
        message: 'Playlist updated',
      });
    } else {
      throw new Error('Invalid content-type');
    }
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
 * UPDATE PLAYLIST DATA
 // #region PATCH - api/playlist
 * @param _request 
 * @returns 
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { playlist_id: string } },
) {
  try {
    await IsAuthenticated();
    const requestBody = await request.json();
    const playlistId = params.playlist_id;

    const updatedPlaylist = await playlistsService.updatePlaylist(
      playlistId,
      requestBody,
    );

    return PrepareApiResponse.response({
      data: updatedPlaylist,
      message: 'Playlist updated',
    });
  } catch (error) {
    console.log('ERROR: ', error);
  }
}
