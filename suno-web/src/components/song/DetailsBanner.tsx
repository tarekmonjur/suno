'use client';

import React, { useEffect, useState } from 'react';
import {
  AvatarIcon,
  ClockIcon,
  PlaySongIcon,
  LikeIcon,
  SimplePlayIcon,
  ShareIcon,
  Pause,
  LikedIconToggle,
} from '@/components/common/Icons';
import { ISong } from '@/shared/types';
import {
  addCurrentTrack,
  currentTrackSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
  userSelector,
  useUpdateSongFieldsMutation,
} from '@/store';
import { useSelector } from 'react-redux';
import { formatTime } from '@/shared/utils/helpers.util';
import { formatDate } from '@/shared/utils/date.util';
import { ToastWarningMessage } from '../wrapper';
import TooltipWrapper from '@/components/ui/tooltip';
import { Share } from '@/components/common/Share';

export const DetailsBanner: React.FC<any> = ({ data }: { data: ISong }) => {
  const dispatch = useAppDispatch();
  const [updateSong] = useUpdateSongFieldsMutation();
  const authUser = useSelector(userSelector);
  const currentTrack = useSelector(currentTrackSelector);
  const [song, setSong] = useState({} as ISong);
  const isPlay = useSelector(isPlaySelector);
  const isPlaying = isPlay && currentTrack?.id == data?.id;

  useEffect(() => {
    setSong(data);
  }, [data]);

  // Image Source Render..
  const imageSrcRender = () => {
    if (song?.image_url) {
      return song.image_url;
    } else {
      return '/img/musicLyrics.jpeg';
    }
  };

  const handlePlayPause = () => {
    dispatch(playTrack(!isPlay));
    if (currentTrack?.id !== song?.id) {
      dispatch(addCurrentTrack(song || {}));
    }
  };

  const handleLike = () => {
    if (!authUser?.uid) {
      ToastWarningMessage({
        title: 'Login First',
        message: 'You have to login in your account.',
      });
      return;
    }
    const likes = [...(song?.likes ?? [])];
    const idIndex = likes.findIndex((id) => id === (authUser?.uid || ''));
    if (idIndex > -1) {
      likes.splice(idIndex, 1);
      updateSong({ songId: song?.id, data: { like_count: false } });
      setSong({ ...song, likes, like_count: (song?.like_count || 0) - 1 });
    } else {
      likes.push(authUser?.uid ?? '');
      updateSong({ songId: song?.id, data: { like_count: true } });
      setSong({ ...song, likes, like_count: (song?.like_count || 0) + 1 });
    }
  };

  const songUrl = `/song/${data?.id}${data?.is_source ? `?source=true&title=${data?.title}` : ''}`;

  return (
    <div className="flex w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 text-white xs:justify-normal sm:justify-normal md:h-64 md:flex-row md:pl-[10%] md:pr-[10%] 4xl:px-[20%]">
      <div className="hero-content flex flex-col items-center gap-5 xs:gap-0 xs:pt-4 sm:gap-0 sm:pt-4 md:flex-row md:pt-0 lg:pt-10">
        <div className="xs:mt-2 sm:mt-2">
          <div className="relative">
            <img
              src={imageSrcRender()}
              className="h-[150px] w-[140px] rounded bg-white bg-cover object-cover xs:h-28 xs:w-28 sm:h-28 sm:w-28 lg:h-[150px] lg:w-[140px]"
              alt={data?.title}
            />
            <div className="relative bottom-8 flex items-center justify-center gap-2 rounded bg-[#00000026] pb-2 pt-1 text-sm">
              <ClockIcon />
              <span>{formatTime(+data?.metadata?.duration)}</span>
            </div>
          </div>
        </div>

        <div className="text-side py-6 text-center xs:mt-[-20px] xs:flex xs:flex-col xs:items-center xs:pb-6 xs:pt-0 sm:mt-[-20px] sm:flex sm:flex-col sm:items-center sm:pb-6 sm:pt-0 md:min-h-52 md:py-8 md:text-left">
          <div className="ml-4 flex flex-row gap-4 xs:flex-col xs:items-center xs:gap-2 sm:flex-col sm:items-center sm:gap-0 md:ml-0 md:flex-row md:items-center md:gap-0 xl:gap-4">
            <h2 className="md:leading-13 text-4xl font-semibold leading-tight xs:text-lg sm:text-xl md:text-lg lg:text-2xl xl:text-4xl">
              {song?.title}
            </h2>
            <div className="ml-2 mt-1 flex items-center gap-4 xs:gap-2 md:gap-2 xl:gap-4">
              {!song?.is_source && (
                <button onClick={handleLike}>
                  <LikedIconToggle
                    isLiked={song?.likes?.includes(authUser?.uid ?? '')}
                  />
                </button>
              )}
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
            </div>
          </div>
          <p className="mt-1 w-[350px] text-lg font-light text-neutral-200 xs:text-sm sm:text-sm md:text-sm lg:w-[450px] xl:w-[550px] xl:text-lg">
            {song?.metadata?.gpt_description_prompt}
          </p>

          <div className="mt-2 flex items-center gap-1 text-base xl:text-lg">
            <AvatarIcon size={30} />
            <span>{song?.author?.display_name}</span>
          </div>
        </div>
      </div>

      <div className="gap-y-15 mt-5 grid justify-items-end xs:mt-2 xs:flex xs:flex-col-reverse xs:items-center xs:gap-2 xs:pb-4 sm:mt-2 sm:flex sm:flex-col-reverse sm:items-center sm:gap-0 sm:gap-y-0 sm:pb-4 md:gap-y-8 lg:gap-y-6 xl:gap-y-4">
        <button
          className="relative mr-20 flex items-center justify-center xs:invisible xs:absolute sm:invisible sm:absolute md:visible md:mr-0 lg:visible"
          onClick={handlePlayPause}
        >
          {!isPlaying ? (
            <PlaySongIcon size={80} />
          ) : (
            <Pause color="#ee6180" size={80} />
          )}
        </button>
        <button
          className="relative mr-20 flex items-center justify-center xs:visible xs:top-0 xs:mr-0 sm:visible sm:top-0 sm:mr-0 sm:mt-3 md:invisible md:absolute md:top-16 md:mr-0 lg:invisible lg:absolute"
          onClick={handlePlayPause}
        >
          {!isPlaying ? (
            <PlaySongIcon size={60} />
          ) : (
            <Pause color="#ee6180" size={60} />
          )}
        </button>

        <div className="mt-20 flex items-center xs:mt-0 xs:flex-col xs:gap-2 sm:mt-0 sm:flex-col sm:gap-2 md:mr-0 md:mt-16 md:flex-col md:items-start md:gap-2 lg:items-center xl:flex-row xl:gap-5">
          <p className="xs:text-xs md:text-xs xl:text-sm">
            {formatDate(song?.created_at as string)}
          </p>

          <div className="flex xs:gap-2 sm:gap-2 md:gap-2 xl:gap-5">
            <div className="flex items-center justify-center gap-1">
              <SimplePlayIcon />
              <span className="text-sm">{song?.play_count}</span>
            </div>

            <div className="flex items-center justify-center gap-1">
              <LikeIcon size={20} color="white" />
              <span className="text-sm">{song?.like_count}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
