'use client';

import React from 'react';
import {
  LikedIconToggle,
  MusicSmallICon,
  MuteIcon,
  Next,
  Pause,
  Play,
  Previous,
  RepeatIcon,
  ShareIconToggle,
  UnMutedIcon,
} from '@/components/common/Icons';
import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { useSelector } from 'react-redux';
import {
  addCurrentTrack,
  currentTrackSelector,
  isPlaySelector,
  playTrack,
  tracksSelector,
  useAppDispatch,
  userSelector,
  useUpdateSongFieldsMutation,
} from '@/store';
import { Loading, Share } from '@/components/common';
import { formatTime } from '@/shared/utils/helpers.util';
import TooltipWrapper from '../ui/tooltip';
import { ToastWarningMessage } from '../wrapper/ToastMessageWrapper';

const ProgressBar = ({ duration, currentTime, handleSeek }: any) => {
  return (
    <>
      <span className="min-w-[35px] text-white">{formatTime(currentTime)}</span>
      <input
        className="slider h-[5px] w-[250px] xs:w-[auto] lg:w-[200px]"
        type="range"
        min="0"
        max={duration ?? 1}
        step="0.1"
        value={currentTime}
        onChange={handleSeek}
      />
      <span className="text-white">
        {formatTime(parseFloat(duration) ?? 0)}
      </span>
    </>
  );
};

