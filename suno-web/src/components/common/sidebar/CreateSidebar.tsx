'use client';

import React, { useState, useRef } from 'react';
import {
  CrossXIcon,
  FacebookIcon,
  GradientCoinIcon,
  InfoIcon,
  InstagramIcon,
  TwitterIcon,
  UPloadIcon,
} from '@/components/common/Icons';

interface ISideBarProps {}

export const CreateSideBar: React.FC<ISideBarProps> = ({}) => {
  const [isToggled, setIsToggled] = useState<boolean>(false);
  const [tags, setTags] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState<string>('');
  const [audioSrc, setAudioSrc] = useState<string | null>(null);

  const addTag = (tag: string) => {
    if (!tags.includes(tag)) {
      setTags([...tags, tag]);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      setAudioSrc(fileURL);
      console.log('Selected file:', file);
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && inputValue.trim()) {
      addTag(inputValue.trim());
      setInputValue('');
      event.preventDefault(); // Prevents new line from being added in textarea
    }
  };

  const handleToggle = () => {
    setIsToggled(!isToggled);
  };

  return (
    <div
      className={`bg-[#f0f0f0] p-4 pt-[70px] flex relative
        xs:flex-col xs:p-4 xs:gap-8
        sm:gap-8 max-sm:basis-full max-sm:w-full max-sm:mb-7 sm:flex-col max-sm:flex-col sm:h-[30%] sm:w-full sm:p-4 
        md:flex-col md:gap-8 md:h-[calc(100vh-80px)] 
        lg:flex-col lg:gap-8 lg:h-[calc(100vh-90px)]]`}
    >
      <div className="flex flex-col gap-4">
        {/* Custom Section */}
        <div className="flex justify-between">
          <div className="flex gap-2 items-center">
            <div
              onClick={handleToggle}
              className={`w-10 h-6 border-2 border-black flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${isToggled ? 'bg-white' : 'bg-gray-100'}`}
            >
              <span
                className={` w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${isToggled ? 'translate-x-3 bg-blue-500' : 'bg-black'}`}
              />
            </div>
            <span
              className={`${isToggled ? 'text-gray-900' : 'text-gray-500'} text-2xl font-medium`}
            >
              Custom
            </span>
          </div>
          <div className="text-gray-700 flex items-center">
            <GradientCoinIcon size={35} />
            <span className="font-medium text-xl">10</span>
          </div>
        </div>
        {/* Upload Section */}
        <div className="flex">
          <button
            onClick={handleButtonClick}
            className={`flex items-center gap-4 pl-2 text-2xl font-medium ${isToggled ? 'text-gray-900' : 'text-gray-500'} `}
          >
            <UPloadIcon />
            Upload Audio
          </button>
          <input
            type="file"
            ref={fileInputRef}
            accept="audio/*"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          {audioSrc && (
            <div className="mt-4">
              <audio controls src={audioSrc} className="w-full">
                Your browser does not support the audio element.
              </audio>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        {/* Style Section */}
        <div className="">
          <span
            className={`text-2xl font-medium mb-2 flex items-center ${isToggled ? 'text-gray-900' : 'text-gray-500'} `}
          >
            Style
            <span className="ml-1" title="Information">
              <InfoIcon color={isToggled ? '#111827' : '#6b7280'} />
            </span>
          </span>
          <div className="w-full p-2 mb-2 bg-gray-50 rounded-md">
            <textarea
              placeholder="Enter Style Of Music...."
              value={inputValue}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className="w-full p-2 bg-gray-50 rounded resize-none outline-none"
            ></textarea>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <div
                  key={tag}
                  onClick={() => removeTag(tag)}
                  className="flex justify-between items-center px-2 py-1 text-md rounded cursor-pointer bg-gray-200 gap-1"
                >
                  <span>{tag}</span>
                  <span onClick={() => removeTag(tag)}>
                    <CrossXIcon />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Title Section */}
        <div className="flex flex-col">
          <span
            className={`text-2xl font-medium mb-2 flex items-center ${isToggled ? 'text-gray-900' : 'text-gray-500'} `}
          >
            Title
            <span className="ml-1" title="Information">
              <InfoIcon color={isToggled ? '#111827' : '#6b7280'} />
            </span>
          </span>
          <div className="w-full p-2 rounded mb-2 bg-gray-50">
            <textarea
              placeholder="Give Your Song A Beautiful Title......."
              className="w-full p-2 mb-2 resize-none outline-none bg-gray-50"
            ></textarea>
            <button className="w-full py-2 text-white text-xl bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] font-normal rounded">
              Generate Random
            </button>
          </div>
        </div>
      </div>

      <div className="text-center md:absolute bottom-32 left-[20%] md:left-[15%] lg:left-[20%]">
        <div className="w-full flex flex-col gap-4 justify-center items-center">
          <span className="text-white text-xl font-normal bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-4 rounded-md">
            Credits Left: 233/500
          </span>
          <div className="mt-4 flex justify-center space-x-4">
            <span>
              <FacebookIcon />
            </span>
            <span>
              <TwitterIcon />
            </span>
            <span>
              <InstagramIcon />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
