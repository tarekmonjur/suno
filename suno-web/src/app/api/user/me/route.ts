export const dynamic = 'force-dynamic';
import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import {
  getProfileWithSongs,
  updateProfileWithFile,
} from '@/app/api/user/user.service';
import { IUpdateUserProfile, IUnsafeObject } from '@/shared/types';
import { validateProfileUpdateRequest } from '@/shared/validations';

/**
 * GET USER PROFILE
 // region GET - /user
 * @param _request 
 * @returns 
 */
export async function GET(_request: NextRequest) {
  try {
    const authData = await IsAuthenticated();
    const profile = await getProfileWithSongs(authData?.uid);
    return PrepareApiResponse.response({
      data: profile,
      message: 'User data',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
 * UPDATE USER PROFILE
 // region PUT - /user
 * @param request 
 * @returns 
 */
export async function PUT(request: NextRequest) {
  try {
    const authUser = await IsAuthenticated();
    const authUserID = authUser?.uid;
    const contentType = request.headers.get('content-type');

    if (contentType?.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file') as File | null;
      const displayName = formData.get('displayName') as string | null;
      const description = formData.get('description') as string | null;

      const requestBody: IUpdateUserProfile = {
        displayName,
        description,
      };

      // Validate the request body..
      validateProfileUpdateRequest(requestBody as unknown as IUnsafeObject);

      let buffer: Buffer | undefined;

      if (file && file instanceof File) {
        // Convert the file to Buffer..
        buffer = Buffer.from(await file.arrayBuffer());
        requestBody.image = buffer;
      }

      const updatedProfile = await updateProfileWithFile(
        authUserID,
        requestBody,
      );

      return PrepareApiResponse.response({
        data: updatedProfile,
        message: 'Profile Updated',
      });
    } else {
      throw new Error('Invalid content-type');
    }
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
