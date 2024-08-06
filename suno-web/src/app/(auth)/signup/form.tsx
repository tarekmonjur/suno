'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Input, InputPassword } from '@/components/form';
import { getFormData } from '@/shared/utils/helpers.utils';
import { validateSignupRequest } from '@/shared/validations';
import {
  EAuthAction,
  HttpStatus,
  IUnsafeObject,
  TSingUp,
} from '@/shared/types';
import { toast } from 'react-toastify';
import {
  authAction,
  authLoadingSelector,
  authResultSelector,
  useAppDispatch,
} from '@/store';
import { authSignup } from '@/store/actions';
import { useSelector } from 'react-redux';
import { Button } from '@/components/common';
import { useRouter } from 'next/navigation';
import { GoogleAuth } from '@/components/auth';

export default function SignUpForm() {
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
    event.preventDefault();
    const { data } = getFormData(event);
    const validation = validateSignupRequest(data as TSingUp);
    if (!validation?.valid) {
      setFormData({
        valid: validation.valid,
        error: validation?.format,
        message: validation?.message,
      });
      toast.error(validation?.message, {});
      return;
    }
    dispatch(authSignup(data));
  };

  useEffect(() => {
    if (authResult?.message) {
      if (authResult?.success && authResult?.statusCode == HttpStatus.OK) {
        setFormData({
          valid: true,
          error: {},
          message: authResult.message,
        });
        toast(authResult?.message as string);
        router.push((authResult?.redirectTo as string) ?? '/signin');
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

  return (
    <>
      <form
        className={formData.valid ? 'space-y-1' : 'space-y-1'}
        onSubmit={handleSubmit}
      >
        <div className="min-h-16">
          <Input
            type="text"
            name="name"
            placeholder="Name"
            error={formData?.error?.name}
          />
        </div>

        <div className="min-h-16">
          <Input
            type="email"
            name="email"
            placeholder="Email Address"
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

        <div className="min-h-16">
          <InputPassword
            placeholder="Confirm Password"
            name="confirmPassword"
            error={formData?.error?.confirmPassword}
          />
        </div>

        <Button
          type="submit"
          disabled={authLoading}
          title="Sign Up"
          loading={authLoading}
        />
      </form>
      <GoogleAuth authAction={EAuthAction.SIGNUP} />
    </>
  );
}
