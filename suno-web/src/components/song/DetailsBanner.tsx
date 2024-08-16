'use client';

import React from 'react';
import {
  AvatarIcon,
  ClockIcon,
  PlaySongIcon,
  LikeIcon,
  SimplePlayIcon,
  ShareIcon,
  Pause,
} from '@/components/common/Icons';
import { ISong } from '@/shared/types';
import {
  addCurrentTrack,
  currentTrackSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
} from '@/store';
import { useSelector } from 'react-redux';
import { formatTime } from '@/shared/utils/helpers.util';
import { formatDate } from '@/shared/utils/date.util';

export const DetailsBanner: React.FC<any> = ({ data }: { data: ISong }) => {
  const dispatch = useAppDispatch();
  const currentTrack = useSelector(currentTrackSelector);
  const isPlay = useSelector(isPlaySelector);
  const isPlaying = isPlay && currentTrack?.id == data?.id;

  // Image Source Render..
  const imageSrcRender = () => {
    if (data?.image_url) {
      return data.image_url;
    } else {
      return '/img/musicLyrics.jpeg';
    }
  };

  const handlePlayPause = () => {
    dispatch(playTrack(!isPlay));
    if (currentTrack?.id !== data?.id) {
      dispatch(addCurrentTrack(data || {}));
    }
  };

  return (
    <div className="flex h-64 w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 text-white xs:h-fit xs:justify-normal sm:h-fit sm:justify-normal md:flex-row md:px-3 lg:px-8">
      <div className="hero-content flex flex-col items-center gap-5 pt-20 xs:gap-0 xs:pt-4 sm:gap-0 sm:pt-4 md:min-h-52 md:flex-row">
        <div className="xs:mt-2 sm:mt-2 md:mt-16 md:min-h-52 lg:mt-0">
          <div className="relative">
            <img
              src={imageSrcRender()}
              className="h-[150px] w-[140px] rounded bg-white bg-cover object-cover xs:h-24 xs:w-24 sm:h-24 sm:w-24 md:h-24 md:w-24 lg:h-[150px] lg:w-[140px]"
              alt="no nothing"
            />
            <div className="relative bottom-8 flex items-center justify-center gap-2 rounded bg-[#00000026] pb-2 pt-1 text-sm">
              <ClockIcon />
              <span>{formatTime(+data?.metadata?.duration)}</span>
            </div>
          </div>
        </div>

        <div className="text-side py-6 text-center xs:mt-[-20px] xs:flex xs:flex-col xs:items-center xs:py-0 sm:mt-[-20px] sm:flex sm:flex-col sm:items-center sm:py-0 md:min-h-52 md:py-8 md:text-left">
          <div className="ml-4 flex flex-row gap-4 xs:flex-col xs:items-center xs:gap-2 sm:flex-col sm:items-center sm:gap-0 md:ml-0 md:flex-row md:items-center md:gap-0 xl:gap-4">
            <h2 className="md:leading-13 text-4xl font-semibold leading-tight xs:text-lg sm:text-xl md:text-lg lg:text-2xl xl:text-4xl">
              {data?.title}
            </h2>
            <div className="ml-2 mt-1 flex items-center gap-4 xs:gap-2 md:gap-2 xl:gap-4">
              <ShareIcon />
            </div>
          </div>

          <div className="mt-2 flex items-center gap-1 text-base xl:text-lg">
            <AvatarIcon size={30} />
            <span>{data?.author?.display_name}</span>
          </div>
        </div>
      </div>

      <div className="gap-y-15 mt-5 grid justify-items-end xs:mt-2 xs:flex xs:flex-col-reverse xs:items-center xs:gap-2 xs:pb-4 sm:mt-2 sm:flex sm:flex-col-reverse sm:items-center sm:gap-0 sm:gap-y-0 sm:pb-4 md:gap-y-8 lg:gap-y-6 xl:gap-y-4">
        <button
          className="relative top-9 mr-20 flex items-center justify-center xs:invisible sm:invisible md:invisible md:mr-0 lg:visible lg:top-16"
          onClick={handlePlayPause}
        >
          {!isPlaying ? (
            <PlaySongIcon size={80} />
          ) : (
            <Pause color="#ee6180" size={80} />
          )}
        </button>
        <button
          className="relative top-9 mr-20 flex items-center justify-center xs:visible xs:top-0 xs:mr-0 sm:visible sm:top-0 sm:mr-0 sm:mt-3 md:visible md:top-16 md:mr-0 lg:invisible"
          onClick={handlePlayPause}
        >
          {!isPlaying ? (
            <PlaySongIcon size={60} />
          ) : (
            <Pause color="#ee6180" size={60} />
          )}
        </button>

        <div className="mt-20 flex items-center xs:mt-0 xs:flex-col xs:gap-2 sm:mt-0 sm:flex-col sm:gap-2 md:mb-14 md:mr-0 md:flex-col md:items-start md:gap-2 lg:items-center xl:flex-row xl:gap-5">
          <p className="xs:text-xs md:text-xs xl:text-sm">
            {formatDate(data?.created_at as string)}
          </p>

          <div className="flex xs:gap-2 sm:gap-2 md:gap-2 xl:gap-5">
            <div className="flex items-center justify-center gap-1">
              <SimplePlayIcon />
              <span className="text-sm">{data?.play_count}</span>
            </div>

            <div className="flex items-center justify-center gap-1">
              <LikeIcon size={20} color="white" />
              <span className="text-sm">{data?.like_count}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
