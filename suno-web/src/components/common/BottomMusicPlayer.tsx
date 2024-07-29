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

const BottomMusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.5); // Initial volume
  const [isRepeating, setIsRepeating] = useState(false); // Repeat state
  const audioRef = useRef<HTMLAudioElement>(null); // Reference to the <audio> element
  const progressBarRef = useRef<HTMLDivElement>(null); // Reference to the progress bar element
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isShared, setIsShared] = useState<boolean>(false);

  const items = ['Item 1', 'Item 2', 'Item 3']; // Example array of items

  useEffect(() => {
    // Update audio volume when volume state changes
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleClick = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleLike = () => {
    setIsLiked(!isLiked);
  };

  const toggleShare = () => {
    setIsShared(!isShared);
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

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration);
      // Update progress bar
      if (progressBarRef.current) {
        const progress =
          (audioRef.current.currentTime / audioRef.current.duration) * 100;
        progressBarRef.current.style.width = `${progress}%`;
      }
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    setVolume(0.5);
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(event.target.value);
    setVolume(newVolume);
  };

  return (
    <div className="w-full fixed bottom-0 left-0 right-0 flex justify-center md:flex-col sm:flex-col lg:flex-row xl:flex-row 2xl:flex-row bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]">
      <div className="xs:w-full sm:w-full md:w-full lg:w-[92%] xl:w-[96%] 2xl:w-[1640px] p-8 xs:p-2 sm:p-2 md:p-2 flex justify-between md:h-[30%] lg:h-[90px] lg:flex-row md:flex-col sm:flex-col xs:flex-col">
        <div className="flex lg:items-center md:justify-between sm:justify-between xs:justify-between lg:justify-normal">
          <div className="flex items-center">
            <img
              src="/img/song.png"
              alt="cover"
              className="w-14 h-14 lg:w-16 lg:h-16 rounded"
            />
            <div className="ml-4 text-white flex flex-col items-start">
              <span className="text-xl xs:text-sm sm:text-md md:text-md">
                Magenta Riddim
              </span>
              <span className="text-md xs:text-xs sm:text-xs flex gap-1">
                <MusicSmallICon />
                <span> DJ Snake</span>
              </span>
            </div>
          </div>
          <div className="md:flex md:gap-4 sm:flex sm:gap-4 xs:flex xs:gap-2 xs:mb-5 sm:mb-5 md:mb-5 lg:hidden">
            <button onClick={handleClick} disabled={currentIndex === 0}>
              <Previous />
            </button>
            <button onClick={togglePlay}>
              {isPlaying ? <Pause /> : <Play />}
            </button>
            <button onClick={handleNext}>
              <Next />
            </button>
          </div>
        </div>
        <div className="flex md:flex-row lg:flex-row items-center xs:justify-between sm:justify-between md:justify-center space-x-4 mt-2 md:mt-0">
          <div className="md:hidden sm:hidden xs:hidden lg:flex lg:gap-2">
            <button onClick={handleClick} disabled={currentIndex === 0}>
              <Previous />
            </button>
            <button onClick={togglePlay}>
              {isPlaying ? <Pause /> : <Play />}
            </button>
            <button onClick={handleNext}>
              <Next />
            </button>
          </div>
          <div className="flex gap-5 lg:hidden">
            <button className="text-white" onClick={toggleLike}>
              <LikedIconToggle isLiked={isLiked} />
            </button>
            <button className="text-white" onClick={toggleShare}>
              <ShareIconToggle isShared={isShared} />
            </button>
          </div>
          <div className="flex gap-4 items-center">
            <audio
              ref={audioRef}
              src={`path/to/your/media/${items[currentIndex]}.mp3`}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleTimeUpdate} // Update duration on load
            />
            <span className="text-white">{formatTime(currentTime)}</span>
            <input
              className="slider xs:w-[auto] w-[250px] lg:w-[200px] h-[5px]"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={currentTime}
              onChange={handleSeek}
            />
            <span className="text-white">{formatTime(duration)}</span>
          </div>
          <button onClick={toggleRepeat}>
            <RepeatIcon isRepeating={isRepeating} />
          </button>
        </div>
        <div className="flex items-center space-x-4 mt-2 md:mt-0 xs:hidden sm:hidden md:hidden lg:flex">
          <button className="text-white" onClick={toggleMute}>
            {isMuted ? <MuteIcon /> : <UnMutedIcon />}
          </button>
          <div className="volume-slider">
            <input
              className="slider w-[100px] h-[5px] mb-4 accent-white"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
            />
          </div>
          <button className="text-white" onClick={toggleLike}>
            <LikedIconToggle isLiked={isLiked} />
          </button>
          <button className="text-white" onClick={toggleShare}>
            <ShareIconToggle isShared={isShared} />
          </button>
        </div>
      </div>
    </div>
  );
};
export default BottomMusicPlayer;
