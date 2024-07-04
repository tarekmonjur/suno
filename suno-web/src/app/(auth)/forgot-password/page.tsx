"use client"
import React from 'react';
import Link from 'next/link';
import { MdArrowBackIosNew } from 'react-icons/md';
import AuthCard from '@/components/compo-ali/AuthCard';
import Input from '@/components/compo-ali/Input';
import { IoEyeSharp } from 'react-icons/io5';
export default function page() {

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900

    ">
      {/* */}
      <div
        className="flex w-auto lg:w-full h-full lg:max-w-[980px] lg:max-h-[602px] lg:mx-[12.5%] lg:my-[6.25%] shadow-lg  lg:flex-row
       rounded-lg mx-4 md:flex-row flex-col max-w-[490px] md:min-w-full justify-center
      "
      >
        {/* Auth Card 1 */}
        <AuthCard />

        {/* */}
        <div className="md:w-1/2 p-10 md:max-h-[602px] md:max-w-[490px] 
        
        md:mt-0
        rounded-lg bg-white
        ">
          <h2 className="text-4xl text-neutral-950 font-medium mt-[15%]">
            Forgot Password?
          </h2>
          <p className="text-black mt-2 text-[18px] leading-[27px] font-normal">
            Enter Your Mail and we will send you a temporary password{' '}
          </p>
          <form>
            <div className="mt-16">
              <p className="text-red-400">We cannot find your email</p>
              <Input
                type="email"
                placeholder="Enter Your Mail"
              />
            </div>

            <button className="w-full py-3 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-white font-bold rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-3">
              Submit
            </button>
          </form>
          <div className="flex justify-center mt-6">
            <div className="text-center flex justify-between text-black rounded-lg bg-[#EBEBEB] w-[140px] text-[14px] leading-[21px] h-10">
              <div className="flex items-center ml-2">
                <MdArrowBackIosNew size={20} className="" />
              </div>
              <Link href="/signin" 
               className="flex items-center mr-5">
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
