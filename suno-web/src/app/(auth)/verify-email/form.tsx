'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { Input } from '@/components/form';
import { getFormData } from '@/shared/utils/helpers.util';
import { validateVerifyEmailRequest } from '@/shared/validations';
import { IUnsafeObject } from '@/shared/types';
import { toast } from 'react-toastify';
import {
  authAction,
  authLoadingSelector,
  authResultSelector,
  useAppDispatch,
} from '@/store';
import { authSendVerifyEmail, authVerifyEmail } from '@/store/actions';
import { useSelector } from 'react-redux';
import { Button, Loading } from '@/components/common';

import { ValidationError } from '@/shared/validations';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordForm({
  searchParams,
}: {
  [key: string]: any;
}) {
  const router = useRouter();
  const stateCode = searchParams?.state || '';
  const dispatch = useAppDispatch();
  const authResult = useSelector(authResultSelector);
  const authLoading = useSelector(authLoadingSelector);
  const [formData, setFormData] = useState<IUnsafeObject<any>>({
    valid: true,
    error: authResult?.data ?? {},
    message: authResult?.message ?? null,
  });
  const codeRef = useRef<any>(stateCode);

  const handleSubmit = async (event: FormEvent) => {
    try {
      event.preventDefault();
      if (stateCode) {
        router.replace('verify-email');
      }
      const { data } = getFormData(event);
      validateVerifyEmailRequest(data as IUnsafeObject);
      dispatch(authSendVerifyEmail(data));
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

    if (stateCode && !authResult && codeRef.current) {
      const verifyEmail = async () => {
        codeRef.current = null;
        await dispatch(authVerifyEmail({ state: stateCode }));
      };
      verifyEmail();
    }
  }, [authResult]);

  if (stateCode) {
    return (
      <>
        <h2 className="mt-[15%] flex justify-center text-4xl font-medium text-neutral-950">
          Verifying Your Email
        </h2>

        {authLoading ? (
          <div className="flex flex-col items-center justify-center">
            <p className="mt-2 text-center text-[18px] font-normal leading-[27px] text-black">
              We are verifying your email, please wait.
            </p>
            <Loading />
          </div>
        ) : (
          <p
            className={`mt-2 text-center text-[18px] font-normal leading-[27px] ${formData?.valid ? 'text-green-500' : 'text-red-500'}`}
          >
            {formData?.message}
          </p>
        )}
      </>
    );
  }

  return (
    <>
      <h2 className="mt-[15%] text-4xl font-medium text-neutral-950">
        Verify Your Email
      </h2>
      <p className="mt-2 text-[18px] font-normal leading-[27px] text-black">
        Enter your credentials and we will send you a verification email.
      </p>
      <form className="space-y-2" onSubmit={handleSubmit}>
        <div className="mt-16">
          <p className={formData?.valid ? 'text-green-500' : 'text-red-500'}>
            {formData?.message}
          </p>
          <div className="min-h-14">
            <Input
              type="email"
              name="email"
              placeholder="Enter Your UserName"
              error={formData?.error?.email}
            />
          </div>
          <div className="min-h-14">
            <Input
              type="password"
              name="password"
              placeholder="Enter Your Password"
              error={formData?.error?.password}
            />
          </div>
        </div>
        <Button
          type="submit"
          disabled={authLoading}
          title={codeRef.current ? 'Verifying' : 'Send Email'}
          loading={authLoading}
        />
      </form>
    </>
  );
}
