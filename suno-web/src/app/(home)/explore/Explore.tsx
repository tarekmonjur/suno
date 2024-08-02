'use client';
import React from 'react';
import { PlayerIcon, RoundRectangleIcon } from '@/components/common';
import MusicCD from '@/components/widgets/MusicCD';
import { ExploreButton } from '@/components/widgets/exploreButton';

const Explore: React.FC = () => {
  return (
    <div className="grid justify-center pt-24">
      <div className="">
        <div className="ml-[-6rem] flex items-center">
          <div className="relative left-[10rem]">
            <PlayerIcon />
          </div>

          <div className="">
            <div className="rotating">
              <MusicCD />
            </div>
          </div>
        </div>

        <div className="relative bottom-[44%] flex h-[150px] w-[980px] items-center justify-between rounded-full bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]">
          <div className="relative right-[1rem] top-[15px]">
            <RoundRectangleIcon />
          </div>

          <div className="">
            <p className="text-3xl font-medium text-white">
              Pick Your Style or Hit Random
            </p>
          </div>

          <div className="relative left-[1rem] top-[15px]">
            <RoundRectangleIcon />
          </div>
        </div>

        <div className="relative top-[-44%] h-[30%] w-full bg-white"></div>
      </div>

      {/* button part */}
      <div className="absolute left-[50%] top-[55%] flex w-full translate-x-[-50%] translate-y-0 justify-center">
        <div className="flex flex-col">
          <div className="flex flex-row items-center gap-3">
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
          <div className="flex flex-row items-center gap-3">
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
          <div className="flex flex-row items-center gap-3">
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
          <div className="flex flex-row items-center gap-3">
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
          <div className="flex flex-row items-center gap-3">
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
          <div className="flex flex-row items-center gap-3">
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
          <div className="flex flex-row items-center gap-3">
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
          <div className="flex flex-row items-center gap-3">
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
          <div className="flex flex-row items-center gap-3">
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
          <div className="flex flex-row items-center gap-3">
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
          <div className="mb-10 flex flex-row items-center gap-3">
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
    </div>
  );
};

export default Explore;
