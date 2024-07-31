import Image from 'next/image';
import React from 'react';
import LogoPic from '@/public/img/logo.png';

export default function AuthCard() {
  return (
    <div className="rounded-lg bg-gradient-to-r from-[#E2335E] via-purple-500 to-[#3E41F1] p-8 text-white md:flex md:max-h-[602px] md:w-1/2 md:max-w-[490px] lg:min-h-[600px]">
      <div className="flex h-full flex-col sm:h-2/3 md:h-2/3 justify-start sm:gap-4 gap-16">
        <div className="flex flex-col items-center justify-end sm:relative sm:h-2/3 sm:justify-start md:min-h-[90%]">
          <Image src={LogoPic} alt={`${process.env.APP_DISPLAY_NAME}`} />
          <p className="mt-5 sm:mt-2 text-3xl font-medium md:text-5xl">
            {process.env.APP_DISPLAY_NAME}
          </p>
        </div>

        <div className="hidden h-1/3 items-end sm:flex md:flex">
          <p className="text-center text-md font-extralight">
            Discover, stream, and create music. Join our community, explore new
            tracks, and download our app for seamless, on-the-go enjoyment!
          </p>
        </div>
      </div>
    </div>
  );
}
