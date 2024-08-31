import { PrepareApiResponse } from '@/shared/utils';
import {
  getSongDetails,
  updateSongWithFile,
  updateSong,
  getSongsFromSuno,
} from '@/app/api/songs/songs.service';
import { IsAuthenticated } from '@/app/api/helpers';
import { NextRequest } from 'next/server';
import { HttpStatus, IUnsafeObject } from '@/shared/types';
import { validateUpdateSongRequest } from '@/shared/validations';

export async function GET(
  request: NextRequest,
  { params }: { params: { song_id: string } },
) {
  try {
    const authUser = await IsAuthenticated(undefined, true);
    const isSuno = request.nextUrl.searchParams.get('source') === 'true';
    const search = request.nextUrl.searchParams.get('title') as string;
    const songId = params?.song_id;
    if (!songId) {
      throw new Error('Song id is required');
    }

    let song;
    if (isSuno && search) {
      const sunoSongs = await getSongsFromSuno({ search });
      if (Array.isArray(sunoSongs) && sunoSongs.length) {
        song = sunoSongs[0];
      }
    } else {
      song = await getSongDetails(songId, authUser?.uid as string);
    }

    return PrepareApiResponse.response({
      data: song,
      message: song ? 'Song details success' : 'Song not found.',
      statusCode: song ? HttpStatus.OK : HttpStatus?.NOT_FOUND,
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { song_id: string } },
) {
  try {
    const authUser = await IsAuthenticated();
    const songId = params.song_id;
    const contentType = request.headers.get('content-type');

    if (contentType?.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file') as File | null;
      const title = formData.get('title') as string;
      const description = formData.get('description') as string;

      let payload: {
        title?: string;
        metadata?: {
          gpt_description_prompt?: string;
        };
        image?: Buffer;
      } = {
        title,
      };

      if (description) {
        payload = {
          ...payload,
          metadata: {
            gpt_description_prompt: description,
          },
        };
      }

      validateUpdateSongRequest(payload);

      let buffer: Buffer | undefined;
      if (file && file instanceof File) {
        // convert file to buffer..
        buffer = Buffer.from(await file.arrayBuffer());
        payload.image = buffer;
      }

      const songResult = await updateSongWithFile(
        songId,
        payload,
        authUser?.uid,
      );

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
export async function PATCH(
  request: Request,
  { params }: { params: { song_id: string } },
) {
  try {
    const songId = params.song_id;
    const requestPayload = await request.json();

    const payload = {} as IUnsafeObject;
    if (['true', true].includes(requestPayload.like_count)) {
      payload.like_count = true;
    }
    if (['false', false].includes(requestPayload.like_count)) {
      payload.like_count = false;
    }
    if (['true', true].includes(requestPayload.play_count)) {
      payload.play_count = true;
    }

    if (['true', true].includes(requestPayload.is_public)) {
      payload.is_public = true;
    }
    if (['false', false].includes(requestPayload.is_public)) {
      payload.is_public = false;
    }

    if (['true', true].includes(requestPayload.is_trashed)) {
      payload.is_trashed = true;
    }
    if (['false', false].includes(requestPayload.is_trashed)) {
      payload.is_trashed = false;
    }

    let authUser: IUnsafeObject<any> = {};
    if (payload?.play_count) {
      authUser = await IsAuthenticated('', true);
    } else {
      authUser = await IsAuthenticated();
    }

    const songResult = await updateSong(songId, payload, authUser?.uid);
    return PrepareApiResponse.response({
      data: songResult,
      message: 'Songs successfully updated',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
