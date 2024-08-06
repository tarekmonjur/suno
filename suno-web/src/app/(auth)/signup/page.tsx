import type { Metadata } from 'next';
import AuthCard from '@/components/auth/AuthCard';
import Link from 'next/link';
import SignUpForm from './form';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Sign Up`,
  description: `${process.env.APP_DISPLAY_NAME} sing up a free account`,
};

export default function SignUp() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900">
      <div className="mx-4 flex h-full w-auto max-w-[490px] flex-col justify-center rounded-lg shadow-lg md:min-w-full md:flex-row lg:mx-[12.5%] lg:my-[6.25%] lg:max-h-[602px] lg:w-full lg:max-w-[980px] lg:flex-row">
        <AuthCard />
        <div className="rounded-lg bg-white p-10 md:mt-0 md:max-h-[602px] md:w-1/2 md:max-w-[490px]">
          <h2 className="mb-3 mt-6 text-4xl font-medium text-neutral-950">
            Sign Up
          </h2>
          <SignUpForm></SignUpForm>
          <div className="text-s mt-6 flex text-black">
            {`Already have an Account? `}
            <Link href="/signin" className="text-s text-lg text-black">
              <p className="ml-2 font-medium hover:underline">Sign In</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
