'use client';
import React from 'react';
import Image from 'next/image';
import CDPic from '@/public/img/cd.png';
import CDPinPic from '@/public/img/cd-pin.png';
import { RoundPlayIcon, RoundRectangleIcon } from '@/components/common';
import { ExploreButton } from '@/components/widgets/exploreButton';

const Explore: React.FC = () => {
  return (
    <div className="grid h-[100vh] w-full justify-center bg-[#f5f5f5] pt-24">
      <div className="h-full w-full md:pt-16 lg:pt-28">
        <div className="flex w-full items-center justify-center md:ml-[-6rem]">
          <div className="relative left-[8rem] w-[200px] xs:left-16 sm:left-8 lg:w-[250px]">
            <Image src={CDPinPic} className="" alt="explore" />
          </div>

          <div className="relative -left-16 -top-6 h-[300px] w-[300px] md:left-8 md:h-[400px] md:w-[400px] lg:h-[600px] lg:w-[600px]">
            <Image src={CDPic} className="rotating" alt="explore" />
          </div>
        </div>

        <div className="relative -top-[260px] mx-10 flex h-[auto] w-[auto] items-center justify-between rounded-full bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] sm:mx-4 lg:-top-[325px] lg:h-[150px] lg:w-[980px]">
          <div className="relative top-[8px] xs:right-2 xs:top-2 lg:-left-2 lg:top-[13px]">
            <RoundPlayIcon className="h-[112px] w-[112px] md:h-[176px] md:w-[176px]" />
          </div>

          <p className="sm:text-md font-medium text-white xs:text-[18px] md:text-3xl">
            Pick Your Style or Hit Random
          </p>

          <div className="relative top-2 xs:left-2 md:top-[15px] lg:-right-2">
            <RoundRectangleIcon className="h-[112px] w-[112px] md:h-[176px] md:w-[176px]" />
          </div>
        </div>

        <div className="relative -top-[260px] h-[30%] w-full bg-[#f5f5f5] lg:-top-[325px]"></div>
      </div>

      {/* button part */}
      <div className="absolute left-[50%] top-[28rem] flex w-full translate-x-[-50%] translate-y-0 justify-center px-2 md:top-[37rem] lg:top-[42rem]">
        <div className="grid grid-cols-8 items-center justify-center gap-3 xs:grid-cols-4 xs:gap-1">
          <ExploreButton name="Pop" />
          <ExploreButton name="Rock" />
          <ExploreButton name="Hip Hop" />
          <ExploreButton name="Jazz" />
          <ExploreButton name="Classical" />
          <ExploreButton name="Electronic" />
          <ExploreButton name="R&B/Soul" />
          <ExploreButton name="Country" />
          <ExploreButton name="Reggae" />
          <ExploreButton name="Blues" />
          <ExploreButton name="Metal" />
          <ExploreButton name="Punk" />
          <ExploreButton name="Pop" />
          <ExploreButton name="Pop" />
          <ExploreButton name="Rock" />
          <ExploreButton name="Hip Hop" />
          <ExploreButton name="Jazz" />
          <ExploreButton name="Classical" />
          <ExploreButton name="Electronic" />
          <ExploreButton name="R&B/Soul" />
          <ExploreButton name="Country" />
          <ExploreButton name="Reggae" />
          <ExploreButton name="Blues" />
          <ExploreButton name="Metal" />
          <ExploreButton name="Punk" />
          <ExploreButton name="Pop" />
        </div>
      </div>
    </div>
  );
};

export default Explore;
