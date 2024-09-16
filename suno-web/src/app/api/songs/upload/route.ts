import { PrepareApiResponse } from '@/shared/utils';
import { createSongWithFile } from '@/app/api/songs/songs.service';
import { IsAuthenticated } from '@/app/api/helpers';
import { NextRequest } from 'next/server';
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
