'use client'

import AuthCard from '@/components/compo-ali/AuthCard';
import Input from '@/components/compo-ali/Input';
import Link from 'next/link';
import { IoEyeSharp } from 'react-icons/io5';

export default function SignIn() {

  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
<div
        className="flex w-auto lg:w-full h-full lg:max-w-[980px] lg:max-h-[602px] lg:mx-[12.5%] lg:my-[6.25%] shadow-lg  lg:flex-row
       rounded-lg mx-4 md:flex-row flex-col max-w-[490px] md:min-w-full justify-center
      "
      >
        {/* Auth Card 1 */}
        <AuthCard />
        {/* above*/}

        <div className="md:w-1/2 p-10 md:max-h-[602px] md:max-w-[490px] 
        
        md:mt-0
        rounded-lg bg-white
        ">
          <h2 className="text-4xl text-neutral-950 font-medium mt-6 mb-3">
            Signup
          </h2>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="">
              <Input
                type="text"
                name="username"
                placeholder="Username"
              />
            </div>

            <div className="">
            <Input
                type="email"
                placeholder="Email Address"
              />

            </div>

            <div className="">
            <Input
                type="password"
                placeholder="Password"
              />
              <button className="bg-red-200 h-0 absolute"><IoEyeSharp 
                className="relative left-[355px] bottom-10"
                 color="black"
                 size={30}
                 type='button'
                 />
                 </button>
              
            </div>

            <div className="">
            <Input
                type="password"
                placeholder="confirm Password"
              />
              <button className="bg-red-200 h-0 absolute"><IoEyeSharp 
                className="relative left-[355px] bottom-10"
                 color="black"
                 size={30}
                 
                 />
                 </button>
            </div>


            <button className="w-full py-3 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-white font-bold rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 checked:bg">
              Login
            </button>


          </form>
          <div className="border-2 hover:border-indigo-500 rounded-lg mt-6 w-full flex justify-center font-medium max-w-[400px] max-h-12 min-w-full text-[#232323]">
            <button className='flex  items-center'>
              <p>Login with Google</p> 
              
              <img 
              className='w-9 h-9'
              src="https://res.cloudinary.com/eitlo-ali/image/upload/v1719760927/khdiqbwznoqew3wgth6c.webp"
               alt="Google login" />
            </button>
          </div>
          <div className="mt-6 text-black text-s flex">
          {`Already have an Account? `}
            <Link
              href="/signin"
              className="text-black text-lg text-s"
            >
              <p className='ml-2 hover:underline font-medium'>Sign in</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
