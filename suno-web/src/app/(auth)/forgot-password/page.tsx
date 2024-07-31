import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MdArrowBackIosNew } from 'react-icons/md';

import AuthCard from '@/components/auth/AuthCard';
import ForgotPasswordForm from './form';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Forgot password`,
  description: `${process.env.APP_DISPLAY_NAME} send forgot password email`,
};

export default function page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900">
      <div className="mx-4 flex h-full w-auto max-w-[490px] flex-col justify-center rounded-lg shadow-lg md:min-w-full md:flex-row lg:mx-[12.5%] lg:my-[6.25%] lg:max-h-[602px] lg:w-full lg:max-w-[980px] lg:flex-row">
        <AuthCard />
        <div className="rounded-lg bg-white p-10 md:mt-0 md:max-h-[602px] md:w-1/2 md:max-w-[490px]">
          <h2 className="mt-[15%] text-4xl font-medium text-neutral-950">
            Forgot Password?
          </h2>
          <p className="mt-2 text-[18px] font-normal leading-[27px] text-black">
            Enter Your Mail and we will send you a temporary password{' '}
          </p>

          <ForgotPasswordForm />

          <div className="mt-6 flex justify-center">
            <div className="flex h-10 w-[auto] justify-between rounded-lg bg-[#EBEBEB] text-center text-[14px] leading-[21px] text-black">
              <div className="ml-2 flex items-center">
                <MdArrowBackIosNew size={20} className="" />
              </div>
              <Link href="/signin" className="mr-5 flex items-center">
                <p className="text-center">Back to Login</p>
              </Link>
            </div>
          </div>
        </div>
        {/* */}
      </div>
      {/* */}
    </div>
  );
}
