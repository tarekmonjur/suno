'use client';
import React from 'react';
import { SimplePlayIcon, LikeIcon } from '@/components/common/Icons';

interface IPublicProfileBanner {
  data: any;
  setData?: any;
}

const PublicProfileBanner: React.FC<IPublicProfileBanner> = ({ data }) => {
  return (
    <div className="flex w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 text-white xs:justify-normal sm:justify-normal md:h-64 md:flex-row md:pl-[10%] md:pr-[10%] 4xl:px-[20%]">
      <div className="hero-content flex flex-col items-center gap-5 pt-12 xs:gap-0 xs:pt-4 sm:gap-0 sm:pt-4 md:flex-row md:pt-0">
        <div className="relative">
          <img
            src={data?.photoUrl}
            className="rounded-full bg-white bg-cover object-cover xs:h-16 xs:w-16 sm:h-16 sm:w-16 md:h-24 md:w-24 lg:h-24 lg:w-24 xl:h-32 xl:w-32"
            alt="Selected or default"
          />
        </div>

        <div className="text-side py-6 text-center xs:mt-[-20px] xs:flex xs:flex-col xs:items-center xs:py-6 sm:mt-[-20px] sm:flex sm:flex-col sm:items-center sm:py-12 md:py-12 md:text-left">
          <div className="flex flex-row gap-4 xs:flex-col xs:items-center xs:gap-2 sm:flex-col sm:items-center sm:gap-0 md:ml-0 md:flex-row md:items-center md:gap-0 xl:gap-4">
            <h2 className="text-4xl font-semibold leading-tight xs:text-lg sm:text-xl md:text-xl lg:text-2xl xl:text-4xl">
              {data?.displayName}
            </h2>
          </div>
          <p className="mt-1 w-[350px] text-lg font-light text-neutral-200 xs:text-sm sm:text-sm md:text-sm lg:w-[450px] xl:w-[550px] xl:text-lg">
            {data?.description}
          </p>
        </div>
      </div>

      <div className="gap-y-15 mt-5 grid justify-items-end xs:mt-2 xs:flex xs:flex-col-reverse xs:items-center xs:gap-2 xs:pb-4 sm:mt-2 sm:flex sm:flex-col-reverse sm:items-center sm:gap-0 sm:gap-y-0 sm:pb-4 md:gap-y-8 lg:gap-y-6 xl:gap-y-4">
        <div className="mt-20 flex items-center xs:mt-0 xs:flex-col xs:gap-2 sm:mt-0 sm:flex-col sm:gap-2 md:mr-0 md:mt-16 md:flex-col md:items-start md:gap-2 lg:items-center xl:flex-row xl:gap-5">
          <div className="flex xs:gap-2 sm:gap-2 md:gap-2 xl:gap-5">
            {data?.play_count ? (
              <div className="flex items-center justify-center gap-1">
                <SimplePlayIcon />
                <span className="text-sm">{data?.play_count ?? 0}</span>
              </div>
            ) : null}

            {data?.like_count ? (
              <div className="flex items-center justify-center gap-1">
                <LikeIcon size={20} color={'white'} />
                <span className="text-sm">{data?.like_count ?? 0}</span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-64 w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 text-white xs:py-2 sm:py-3 md:flex-row">
      <div className="hero-content flex flex-col items-center gap-5 pt-12 xs:gap-1 xs:pt-1 sm:gap-0 sm:pt-1 md:flex-row xl:gap-5">
        <div className="flex flex-wrap">
          <div className="grid items-center justify-center gap-2">
            <div className="relative flex items-center justify-center rounded-full">
              <div className="relative">
                <img
                  src={data?.photoUrl}
                  className="rounded-full bg-white bg-cover object-cover xs:h-16 xs:w-16 sm:h-16 sm:w-16 md:h-24 md:w-24 lg:h-24 lg:w-24 xl:h-32 xl:w-32"
                  alt="Selected or default"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="text-side py-6 text-center xs:py-0 sm:py-0 sm:pt-1 md:py-12 md:text-left">
          <div className="ml-4 flex flex-row xs:justify-center sm:justify-center md:ml-0 md:flex-row md:items-center">
            <h2 className="md:leading-13 font-semibold leading-tight xs:text-lg sm:text-lg md:text-lg lg:text-4xl">
              {data?.name}
            </h2>
          </div>
          <div className="ml-4 flex flex-row xs:justify-center sm:justify-center md:ml-0 md:flex-row md:items-center">
            <p className="mt-1 w-[350px] font-light xs:w-[240px] xs:text-xs sm:text-sm md:w-[250px] md:text-justify md:text-sm lg:w-[330px] lg:text-start lg:text-lg xl:w-[350px]">
              {data?.description}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 xs:mt-0 sm:mt-0 md:ml-[-214px] md:mt-20 lg:mt-20">
        <div className="mt-20 flex gap-2 xs:mt-4 sm:mt-0 md:gap-6 lg:gap-8">
          {/* <div className="flex items-center justify-center gap-1">
            <AvatarIcon size={16} />
            <span className="text-sm">230897</span>
          </div> */}

          {data?.play_count ? (
            <div className="flex items-center justify-center gap-1">
              <SimplePlayIcon />
              <span className="text-sm">{data?.play_count ?? 0}</span>
            </div>
          ) : null}

          {data?.like_count ? (
            <div className="flex items-center justify-center gap-1">
              <LikeIcon size={20} color={'white'} />
              <span className="text-sm">{data?.like_count ?? 0}</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default PublicProfileBanner;
