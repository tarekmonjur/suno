import AuthCard from '@/components/auth/AuthCard';

import Link from 'next/link';
import SignInForm from './form';

export default function SignIn() {
  return (
    <div className="flex min-h-screen items-center justify-center xs:items-start sm:items-start bg-gray-900">
      <div className="mx-4 mt-10 flex h-full max-w-[480px] flex-col justify-center rounded-lg shadow-lg md:mt-0 md:min-w-full md:flex-row lg:mx-[12.5%] lg:my-[6.25%] lg:max-h-[602px] lg:w-full lg:max-w-[980px] lg:flex-row">
        <AuthCard />
        <div className="rounded-lg bg-white p-10 md:mt-0 md:max-h-[602px] md:w-1/2 md:max-w-[490px]">
          <h2 className="mb-2 mt-12 xs:mt-2 sm:mt-2 text-4xl font-medium text-neutral-950">
            Sign In
          </h2>
          <SignInForm />
          <div className="text-s mt-6 flex text-black">
            {`Don’t have an account? `}
            <Link href="/signup" className="text-s text-lg text-black">
              <p className="ml-2 font-medium hover:underline">Sign Up</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
