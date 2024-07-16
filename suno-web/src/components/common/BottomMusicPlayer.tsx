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
} from '../ui/icons';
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
    <div className="fixed bottom-0 md:w-[100%] left-0 right-0 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-1 flex flex-col md:flex-row sm:flex-col items-center justify-between xl:flex-row 2xl:flex-row md:h-[140px] lg:h-[15%] sm:h-[15%]">
      <div className="flex items-center ml-16">
        <img
          src="https://s3-alpha-sig.figma.com/img/8f3a/7b51/71172a0a5a6735fa66f19499fb9dab54?Expires=1721001600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M1ZuDrKQJqX0Aop9ppC43uCUNcGpJxFWcoz05FeQELPkqFBupGFTDSDiqXyzGL1-fL3Hcxv-1SDPUxCJZRJHsteiDBEvcJ2XKKstMo4b07zkPewJtUZFlgGjFzXrlV3dtzclsXUQL2SCvugaovmUgRSuKpDWYcjZNgXmXTfR9FyLQJ7UyvwkNpBr0TnSqTyqxEisjpWQWhXRCASQJSpXzMgbPFR96EwHV3WMRWjv2M2j3WkoD2EY4GUHqIWbyxPRFyO4DNAW6qPTFSSfzqTX25cAb1OnGOpQXKvBJmpAkll95AG7NO778ljs4mTRvavHSiQ09OMVwOHM06cqEQ8FtA__"
          alt="cover"
          className="w-12 h-12 rounded"
        />
        <div className="ml-4 text-white">
          <h4>Magenta Riddim</h4>
          <p className="ml-6">DJ Snake</p>
          <MusicSmallICon />
        </div>
      </div>
      <div className="md:w-[40%] max-sm:w-[30%] flex flex-col md:flex-row items-center md:justify-between space-x-4 mt-2 md:mt-0">
        <div>
          <button onClick={handleClick} disabled={currentIndex === 0}>
            <Previous />
          </button>
        </div>
        <div>
          <button onClick={togglePlay}>
            {isPlaying ? <Pause /> : <Play />}
          </button>
        </div>
        <div>
          <button onClick={handleNext}>
            <Next />
          </button>
        </div>
        {/* <div>
          <p>Current Item: {items[currentIndex]}</p>
        </div> */}

        <div>
          <audio
            ref={audioRef}
            src={`path/to/your/media/${items[currentIndex]}.mp3`}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleTimeUpdate} // Update duration on load
          />
          <div className="progress-bar-container">
            <div className="progress-bar" ref={progressBarRef} />
          </div>
          <p>{formatTime(currentTime)}</p>
        </div>

        <div className="">
          <input
            className="w-[250px] h-[5px] mb-4 md:w-[100px]"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={currentTime}
            onChange={handleSeek}
          />
        </div>
        <p>{formatTime(duration)}</p>
        <button onClick={toggleRepeat}>
          <RepeatIcon isRepeating={isRepeating} />
        </button>
      </div>
      <div className="md:w-[25%] flex items-center space-x-4 mt-2 md:mt-0">
        <button className="text-white" onClick={toggleMute}>
          {isMuted ? <MuteIcon /> : <UnMutedIcon />}
        </button>
        <div className="volume-slider">
          <input
            className="w-[100px] h-[5px] mb-4"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
          />
        </div>
        <div className="md:w-[20%] md:mr[10px] flex items-center space-x-4 text-white">
          <button className="text-white" onClick={toggleLike}>
            <LikedIconToggle isLiked={isLiked} />
          </button>
          <button className="text-white" onClick={toggleShare}>
            <ShareIconToggle isShared={isShared} />
          </button>
          <button className="text-white ">
            <svg
              width="24"
              height="5"
              viewBox="0 0 24 5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse cx="2.6087" cy="2.5" rx="2.6087" ry="2.5" fill="white" />
              <ellipse
                cx="12.0003"
                cy="2.5"
                rx="2.6087"
                ry="2.5"
                fill="white"
              />
              <ellipse
                cx="21.3909"
                cy="2.5"
                rx="2.6087"
                ry="2.5"
                fill="white"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
export default BottomMusicPlayer;
