'use client';

import { Clock5, ThumbsUp, Triangle } from 'lucide-react';
import React from 'react';
import { ISong } from '@/shared/types';
import {
  ProfileIcon,
  Play,
  Pause,
  ShareIcon,
  Share,
} from '@/components/common';
import { formatTime, getShortText } from '@/shared/utils/helpers.util';
import {
  addCurrentTrack,
  currentTrackSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
} from '@/store';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import TooltipWrapper from '@/components/ui/tooltip';

interface IColors {
  colorIndex?: number;
  data: ISong;
  onPlay?: (song: ISong, play: boolean) => void;
}

export default function FeaturedCard({
  colorIndex = 1,
  data,
  onPlay,
}: IColors) {
  const dispatch = useAppDispatch();
  const currentTrack = useSelector(currentTrackSelector);
  const isPlay = useSelector(isPlaySelector);
  const isPlaying = currentTrack?.id == data?.id && isPlay;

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

  const handlePlayPause = () => {
    dispatch(playTrack(!isPlay));

    if (currentTrack?.id !== data?.id) {
      dispatch(addCurrentTrack(data));
      onPlay && onPlay(data, true);
    } else {
      onPlay && onPlay(data, !isPlay);
    }
  };

  const songUrl = `/song/${data?.id}${data?.is_source ? `?source=true&title=${data?.title}` : ''}`;

  return (
    <div
      className={`mb-5 max-h-full w-[380px] rounded-xl bg-gradient-to-b p-5 sm:w-[230px] md:w-[250px] lg:w-[32%] xl:w-[32%] 2xl:w-[460px] ${bgGradient} sh box-border max-h-[326px] min-h-[326px]`}
    >
      <div className="flex h-full w-full flex-col justify-between">
        <div className="relative w-full">
          <button className="absolute left-0 top-0 p-4">
            <TooltipWrapper
              content={
                <Share
                  url={songUrl}
                  title={data?.title}
                  description={data?.metadata?.gpt_description_prompt}
                />
              }
            >
              <ShareIcon />
            </TooltipWrapper>
          </button>
          <button className="absolute right-2 top-2" onClick={handlePlayPause}>
            {!isPlaying ? <Play /> : <Pause />}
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
            href={songUrl}
            className="text-[22px] font-medium text-[#F0F0F0]"
          >
            {data?.title}
          </Link>
          <p className="text-start text-[14px] font-medium text-[#D3D3D3]">
            {getShortText(
              data?.metadata?.gpt_description_prompt
                ? data?.metadata?.gpt_description_prompt
                : (data?.metadata?.prompt ?? ''),
              15,
            )}
          </p>
        </div>

        <div className="flex justify-between">
          <span className="flex items-center gap-1 text-white">
            <Clock5 className="h-[14px] w-[14px]" />
            <p className="text-[14px]">
              {formatTime(+(data?.metadata?.duration ?? 0)) || '0:00'}
            </p>
          </span>

          <span className="flex items-center gap-1 text-white">
            <Triangle className="h-[14px] w-[14px] rotate-90" />
            <p className="text-[14px]">{data?.play_count}</p>
          </span>

          <span className="flex items-center gap-1 text-white">
            <ThumbsUp className="h-[14px] w-[14px]" />
            <p className="text-[14px]">{data?.like_count}</p>
          </span>
        </div>
      </div>
    </div>
  );
}
