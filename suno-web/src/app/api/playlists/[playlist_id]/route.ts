import { type NextRequest } from 'next/server';
import { PrepareApiResponse } from '@/shared/utils';
import * as playlistsService from '@/app/api/playlists/playlists.service';
import { IsAuthenticated } from '@/app/api/helpers';
import { HttpStatus, IPlaylistData, IUnsafeObject } from '@/shared/types';

/**
 * GET PLAYLIST DETAILS
 // #region GET - api/playlist/{playlist_id}
 * @param _request 
 * @returns 
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { playlist_id: string } },
) {
  try {
    const authUser = await IsAuthenticated(undefined, true);
    const playlistId = params.playlist_id;
    if (!playlistId) {
      throw new Error('Playlist id is required');
    }
    const isSuno = request.nextUrl.searchParams.get('source') === 'true';
    const meta = request.nextUrl.searchParams.get('meta') === 'true';

    let playlist: IPlaylistData | null;
    if (isSuno !== true) {
      const result = await playlistsService.getPlaylistDetails(
        playlistId,
        authUser?.uid,
        meta,
      );
      playlist = result ?? null;
    } else {
      const sunoPlaylistData =
        await playlistsService.getPlaylistFromSuno(playlistId);
      playlist = sunoPlaylistData;
    }

    return PrepareApiResponse.response({
      data: playlist,
      message: playlist ? 'Playlist details success' : 'Playlist not found.',
      statusCode: playlist ? HttpStatus.OK : HttpStatus?.NOT_FOUND,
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
    const authuser = await IsAuthenticated();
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
        authuser?.uid,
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

    const payload = {} as IUnsafeObject;
    if (['true', true].includes(requestBody.like_count)) {
      payload.like_count = true;
    }
    if (['false', false].includes(requestBody.like_count)) {
      payload.like_count = false;
    }
    if (['true', true].includes(requestBody.play_count)) {
      payload.play_count = true;
    }

    if (['true', true].includes(requestBody.is_public)) {
      payload.is_public = true;
    }
    if (['false', false].includes(requestBody.is_public)) {
      payload.is_public = false;
    }

    if (['true', true].includes(requestBody.is_trashed)) {
      payload.is_trashed = true;
    }
    if (['false', false].includes(requestBody.is_trashed)) {
      payload.is_trashed = false;
    }

    let authUser: IUnsafeObject<any> = {};
    if (payload?.play_count) {
      authUser = await IsAuthenticated('', true);
    } else {
      authUser = await IsAuthenticated();
    }

    const updatedPlaylist = await playlistsService.updatePlaylist(
      playlistId,
      payload,
      authUser?.uid,
    );

    return PrepareApiResponse.response({
      data: updatedPlaylist,
      message: 'Playlist updated',
    });
  } catch (error) {
    console.log('ERROR: ', error);
  }
}
