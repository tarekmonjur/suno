'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import CDPic from '@/public/img/cd.png';
import CDPinPic from '@/public/img/cd-pin.png';
import {
  RoundPauseIcon,
  RoundPlayIcon,
  RoundRectangleIcon,
} from '@/components/common';
import { ExploreButton } from '@/components/widgets/exploreButton';
import {
  addCurrentTrack,
  addTracks,
  currentTrackSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
  useGetSongsQuery,
} from '@/store';
import { useSelector } from 'react-redux';
import { ERankBy, ISong } from '@/shared/types';
import SkeletonLoader from '@/components/common/SkeletonLoading';
import { getShortText } from '@/shared/utils/helpers.util';

const randomRank = Object.values(ERankBy)[Math.floor(Math.random() * 3)];

const Explore: React.FC = () => {
  const dispatch = useAppDispatch();
  const isPlay = useSelector(isPlaySelector);
  const currentTrack = useSelector(currentTrackSelector);
  const { data, isLoading } = useGetSongsQuery({
    search: '',
    per_page: 100,
    rank_by: randomRank,
  });

  const handlePlayPause = () => {
    dispatch(playTrack(!isPlay));
    if (!isPlay && !currentTrack) {
      dispatch(addCurrentTrack(data?.data?.[0]));
    }
  };

  const PlayRandomTrack = () => {
    const randomNumber = Math.floor(
      Math.random() * (data?.metadata?.total || 10),
    );
    const randomTrack = data?.data?.[randomNumber];
    dispatch(addCurrentTrack(randomTrack));
    dispatch(playTrack(true));
  };

  const [promptLength, setPromptLength] = useState(0);
  useEffect(() => {
    if (data?.data) {
      dispatch(addTracks(data?.data));
      setPromptLength(window?.innerWidth <= 800 ? 20 : 35);
    }
  }, []);

  return (
    <div className="grid h-[100vh] w-full justify-center bg-[#f5f5f5] pt-24 xs:flex sm:flex">
      <div className="h-full w-full md:pt-16 lg:pt-28">
        <div className="flex w-full items-center justify-center md:ml-[-6rem]">
          <div className="relative left-[8rem] z-[1] w-[200px] xs:left-8 sm:left-8 lg:w-[250px]">
            <Image
              src={CDPinPic}
              className={isPlay ? 'rotate-[40deg]' : ''}
              alt="explore"
            />
          </div>

          <div className="relative -left-16 -top-6 h-[300px] w-[300px] md:left-8 md:h-[400px] md:w-[400px] lg:h-[600px] lg:w-[600px]">
            <Image
              src={CDPic}
              className={isPlay ? 'rotating' : ''}
              alt="explore"
            />
          </div>
        </div>

        <div className="relative -top-[260px] z-[2] mx-10 flex h-[auto] w-[auto] items-center justify-between rounded-full bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] xs:-top-[245px] xs:mx-2 sm:mx-4 lg:-top-[325px] lg:h-[150px] lg:w-[980px]">
          <button
            onClick={handlePlayPause}
            className="relative top-[8px] xs:right-2 xs:top-2 lg:-left-2 lg:top-[13px]"
          >
            {!isPlay ? (
              <RoundPlayIcon className="h-[112px] w-[112px] md:h-[176px] md:w-[176px]" />
            ) : (
              <RoundPauseIcon className="h-[112px] w-[112px] md:h-[176px] md:w-[176px]" />
            )}
          </button>

          <div className="sm:text-md text-center font-medium text-white xs:text-[18px] md:text-3xl">
            {currentTrack ? (
              <>
                <p>{currentTrack?.title}</p>
                <p className="text-sm">
                  {getShortText(currentTrack?.metadata?.prompt, promptLength)}
                </p>
              </>
            ) : (
              <p>Pick Your Style or Hit Random</p>
            )}
          </div>

          <button
            onClick={PlayRandomTrack}
            className="relative top-2 xs:left-2 md:top-[15px] lg:-right-2"
          >
            <RoundRectangleIcon className="h-[112px] w-[112px] md:h-[176px] md:w-[176px]" />
          </button>
        </div>

        <div className="relative -top-[260px] z-[3] h-[30%] w-full bg-[#f5f5f5] xs:-top-[245px] lg:-top-[325px]"></div>
      </div>

      {/* button part */}
      <div className="absolute left-[50%] top-[28rem] z-[5] flex w-full translate-x-[-50%] translate-y-0 justify-center bg-gray-100 px-16 xs:top-[24rem] xs:px-8 md:top-[37rem] lg:top-[42rem]">
        <div className="grid items-center justify-center gap-3 pb-28 xs:grid-cols-2 xs:gap-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8">
          {isLoading &&
            Array.from('Pick Your Style or Hit Random').map((index) => (
              <SkeletonLoader key={index} variant="explore-category" />
            ))}

          {!isLoading &&
            (data?.data ?? []).map((song: ISong, index) => (
              <button
                key={index}
                onClick={() => dispatch(addCurrentTrack(song))}
              >
                <ExploreButton
                  active={currentTrack?.id == song?.id}
                  name={getShortText(
                    (song?.title
                      ? song?.title
                      : song?.metadata?.tags) as string,
                    5,
                  )}
                />
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Explore;
