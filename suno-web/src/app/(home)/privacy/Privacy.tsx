'use client';
import { MainContainerWrapper, ScrollWrapper } from '@/components/wrapper';
import React, { useState } from 'react';
import {
  useUpdateUsernameOrPasswordMutation,
  useDeleteUserAccountMutation,
  authAction,
  useAppDispatch
} from '@/store';
import { Loading } from '@/components/common';
import ConfirmationModal from '@/components/widgets/ConfirmationModal';
import { authSignout } from '@/store/actions';
import { toast } from 'react-toastify';
import router from 'next/router';

const PrivacyPage: React.FC = () => {
  const [updatePassword, updatePasswordResult] =
    useUpdateUsernameOrPasswordMutation();
  const [updateUsername, updateUsernameResult] =
    useUpdateUsernameOrPasswordMutation();
  const [deleteAccount, deleteAccountResult] = useDeleteUserAccountMutation();
  const [changePasswordFormData, setChangePasswordFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
    confirmNewPasswordError: '',
  });
  const [changeUsernameFormData, setUsernameFormData] = useState({
    username: '',
    usernameError: '',
  });
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const dispatch = useAppDispatch();

  const handleChangePasswordForm = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;
    setChangePasswordFormData((prevData) => ({
      ...prevData,
      [name]: value,
      confirmNewPasswordError: '',
    }));
  };

  const handleChangeUsernameForm = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;
    setUsernameFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdatePassword = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    // Check the retype or confirm password matching
    if (
      changePasswordFormData.newPassword !==
      changePasswordFormData.confirmNewPassword
    ) {
      setChangePasswordFormData((prevData) => ({
        ...prevData,
        confirmNewPasswordError: 'Passwords do not match',
      }));
      return;
    }

    // Call the API to update the password..
    await updatePassword({
      currentPassword: changePasswordFormData.currentPassword,
      newPassword: changePasswordFormData.newPassword,
    });

    setChangePasswordFormData({
      currentPassword: '',
      newPassword: '',
      confirmNewPassword: '',
      confirmNewPasswordError: '',
    });
  };

  const handleUpdateUsername = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    // Call the API to update the password..
    await updateUsername({
      newUsername: changeUsernameFormData.username,
    });

    setUsernameFormData({
      username: '',
      usernameError: '',
    });
  };

  const handleSingOut = async () => {
    try {
      const result = await dispatch(authSignout()).unwrap();
      if (result?.success) {
        toast(result?.message as string);
        dispatch(authAction.reset({ result: true }));
        router.push('/');
      } else {
        toast.error(result?.message as string);
      }
    } catch (error) {
      const { message } = error as unknown as any;
      toast.error(message as string);
    }
  };

  const handleDeleteAccount = async () => {
    await deleteAccount({});
    window.location.reload();
    handleSingOut();
    setOpenDeleteModal(false);
  };

  return (
    <MainContainerWrapper>
      <ConfirmationModal
        title="Account Delete"
        description="Are you sure you want to delete this"
        confirmBtnText="Delete Account"
        isOpen={openDeleteModal}
        onClose={() => setOpenDeleteModal(false)}
        onConfirm={handleDeleteAccount}
        itemName="Account"
        isLoading={deleteAccountResult?.isLoading}
      />

      <ScrollWrapper className="min-h-[100%]">
        <div className="p-4 md:p-6">
          {/* Container for Change Password and Change Username */}
          <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Change Password Section */}
            <section className="md:border-r md:border-gray-300 md:pr-8">
              <h1 className="mb-4 text-xl font-bold text-gray-800 md:text-2xl">
                Change Password
              </h1>
              <form className="space-y-4" onSubmit={handleUpdatePassword}>
                <div className="flex flex-col">
                  <label
                    htmlFor="current-password"
                    className="mb-2 text-gray-600"
                  >
                    Current Password
                  </label>
                  <input
                    id="current-password"
                    type="password"
                    className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your current password"
                    name="currentPassword"
                    value={changePasswordFormData.currentPassword}
                    onChange={handleChangePasswordForm}
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="new-password" className="mb-2 text-gray-600">
                    New Password
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your new password"
                    name="newPassword"
                    value={changePasswordFormData.newPassword}
                    onChange={handleChangePasswordForm}
                    required
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="confirm-new-password"
                    className="mb-2 text-gray-600"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="confirm-new-password"
                    type="password"
                    className={`rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${changePasswordFormData.confirmNewPasswordError ? 'border-red-500' : ''}`}
                    placeholder="Enter your new password again"
                    name="confirmNewPassword"
                    value={changePasswordFormData.confirmNewPassword}
                    onChange={handleChangePasswordForm}
                    required
                  />

                  {changePasswordFormData.confirmNewPasswordError && (
                    <p className="text-sm text-red-500">
                      {changePasswordFormData.confirmNewPasswordError}
                    </p>
                  )}
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full rounded-md bg-blue-500 px-4 py-2 text-white transition duration-300 hover:bg-blue-600 md:w-auto"
                    disabled={updatePasswordResult?.isLoading}
                  >
                    {updatePasswordResult?.isLoading ? (
                      <>
                        <Loading type="btn" size={6} /> {'Change Password'}
                      </>
                    ) : (
                      'Change Password'
                    )}
                  </button>
                </div>
              </form>
            </section>

            {/* Change Username Section */}
            <section className="md:pl-8">
              <h1 className="mb-4 text-xl font-bold text-gray-800 md:text-2xl">
                Change Username
              </h1>
              <form className="space-y-4" onSubmit={handleUpdateUsername}>
                <div className="flex flex-col">
                  <label htmlFor="username" className="mb-2 text-gray-600">
                    New Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your new username"
                    name="username"
                    value={changeUsernameFormData.username}
                    onChange={handleChangeUsernameForm}
                    required
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full rounded-md bg-blue-500 px-4 py-2 text-white transition duration-300 hover:bg-blue-600 md:w-auto"
                    disabled={updateUsernameResult?.isLoading}
                  >
                    {updateUsernameResult?.isLoading ? (
                      <>
                        <Loading type="btn" size={6} /> {'Change Username'}
                      </>
                    ) : (
                      'Change Username'
                    )}
                  </button>
                </div>
              </form>
            </section>
          </div>

          {/* Delete Account Section */}
          <section>
            <h1 className="mb-4 text-xl font-bold text-red-600 md:text-2xl">
              Delete My Account
            </h1>
            <div className="max-w-sm rounded-md bg-red-100 p-4">
              <p className="mb-4 text-gray-700">
                If you delete your account, your data will be permanently
                removed and cannot be recovered.
              </p>
              <button
                className="w-full rounded-md bg-red-500 px-4 py-2 text-white transition duration-300 hover:bg-red-600 md:w-auto"
                onClick={() => setOpenDeleteModal(true)}
              >
                Delete Account
              </button>
            </div>
          </section>
        </div>
      </ScrollWrapper>
    </MainContainerWrapper>
  );
};
export default PrivacyPage;
function dispatch(arg0: any) {
  throw new Error('Function not implemented.');
}
