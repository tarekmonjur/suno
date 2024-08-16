import { PrepareApiResponse } from '@/shared/utils';
import {
  getSongDetails,
  updateSongWithFile,
  updateSong,
} from '@/app/api/songs/songs.service';
import { IsAuthenticated } from '@/app/api/helpers';
import { NextRequest } from 'next/server';
import { HttpStatus } from '@/shared/types';

export async function GET(
  _request: NextRequest,
  { params }: { params: { song_id: string } },
) {
  try {
    const authUser = await IsAuthenticated(undefined, true);
    const songId = params?.song_id;
    if (!songId) {
      throw new Error('Song id is required');
    }

    const song = await getSongDetails(songId, authUser?.uid as string);
    return PrepareApiResponse.response({
      data: song,
      message: song ? 'Song details success' : 'Song not found.',
      statusCode: song ? HttpStatus.OK : HttpStatus?.NOT_FOUND,
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { song_id: string } },
) {
  try {
    await IsAuthenticated();
    const songId = params.song_id;
    const contentType = request.headers.get('content-type');

    if (contentType?.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file') as File | null;
      const title = formData.get('title') as string;
      const isPublic = formData.get('is_public') as string | boolean;

      const payload: {
        title?: string;
        image?: Buffer;
        is_public?: boolean | string;
      } = {
        title,
      };

      let buffer: Buffer | undefined;
      if (file && file instanceof File) {
        // convert file to buffer..
        buffer = Buffer.from(await file.arrayBuffer());
        payload.image = buffer;
      }

      if (['true', true].includes(isPublic)) {
        payload.is_public = true;
      }
      if (['false', false].includes(isPublic)) {
        payload.is_public = false;
      }

      const songResult = await updateSongWithFile(songId, payload);

      return PrepareApiResponse.response({
        data: songResult,
        message: 'Songs successfully updated',
      });
    } else {
      throw new Error('Invalid content-type');
    }
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
 * PUT - UPDATE SONG DATA, (Move to Trash, Restore)
 // #region PUT - /songs/{song_id}
 * @param request
 * @param param1
 * @returns
 */
export async function PUT(
  request: Request,
  { params }: { params: { song_id: string } },
) {
  try {
    await IsAuthenticated();
    const songId = params.song_id;
    const payload = await request.json();
    const songResult = await updateSong(songId, payload);
    return PrepareApiResponse.response({
      data: songResult,
      message: 'Songs successfully updated',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
