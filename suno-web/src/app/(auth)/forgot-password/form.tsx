'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Input } from '@/components/form';
import { getFormData } from '@/shared/utils/helpers.util';
import { validateForgotPasswordRequest } from '@/shared/validations';
import { IUnsafeObject } from '@/shared/types';
import { toast } from 'react-toastify';
import {
  authAction,
  authLoadingSelector,
  authResultSelector,
  useAppDispatch,
} from '@/store';
import { authSendForgotPasswordEmail } from '@/store/actions';
import { useSelector } from 'react-redux';
import { Button } from '@/components/common';
import { useRouter } from 'next/navigation';
import { ValidationError } from '@/shared/validations';

export default function ForgotPasswordForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const authResult = useSelector(authResultSelector);
  const authLoading = useSelector(authLoadingSelector);
  const [formData, setFormData] = useState<IUnsafeObject<any>>({
    valid: true,
    error: authResult?.data ?? {},
    message: authResult?.message ?? null,
  });

  const handleSubmit = async (event: FormEvent) => {
    try {
      event.preventDefault();
      const { data } = getFormData(event);
      validateForgotPasswordRequest(data as IUnsafeObject);
      dispatch(authSendForgotPasswordEmail(data?.email as string));
    } catch (error) {
      if (error instanceof ValidationError) {
        setFormData({
          valid: false,
          error: error?.format,
          message: error?.message,
        });
        toast.error(error?.message, {});
      } else {
        const { message } = error as unknown as IUnsafeObject<any>;
        setFormData({
          valid: false,
          error: {},
          message,
        });
        toast.error(message);
      }
    }
  };

  useEffect(() => {
    if (authResult) {
      if (authResult?.success) {
        setFormData({
          valid: true,
          error: {},
          message: authResult.message,
        });
        toast(authResult?.message as string);
        authResult?.redirectTo && router.push(authResult?.redirectTo as string);
      } else {
        setFormData({
          valid: false,
          error: authResult?.data,
          message: authResult.message,
        });
        toast.error(authResult?.message as string);
      }
      dispatch(authAction.reset({ result: true }));
    }
  }, [authResult]);

  console.log('authSendForgotPasswordEmail');

  return (
    <>
      <form className="space-y-2" onSubmit={handleSubmit}>
        <div className="mt-16">
          <p className={formData?.valid ? 'text-green-500' : 'text-red-500'}>
            {formData?.message}
          </p>
          <div className="min-h-14">
            <Input
              type="email"
              name="email"
              placeholder="Enter Your Mail"
              error={formData?.error?.email}
            />
          </div>
        </div>
        <Button
          type="submit"
          disabled={authLoading}
          title="Send Email"
          loading={authLoading}
        />
      </form>
    </>
  );
}
