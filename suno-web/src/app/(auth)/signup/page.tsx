import type { Metadata } from 'next';

import { GoogleAuth } from '@/components/auth';
import AuthCard from '@/components/auth/AuthCard';
import { EAuthAction } from '@/shared/types';
import Link from 'next/link';
import SignUpForm from './form';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Sign Up`,
  description: `${process.env.APP_DISPLAY_NAME} sing up a free account`,
};

export default function SignUp() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div
        className="flex w-auto lg:w-full h-full lg:max-w-[980px] lg:max-h-[602px] lg:mx-[12.5%] lg:my-[6.25%] shadow-lg  lg:flex-row
       rounded-lg mx-4 md:flex-row flex-col max-w-[490px] md:min-w-full justify-center
      "
      >
        <AuthCard />
        <div
          className="md:w-1/2 p-10 md:max-h-[602px] md:max-w-[490px] 
        
        md:mt-0
        rounded-lg bg-white
        "
        >
          <SignUpForm></SignUpForm>
          <GoogleAuth authAction={EAuthAction.SIGNUP} />
          <div className="mt-6 text-black text-s flex">
            {`Already have an Account? `}
            <Link href="/signin" className="text-black text-lg text-s">
              <p className="ml-2 hover:underline font-medium">Sign In</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
