import React from 'react'
import Link from 'next/link'
import { MdArrowBackIosNew } from 'react-icons/md';
export default function page() {
    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-900">
          {/* */}
          <div className="flex w-full max-w-[980px] max-h-[602px] mx-auto shadow-lg rounded-lg bg-white h-[600px]">
            {/* */}
            <div
              className="w-1/2 p-8 flex flex-col items-center justify-between bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white
             rounded-lg"
            >
              <div className="min-h-[80%] min-w-[100%] flex flex-col justify-center items-center">
                <div className="text-3xl font-bold mb-4 w-30 h-30 mt-60">Logo Name</div>
              </div>
              <p className="text-center font-light text-xs mb-5">
                Discover, stream, and create music. Join our community, explore new
                tracks, and download our app for seamless, on-the-go enjoyment!
              </p>
            </div>
            {/* */}
    
            {/* */}
            <div className="w-1/2 p-10">
              <h2 className="text-4xl text-neutral-950 font-medium mt-14">Forgot Password?</h2>
              <p className='text-black mt-2 text-[18px] leading-[27px] font-normal'>Enter Your Mail and we will send you a temporary password </p>
              <form className="space-y-6">

              <div className='mt-20'>
                  <p className='text-red-400'>We cannot find your email</p>
                  <input
                    type="email"
                    placeholder='enter Your Mail'
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
              </div>
    
              <button
                  className="w-full py-3 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-white font-bold rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  Submit
                </button>
              </form>
              <div className='flex justify-center mt-6'>
                  <div className="text-center flex justify-between text-black rounded-lg bg-[#EBEBEB] w-[140px] text-[14px] leading-[21px] h-10">
                

                  <div className='flex items-center ml-2'>
                  <MdArrowBackIosNew   size={20} className=''/>
                  
                  </div>
                  <div className='flex items-center mr-5'>
                  <p className='mb-[3px] text-center fon'>Back to Login</p>
                  </div>
  
                </div>
              </div>
            </div>
            {/* */}
          </div>
          {/* */}
        </div>
    )
}
