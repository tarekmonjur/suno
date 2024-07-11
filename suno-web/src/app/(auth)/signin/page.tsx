import AuthCard from '@/components/auth/AuthCard';

import Link from 'next/link';
import SignInForm from './form';

export default function SignIn() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <div
        className="flex lg:w-full h-full lg:max-w-[980px] lg:max-h-[602px] lg:mx-[12.5%] lg:my-[6.25%] shadow-lg  lg:flex-row
       rounded-lg mx-4 md:flex-row flex-col max-w-[480px] md:min-w-full justify-center
      mt-10 md:mt-0
       "
      >
        <AuthCard />
        <div
          className="md:w-1/2 p-10 md:max-h-[602px] md:max-w-[490px] 
        md:mt-0
        rounded-lg bg-white
        "
        >
          <h2 className="text-4xl text-neutral-950 font-medium mt-12 mb-2">
            Sign In
          </h2>
          <SignInForm />
          <div className="mt-6 text-black text-s flex">
            {`Don’t have an account? `}
            <Link href="/signup" className="text-black text-lg text-s">
              <p className="ml-2 hover:underline font-medium">Sign Up</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
