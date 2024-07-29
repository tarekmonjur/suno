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
    <div className="w-full h-64 px-8 xs:py-2 sm:py-3 flex flex-col md:flex-row justify-between items-center  bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover text-white">
      <div className="hero-content flex flex-col items-center gap-5 xs:gap-1 sm:gap-0 xl:gap-5 pt-12 xs:pt-1 sm:pt-1 md:flex-row">
        <div className="flex flex-wrap">
          <div className="grid justify-center items-center gap-2">
            <img
              src="/assets/img/person.png"
              className="object-cover lg:h-24 lg:w-24 xl:h-32 xl:w-32 xs:w-16 xs:h-16 sm:w-16 sm:h-16 md:w-24 md:h-24 rounded-full bg-white bg-cover"
              alt="no nothing"
            />
            <button className="md:w-20 md:h-6 rounded text-black bg-white text-center text-base xs:text-xs sm:text-sm md:text-sm md:ml-2 xl:ml-5 font-medium xl:text-base">
              Beginner
            </button>
          </div>
        </div>
        <div className="py-6 xs:py-0 sm:py-0 sm:pt-1 md:py-12 text-side text-center md:text-left">
          <div className="ml-4 md:ml-0 flex flex-row md:flex-row md:items-center sm:justify-center xs:justify-center">
            <h2 className="font-semibold xs:text-lg sm:text-lg md:text-lg lg:text-4xl leading-tight md:leading-13">
              Daniel Gregor Laure
            </h2>
            <div className="mt-1 ml-2 md:mt-0 lg:mt-0">
              <ShareIcon />
            </div>
          </div>
          <p className="w-[350px] md:w-[250px] xl:w-[350px] lg:text-lg xs:text-xs sm:text-sm md:text-sm font-light mt-1 md:text-justify lg:text-start">
            A music enthusiast and songwriter blending rock and electronic
            genres
          </p>
        </div>
      </div>

      <div className="grid justify-items-end gap-y-15 sm:gap-y-[0.75rem] md:gap-y-8 lg:gap-y-6 xl:gap-y-4 mt-5 xs:mt-0 sm:mt-0 md:ml-[-214px]">
        <button className="mr-20 md:mr-0 flex items-center justify-center text-black bg-white w-24 h-10 rounded-lg xs:rounded sm:rounded xs:w-16 xs:h-6 sm:w-16 sm:h-6 md:w-20.5 md:h-8 lg:w-23 lg:h-10 xl:w-24 xl:h-12 relative top-9 xs:top-0 sm:top-1">
          <div className="xs:hidden sm:hidden md:block">
            <FollowIcon />
          </div>

          <div className="xs:block sm:block md:hidden">
            <FollowIcon size={14} />
          </div>
          <span className="ml-2 xs:ml-1 sm:ml-1 xs:text-xs sm:text-xs md:text-base">
            Follow
          </span>
        </button>
        <div className="flex gap-2 md:gap-6 lg:gap-8 mt-20 xs:mt-4 sm:mt-0">
          <div className="flex justify-center items-center gap-1">
            <AvatarIcon size={16} />
            <span className="text-sm">230897</span>
          </div>

          <div className="flex justify-center items-center gap-1">
            <SimplePlayIcon />
            <span className="text-sm">919054</span>
          </div>

          <div className="flex justify-center items-center gap-1">
            <LikeIcon size={20} color={'white'} />
            <span className="text-sm">23282</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;