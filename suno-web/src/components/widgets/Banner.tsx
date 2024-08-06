import React from 'react';
import {
  ShareIcon,
  FollowIcon,
  AvatarIcon,
  SimplePlayIcon,
  LikeIcon,
} from '@/components/common/Icons';

const Banner: React.FC = () => {
  return (
    <div className="flex h-64 w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 text-white xs:py-2 sm:py-3 md:flex-row">
      <div className="hero-content flex flex-col items-center gap-5 pt-12 xs:gap-1 xs:pt-1 sm:gap-0 sm:pt-1 md:flex-row xl:gap-5">
        <div className="flex flex-wrap">
          <div className="grid items-center justify-center gap-2">
            <img
              src="/assets/img/person.png"
              className="rounded-full bg-white bg-cover object-cover xs:h-16 xs:w-16 sm:h-16 sm:w-16 md:h-24 md:w-24 lg:h-24 lg:w-24 xl:h-32 xl:w-32"
              alt="no nothing"
            />
            <button className="rounded bg-white text-center text-base font-medium text-black xs:text-xs sm:text-sm md:ml-2 md:h-6 md:w-20 md:text-sm xl:ml-5 xl:text-base">
              Beginner
            </button>
          </div>
        </div>
        <div className="text-side py-6 text-center xs:py-0 sm:py-0 sm:pt-1 md:py-12 md:text-left">
          <div className="ml-4 flex flex-row xs:justify-center sm:justify-center md:ml-0 md:flex-row md:items-center">
            <h2 className="md:leading-13 font-semibold leading-tight xs:text-lg sm:text-lg md:text-lg lg:text-4xl">
              Daniel Gregor Laure
            </h2>
            <div className="ml-2 mt-1 md:mt-0 lg:mt-0">
              <ShareIcon />
            </div>
          </div>
          <p className="mt-1 w-[350px] font-light xs:text-xs sm:text-sm md:w-[250px] md:text-justify md:text-sm lg:text-start lg:text-lg xl:w-[350px]">
            A music enthusiast and songwriter blending rock and electronic
            genres
          </p>
        </div>
      </div>

      <div className="gap-y-15 mt-5 grid justify-items-end xs:mt-0 sm:mt-0 sm:gap-y-[0.75rem] md:ml-[-214px] md:gap-y-8 lg:gap-y-6 xl:gap-y-4">
        <button className="md:w-20.5 lg:w-23 relative top-9 mr-20 flex h-10 w-24 items-center justify-center rounded-lg bg-white text-black xs:top-0 xs:h-6 xs:w-16 xs:rounded sm:top-1 sm:h-6 sm:w-16 sm:rounded md:mr-0 md:h-8 lg:h-10 xl:h-12 xl:w-24">
          <div className="xs:hidden sm:hidden md:block">
            <FollowIcon />
          </div>

          <div className="xs:block sm:block md:hidden">
            <FollowIcon size={14} />
          </div>
          <span className="ml-2 xs:ml-1 xs:text-xs sm:ml-1 sm:text-xs md:text-base">
            Follow
          </span>
        </button>
        <div className="mt-20 flex gap-2 xs:mt-4 sm:mt-0 md:gap-6 lg:gap-8">
          <div className="flex items-center justify-center gap-1">
            <AvatarIcon size={16} />
            <span className="text-sm">230897</span>
          </div>

          <div className="flex items-center justify-center gap-1">
            <SimplePlayIcon />
            <span className="text-sm">919054</span>
          </div>

          <div className="flex items-center justify-center gap-1">
            <LikeIcon size={20} color={'white'} />
            <span className="text-sm">23282</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
