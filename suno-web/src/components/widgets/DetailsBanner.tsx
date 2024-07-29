'use client';

import React from 'react';
import {
  PublicPeoplesIcon,
  AvatarIcon,
  OptionsIcon,
  ClockIcon,
  PlaySongIcon,
  LikeIcon,
  SimplePlayIcon,
} from '@/components/common/Icons';

const DetailsBanner: React.FC = () => {
  return (
    <div className="w-full h-64 xs:h-fit sm:h-fit px-8 lg:px-8 md:px-3 flex flex-col md:flex-row justify-between xs:justify-normal  sm:justify-normal items-center  bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover text-white">
      <div className="hero-content flex flex-col items-center gap-5 xs:gap-0 sm:gap-0 pt-12 xs:pt-4 sm:pt-4 md:flex-row">
        <div className="mt-5 xs:mt-2 sm:mt-2">
          <img
            src="/assets/img/musicLyrics.jpeg"
            className="object-cover h-[150px] w-[140px] lg:h-[150px] lg:w-[140px] xs:h-24 xs:w-24 sm:h-24 sm:w-24 md:h-24 md:w-24 bg-white bg-cover rounded"
            alt="no nothing"
          />

          <div className="flex gap-2 items-center text-sm justify-center relative bottom-8 pb-2 bg-[#00000026] pt-1 rounded">
            <ClockIcon />
            <span>{'03:09'}</span>
          </div>
        </div>

        <div className="xs:mt-[-20px] sm:mt-[-20px] py-6 xs:py-0 sm:py-0 xs:flex xs:flex-col xs:items-center sm:flex sm:flex-col sm:items-center md:py-12 text-side text-center md:text-left">
          <div className="ml-4 md:ml-0 flex flex-row xs:flex-col sm:flex-col md:flex-row md:items-center sm:items-center xs:items-center gap-4 xs:gap-2 sm:gap-0 md:gap-0 xl:gap-4">
            <h2 className="font-semibold text-4xl xs:text-lg sm:text-xl md:text-lg lg:text-2xl xl:text-4xl leading-tight md:leading-13">
              Daniel Gregor Laure
            </h2>
            <div className="mt-1 ml-2 flex gap-4 xs:gap-2 md:gap-2 xl:gap-4 items-center">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.7828 2.91431C7.23747 2.92069 5.38093 3.00773 4.19446 4.1942C2.91406 5.4746 2.91406 7.53537 2.91406 11.6569C2.91406 15.7785 2.91406 17.8392 4.19446 19.1196C5.47486 20.4 7.53564 20.4 11.6572 20.4C15.7787 20.4 17.8395 20.4 19.1199 19.1196C20.3063 17.9332 20.3934 16.0766 20.3998 12.5313"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M20.3993 5.85292L19.4284 5.85046C15.7986 5.84128 13.9836 5.83668 12.7078 6.75378C12.2837 7.05855 11.9117 7.42969 11.6059 7.85292C10.6855 9.12649 10.6855 10.9414 10.6855 14.5712M20.3993 5.85292C20.4059 5.69493 20.3494 5.536 20.2299 5.39444C19.4866 4.51387 17.5546 2.91406 17.5546 2.91406M20.3993 5.85292C20.3934 5.99457 20.3369 6.13547 20.2297 6.26239C19.4863 7.14279 17.5546 8.74263 17.5546 8.74263"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              <button>
                <OptionsIcon />
              </button>
            </div>
          </div>
          <p className="text-lg xs:text-sm sm:text-sm md:text-sm xl:text-lg font-light mt-1 w-[350px] md:w-44 lg:w-72 xl:w-80 text-neutral-200">
            A short Description about playlist will be added here
          </p>

          <div className="flex items-center gap-1 mt-2 text-base xl:text-lg">
            <AvatarIcon size={22} />
            <span>Bruno Mars</span>
          </div>
        </div>
      </div>

      <div className="grid justify-items-end gap-y-15 sm:gap-y-0 md:gap-y-8 lg:gap-y-6 xl:gap-y-4 mt-5 xs:mt-2 sm:mt-2 xs:flex xs:flex-col-reverse xs:items-center sm:flex sm:flex-col-reverse sm:items-center xs:gap-2 sm:gap-0 xs:pb-4 sm:pb-4">
        <button className="mr-20 md:mr-0 flex items-center justify-center relative top-9 xs:invisible sm:invisible md:invisible lg:visible lg:top-16">
          <PlaySongIcon size={80} />
        </button>
        <button className="sm:mt-3 mr-20 md:mr-0 md:top-16 xs:mr-0 sm:mr-0 flex items-center justify-center relative top-9 xs:top-0 sm:top-0 xs:visible sm:visible md:visible lg:invisible">
          <PlaySongIcon size={60} />
        </button>

        <div className="flex xs:flex-col sm:flex-col md:flex-col xl:flex-row lg:items-center xs:gap-2 sm:gap-2 md:gap-2 xl:gap-5 md:mb-14 md:mr-0 mt-20 xs:mt-0 sm:mt-0 items-center md:items-start">
          <p className="xs:text-xs md:text-xs xl:text-sm">
            February 24, 2024 at 10:59 AM
          </p>

          <div className="flex xs:gap-2 sm:gap-2 md:gap-2 xl:gap-5">
            <div className="flex justify-center items-center gap-1">
              <SimplePlayIcon />
              <span className="text-sm">919054</span>
            </div>

            <div className="flex justify-center items-center gap-1">
              <LikeIcon size={20} color="white" />
              <span className="text-sm">230897</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsBanner;
