import { PrepareApiResponse } from '@/shared/utils';
import { type NextRequest } from 'next/server';
import { IsAuthenticated } from '@/app/api/helpers';
import {
  updateUserPassword,
  updateUsername,
  deleteUserAccount,
} from '@/app/api/user/privacy.service';
// import { IUpdateUserProfile, IUnsafeObject } from '@/shared/types';
import { validateUsernamePasswordUpdate } from '@/shared/validations';

/**
 * POST USER PRIVACY (Change Password/Useranme)
 // region POST /user/privacy
 * @param _request
 * @returns
 */
export async function POST(request: NextRequest) {
  try {
    const requestBody = await request.json();
    const { newUsername, currentPassword, newPassword } = requestBody;

    // Validate the requeest..
    validateUsernamePasswordUpdate({ newPassword, newUsername });

    // Auth Check.
    const authUser = await IsAuthenticated();

    if (newPassword) {
      await updateUserPassword(authUser.email, {
        currentPassword,
        newPassword,
      });
    }

    if (newUsername) {
      await updateUsername(authUser?.uid as string, newUsername);
    }

    return PrepareApiResponse.response({
      message: 'User and Profile Updated',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}

/**
 * DELETE USER PRIVACY (Delete Wipe all User Data)
 // region DELETE /user/privacy
 * @param _request 
 * @returns 
 */
export async function DELETE(_request: NextRequest) {
  try {
    const authUser = await IsAuthenticated();
    deleteUserAccount(authUser?.uid as string);

    return PrepareApiResponse.response({
      message: 'Account Deleted',
    });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
