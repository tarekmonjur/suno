'use client';

import { FormEvent, useState } from 'react';
import { Input, InputPassword } from '@/components/form';
import { getFormData } from '@/shared/utils/helpers.utils';
import { validateSignupRequest } from '@/shared/validations';
import { IUnsafeObject, TSingUp } from '@/shared/types';
import { toast } from 'react-toastify';

export default function SignUpForm() {
  const [formData, setFormData] = useState<IUnsafeObject<any>>({
    valid: true,
    error: {},
    message: null,
  });
  const handleSubmit = (event: FormEvent) => {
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
    console.log(data, validation);
  };

  return (
    <>
      <h2 className="text-4xl text-neutral-950 font-medium mt-6 mb-3">
        Sign Up
      </h2>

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

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-white font-bold rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 checked:bg"
        >
          Sign Up
        </button>
      </form>
    </>
  );
}
