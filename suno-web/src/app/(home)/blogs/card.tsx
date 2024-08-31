'use client';

import React from 'react';
import { ProfileIcon, ShareIcon, Share } from '@/components/common';
import { getShortText } from '@/shared/utils/helpers.util';
import Link from 'next/link';
import TooltipWrapper from '@/components/ui/tooltip';

interface IColors {
  colorIndex?: number;
  data: any;
}

export default function BlogCard({ colorIndex = 1, data }: IColors) {
  let bgGradient: string = 'from-[#24AFD4] to-[#3E41F1]';
  const gradientList: string[] = [
    '',
    'from-[#24AFD4] to-[#3E41F1]', // blue
    'from-[#00F235] to-[#007319]', // green
    'from-[#FF25FF] to-[#820082]', // purple
    'from-[#FF99B2] to-[#E2335E]', // pink
    'from-[#FF9D2C] to-[#C26800]', // orange
    'from-[#CC0000] to-[#FF3131]', // red
  ];
  if (gradientList[colorIndex]) {
    bgGradient = gradientList[colorIndex];
  }

  const CardDummyImage: Array<string> = [
    '',
    'song-card-1',
    'song-card-2',
    'song-card-3',
    'song-card-4',
    'song-card-5',
    'song-card-6',
  ];

  return (
    <div
      className={`max-h-full w-full rounded-xl bg-gradient-to-b p-5 lg:w-full ${bgGradient} sh box-border max-h-[326px] min-h-[326px]`}
    >
      <div className="flex h-full w-full flex-col justify-between">
        <div className="relative w-full">
          <button className="absolute left-0 top-0 p-4">
            <TooltipWrapper
              content={
                <Share
                  url={data?.url}
                  title={data?.title}
                  description={data?.summary}
                />
              }
            >
              <ShareIcon />
            </TooltipWrapper>
          </button>
          <img
            src={
              data?.image_url
                ? data?.image_url
                : `img/${CardDummyImage[colorIndex]}.png`
            }
            className="max-h-[160px] w-full rounded object-cover"
            alt=""
          />
          <Link
            href={
              data?.author?.user_name
                ? '/profile/' + data?.author?.user_name
                : '#'
            }
            className="absolute bottom-3 left-2 flex items-center gap-[3px]"
          >
            <ProfileIcon color="white" />
            <p className="text-[16px] font-normal text-white">
              {data?.author?.display_name}
            </p>
          </Link>
        </div>

        <div className="flex flex-col gap-1">
          <Link
            href={data?.url}
            className="text-[22px] font-medium text-[#F0F0F0]"
          >
            {data?.title}
          </Link>
          <p className="text-start text-[14px] font-medium text-[#D3D3D3]">
            {getShortText(data?.summary, 15)}
          </p>
        </div>
      </div>
    </div>
  );
}