export const MusicPlayer: React.FC<{ className?: string }> = ({
  className,
}) => {
  const [updateSong] = useUpdateSongFieldsMutation();
  const dispatch = useAppDispatch();
  const authUser = useSelector(userSelector);
  const tracks = useSelector(tracksSelector);
  const currentTrack = useSelector(currentTrackSelector);
  const isPlay = useSelector(isPlaySelector);

  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isReady, setIsReady] = React.useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isRepeating, setIsRepeating] = useState(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [playCount, setPlayCount] = useState<string[]>([]);

  const songShareUrl = `/song/${currentTrack?.id}${currentTrack?.is_source ? `?source=true&title=${currentTrack?.title}` : ''}`;

  useEffect(() => {
    if (audioRef.current) {
      if (isPlay) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
    setIsLiked(() =>
      currentTrack?.likes?.includes(authUser?.uid ?? '') ? true : false,
    );
  }, [isPlay, currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleCanPlay = () => {
    if (isPlay) {
      audioRef?.current?.play();
    }
    setIsReady(true);
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlay) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      dispatch(playTrack(!isPlay));
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const index = currentIndex - 1;
      setCurrentIndex(index);
      dispatch(addCurrentTrack(tracks[index]));
    }
    setPlayCount([]);
  };

  const handleNext = () => {
    if (currentIndex < tracks.length - 1) {
      const currentTrackIndex = (tracks || []).findIndex(
        (t) => t?.id == currentTrack?.id,
      );
      const index = currentTrackIndex + 1;
      setCurrentIndex(index);
      dispatch(addCurrentTrack(tracks[index]));
    }
    if (currentIndex >= tracks.length - 1) {
      setCurrentIndex(0);
      dispatch(addCurrentTrack(tracks[0]));
    }
    setPlayCount([]);
  };

  const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const toggleRepeat = () => {
    setIsRepeating(!isRepeating);
  };

  const handleDurationUpdate = () => {
    if (audioRef.current) {
      if (
        audioRef.current.currentTime > 10 &&
        !currentTrack?.is_source &&
        !playCount.includes(currentTrack?.id as string)
      ) {
        playCount.push(currentTrack?.id as string);
        setPlayCount(playCount);
        updateSong({
          songId: currentTrack?.id,
          data: {
            play_count: true,
          },
        });
      }
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    setVolume(0.5);
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
  };

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(event.target.value);
    setVolume(newVolume);
  };

  const toggleLike = () => {
    if (!authUser?.uid) {
      ToastWarningMessage({
        title: 'Login First',
        message: 'You have to login in your account.',
      });
      return;
    }
    if (isLiked) {
      updateSong({ songId: currentTrack?.id, data: { like_count: false } });
      setIsLiked(false);
    } else {
      updateSong({ songId: currentTrack?.id, data: { like_count: true } });
      setIsLiked(true);
    }
  };

  if (!currentTrack) {
    return <></>;
  }

  return (
    <div
      className={`${className} fixed bottom-0 left-0 right-0 flex w-full justify-center bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] sm:flex-col md:flex-col lg:flex-row xl:flex-row 2xl:flex-row`}
    >
      <div className="flex justify-between p-8 xs:w-full xs:flex-col xs:p-2 sm:w-full sm:flex-col sm:p-2 md:h-[30%] md:w-full md:flex-col md:p-2 lg:h-[90px] lg:w-[92%] lg:flex-row xl:w-[96%] 2xl:w-[1640px]">
        <div className="flex xs:justify-between sm:justify-between md:justify-between lg:items-center lg:justify-normal">
          <div className="flex items-center">
            <img
              src={currentTrack?.image_url || `/img/song.png`}
              alt="cover"
              className="h-14 w-14 rounded lg:h-16 lg:w-16"
            />
            <div className="ml-4 flex flex-col items-start text-white">
              <span className="sm:text-md md:text-md text-xl xs:text-sm">
                {currentTrack?.title}
              </span>
              <span className="text-md flex gap-1 xs:text-xs sm:text-xs">
                <MusicSmallICon />
                <span>{currentTrack?.author?.display_name}</span>
              </span>
            </div>
          </div>
          {/* Small device */}
          <div className="xs:mb-5 xs:flex xs:gap-2 sm:mb-5 sm:flex sm:gap-4 md:mb-5 md:flex md:gap-4 lg:hidden">
            <button onClick={handlePrevious} disabled={currentIndex === 0}>
              <Previous />
            </button>
            <button onClick={togglePlay}>
              {isReady ? isPlay ? <Pause /> : <Play /> : <Loading />}
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === tracks?.length - 1}
            >
              <Next />
            </button>
          </div>
        </div>
        <div className="mt-2 flex items-center space-x-4 xs:justify-between sm:justify-between md:mt-0 md:flex-row md:justify-center lg:flex-row">
          {/* Large device */}
          <div className="xs:hidden sm:hidden md:hidden lg:flex lg:gap-2">
            <button onClick={handlePrevious} disabled={currentIndex === 0}>
              <Previous />
            </button>
            <button onClick={togglePlay}>
              {isReady ? isPlay ? <Pause /> : <Play /> : <Loading />}
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === tracks?.length - 1}
            >
              <Next />
            </button>
          </div>
          {/* Small device */}
          <div className="flex gap-5 lg:hidden">
            {!currentTrack?.is_source && (
              <button className="text-white" onClick={toggleLike}>
                <LikedIconToggle isLiked={isLiked} />
              </button>
            )}
            <TooltipWrapper
              className="ml-8"
              content={
                <Share
                  url={songShareUrl}
                  title={currentTrack?.title}
                  description={
                    currentTrack?.metadata?.gpt_description_prompt ||
                    currentTrack?.metadata?.prompt
                  }
                />
              }
            >
              <ShareIconToggle />
            </TooltipWrapper>
          </div>
          <div className="flex items-center gap-4">
            <audio
              ref={audioRef}
              preload="metadata"
              src={currentTrack?.audio_url}
              onCanPlay={handleCanPlay}
              onCanPlayThroughCapture={handleCanPlay}
              onDurationChange={handleDurationUpdate}
              onLoadedMetadata={handleDurationUpdate}
              onTimeUpdate={handleDurationUpdate}
              onPlaying={() => dispatch(playTrack(true))}
              onPause={() => dispatch(playTrack(false))}
              loop={isRepeating}
              onEnded={handleNext}
            />
            <ProgressBar
              duration={duration}
              currentTime={currentTime}
              handleSeek={handleSeek}
            />
          </div>
          <button onClick={toggleRepeat}>
            <RepeatIcon isRepeating={isRepeating} />
          </button>
        </div>
        {/* Large device */}
        <div className="mt-2 flex items-center space-x-4 xs:hidden sm:hidden md:mt-0 md:hidden lg:flex">
          <button className="text-white" onClick={toggleMute}>
            {isMuted ? <MuteIcon /> : <UnMutedIcon />}
          </button>
          <div className="volume-slider">
            <input
              className="slider mb-4 h-[5px] w-[100px] accent-white"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
            />
          </div>
          {!currentTrack?.is_source && (
            <button className="text-white" onClick={toggleLike}>
              <LikedIconToggle isLiked={isLiked} />
            </button>
          )}
          <TooltipWrapper
            className="mr-8"
            content={
              <Share
                url={songShareUrl}
                title={currentTrack?.title}
                description={
                  currentTrack?.metadata?.gpt_description_prompt ||
                  currentTrack?.metadata?.prompt
                }
              />
            }
          >
            <ShareIconToggle />
          </TooltipWrapper>
        </div>
      </div>
    </div>
  );
};
