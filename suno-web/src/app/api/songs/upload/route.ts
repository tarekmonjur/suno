import { PrepareApiResponse } from '@/shared/utils';
import { updateSong, createSongWithFile } from '@/app/api/songs/songs.service';
import { IsAuthenticated } from '@/app/api/helpers';
import { NextRequest } from 'next/server';
import { IUnsafeObject } from '@/shared/types';
import { validateUploadSongRequest } from '@/shared/validations';

export async function POST(request: NextRequest) {
  try {
    const authUser = await IsAuthenticated();
    const contentType = request.headers.get('content-type');

    if (contentType?.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file') as File;
      const title = formData.get('title') as string;

      const payload: {
        title: string;
        audio: File;
      } = {
        title,
        audio: file,
      };

      validateUploadSongRequest(payload);

      // convert file to buffer..
      const buffer: Buffer = Buffer.from(await payload.audio.arrayBuffer());
      const songResult = await createSongWithFile(authUser?.uid, {
        title: payload.title,
        audio: buffer,
      });

      return PrepareApiResponse.response({
        data: songResult,
        message: 'Songs successfully uploaded',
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
