'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Input, InputPassword } from '@/components/form';
import { getFormData } from '@/shared/utils/helpers.util';
import { validateSigninRequest } from '@/shared/validations';
import {
  EAuthAction,
  HttpStatus,
  IUnsafeObject,
  TSingIn,
} from '@/shared/types';
import { toast } from 'react-toastify';
import {
  authAction,
  authLoadingSelector,
  authResultSelector,
  useAppDispatch,
} from '@/store';
import { authSignin } from '@/store/actions';
import { useSelector } from 'react-redux';
import { Button } from '@/components/common';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ValidationError } from '@/shared/validations';
import { GoogleAuth } from '@/components/auth';

export default function SignInForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const authResult = useSelector(authResultSelector);
  const authLoading = useSelector(authLoadingSelector);
  const [formData, setFormData] = useState<IUnsafeObject<any>>({
    valid: true,
    error: authResult?.data ? authResult?.data : authResult?.error || {},
    message: authResult?.message ?? null,
  });

  const handleSubmit = async (event: FormEvent) => {
    try {
      event.preventDefault();
      const { data } = getFormData(event);
      validateSigninRequest(data as TSingIn);
      dispatch(authSignin(data));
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
      if (authResult?.success && authResult?.statusCode == HttpStatus.OK) {
        setFormData({
          valid: true,
          error: {},
          message: authResult.message,
        });
        toast(authResult?.message as string);
        router.push((authResult?.redirectTo as string) ?? '/create');
      } else {
        setFormData({
          valid: false,
          error: authResult?.data ? authResult?.data : authResult?.error || {},
          message: authResult.message,
        });
        toast.error(authResult?.message as string);
      }
      dispatch(authAction.reset({ result: true }));
    }
  }, [authResult]);

  return (
    <>
      <form
        className={formData.valid ? 'space-y-1' : 'space-y-1'}
        onSubmit={handleSubmit}
      >
        <p className={formData?.valid ? 'text-green-500' : 'text-red-500'}>
          {formData?.message} {formData?.error?.message}
          <br />
          {formData?.error?.code === 403 ? (
            <Link href="/verify-email" className="font-semibold text-black">
              Verify your email here
            </Link>
          ) : (
            ''
          )}
        </p>
        <div className="min-h-16">
          <Input
            type="text"
            name="email"
            placeholder="Email"
            error={formData?.error?.email}
          />
        </div>
        <div className="min-h-16">
          <InputPassword
            name="password"
            placeholder="Password"
            error={formData?.error?.password}
          />
        </div>
        <Button
          type="submit"
          disabled={authLoading}
          title="Sign In"
          loading={authLoading}
        />

        <div className="flex justify-between">
          <span className="">
            <input
              id="remember-me"
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300 accent-black"
            />
            <label
              htmlFor="remember-me"
              className="relative top-[-3px] text-[18px] text-sm text-gray-900"
            >
              &nbsp;Remember me
            </label>
          </span>
          <Link href={'/forgot-password'} className="text-sm text-black">
            Forget Password ?
          </Link>
        </div>
      </form>
      <GoogleAuth authAction={EAuthAction.SIGNIN} />
    </>
  );
}
