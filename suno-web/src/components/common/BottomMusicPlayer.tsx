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
    <div className="fixed bottom-0 left-0 right-0 flex w-full justify-center bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] sm:flex-col md:flex-col lg:flex-row xl:flex-row 2xl:flex-row">
      <div className="flex justify-between p-8 xs:w-full xs:flex-col xs:p-2 sm:w-full sm:flex-col sm:p-2 md:h-[30%] md:w-full md:flex-col md:p-2 lg:h-[90px] lg:w-[92%] lg:flex-row xl:w-[96%] 2xl:w-[1640px]">
        <div className="flex xs:justify-between sm:justify-between md:justify-between lg:items-center lg:justify-normal">
          <div className="flex items-center">
            <img
              src="/img/song.png"
              alt="cover"
              className="h-14 w-14 rounded lg:h-16 lg:w-16"
            />
            <div className="ml-4 flex flex-col items-start text-white">
              <span className="sm:text-md md:text-md text-xl xs:text-sm">
                Magenta Riddim
              </span>
              <span className="text-md flex gap-1 xs:text-xs sm:text-xs">
                <MusicSmallICon />
                <span> DJ Snake</span>
              </span>
            </div>
          </div>
          <div className="xs:mb-5 xs:flex xs:gap-2 sm:mb-5 sm:flex sm:gap-4 md:mb-5 md:flex md:gap-4 lg:hidden">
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
        <div className="mt-2 flex items-center space-x-4 xs:justify-between sm:justify-between md:mt-0 md:flex-row md:justify-center lg:flex-row">
          <div className="xs:hidden sm:hidden md:hidden lg:flex lg:gap-2">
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
          <div className="flex items-center gap-4">
            <audio
              ref={audioRef}
              src={`path/to/your/media/${items[currentIndex]}.mp3`}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleTimeUpdate} // Update duration on load
            />
            <span className="text-white">{formatTime(currentTime)}</span>
            <input
              className="slider h-[5px] w-[250px] xs:w-[auto] lg:w-[200px]"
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
