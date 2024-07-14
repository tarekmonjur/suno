'use client';
import React, { useState, useRef } from 'react';

const SideBar: React.FC = () => {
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
    <div className="max-sm:w-[100%] max-sm:mb-7 xl:h-[70%] md:h-[71%]  max-sm:basis[100%] mt-[50px] lg:w-[320px] shrink p-4 bg-gray-100 rounded-lg shadow-md overflow-y-auto h-[400px] sm:h-[-1%]">
      <div className="flex items-center justify-between max-md:justify-around overflow-y-auto">
        <label className="flex items-center relative bottom-3">
          {/* <input type="checkbox" className="form-checkbox" /> */}

          <div
            onClick={handleToggle}
            className={`w-10 h-6 border-2 border-black flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
              isToggled ? 'bg-blue-500' : 'bg-gray-100'
            }`}
          >
            <div
              className={`bg-black w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                isToggled ? 'translate-x-6' : ''
              }`}
            />
          </div>

          <span className="ml-2 text-gray-700">Custom</span>
        </label>
        <div className="text-gray-700 flex relative">
         
          <svg
            width="48"
            height="30"
            viewBox="0 0 48 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.625 23.2499C19.6455 23.2499 21.3585 22.6807 22.5 21.7417V22.4999C22.5 24.2099 20.4045 25.4999 17.625 25.4999C14.8455 25.4999 12.75 24.2099 12.75 22.4999C12.75 22.2502 12.75 21.9944 12.75 21.7417C13.8915 22.6807 15.6045 23.2499 17.625 23.2499Z"
              fill="url(#paint0_linear_789_8706)"
            />
            <path
              d="M17.625 19.4999C19.6455 19.4999 21.3585 18.9307 22.5 17.9917V18.7499C22.5 20.4599 20.4045 21.7499 17.625 21.7499C14.8455 21.7499 12.75 20.4599 12.75 18.7499C12.75 18.5002 12.75 18.2444 12.75 17.9917C13.8915 18.9307 15.6045 19.4999 17.625 19.4999Z"
              fill="url(#paint1_linear_789_8706)"
            />
            <path
              d="M17.625 15.7499C19.6455 15.7499 21.3585 15.1807 22.5 14.2417V14.9999C22.5 16.7099 20.4045 17.9999 17.625 17.9999C14.8455 17.9999 12.75 16.7099 12.75 14.9999C12.75 14.7502 12.75 14.4944 12.75 14.2417C13.8915 15.1807 15.6045 15.7499 17.625 15.7499Z"
              fill="url(#paint2_linear_789_8706)"
            />
            <path
              d="M12.75 7.5C12.75 5.79 14.8455 4.5 17.625 4.5C20.4045 4.5 22.5 5.79 22.5 7.5C22.5 9.21 20.4045 10.5 17.625 10.5C14.8455 10.5 12.75 9.21 12.75 7.5Z"
              fill="url(#paint3_linear_789_8706)"
            />
            <path
              d="M17.625 11.9999C19.6455 11.9999 21.3585 11.4307 22.5 10.4917V11.2499C22.5 12.9599 20.4045 14.2499 17.625 14.2499C14.8455 14.2499 12.75 12.9599 12.75 11.2499C12.75 11.0002 12.75 10.7444 12.75 10.4917C13.8915 11.4307 15.6045 11.9999 17.625 11.9999Z"
              fill="url(#paint4_linear_789_8706)"
            />
            <path
              d="M6.375 23.2499C8.3955 23.2499 10.1085 22.6807 11.25 21.7417V22.4999C11.25 24.2099 9.1545 25.4999 6.375 25.4999C3.5955 25.4999 1.5 24.2099 1.5 22.4999C1.5 22.2502 1.5 21.9944 1.5 21.7417C2.6415 22.6807 4.3545 23.2499 6.375 23.2499Z"
              fill="url(#paint5_linear_789_8706)"
            />
            <path
              d="M11.25 15C11.25 16.71 9.1545 18 6.375 18C3.5955 18 1.5 16.71 1.5 15C1.5 13.29 3.5955 12 6.375 12C9.1545 12 11.25 13.29 11.25 15Z"
              fill="url(#paint6_linear_789_8706)"
            />
            <path
              d="M6.375 19.4999C8.3955 19.4999 10.1085 18.9307 11.25 17.9917V18.7499C11.25 20.4599 9.1545 21.7499 6.375 21.7499C3.5955 21.7499 1.5 20.4599 1.5 18.7499C1.5 18.5002 1.5 18.2444 1.5 17.9917C2.6415 18.9307 4.3545 19.4999 6.375 19.4999Z"
              fill="url(#paint7_linear_789_8706)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_789_8706"
                x1="22.0562"
                y1="22.981"
                x2="13.4031"
                y2="22.981"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#24AFD5" />
                <stop offset="0.510417" stop-color="#3E41F1" />
                <stop offset="1" stop-color="#E2335E" />
              </linearGradient>
              <linearGradient
                id="paint1_linear_789_8706"
                x1="22.0562"
                y1="19.231"
                x2="13.4031"
                y2="19.231"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#24AFD5" />
                <stop offset="0.510417" stop-color="#3E41F1" />
                <stop offset="1" stop-color="#E2335E" />
              </linearGradient>
              <linearGradient
                id="paint2_linear_789_8706"
                x1="22.0562"
                y1="15.481"
                x2="13.4031"
                y2="15.481"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#24AFD5" />
                <stop offset="0.510417" stop-color="#3E41F1" />
                <stop offset="1" stop-color="#E2335E" />
              </linearGradient>
              <linearGradient
                id="paint3_linear_789_8706"
                x1="22.0562"
                y1="6.47852"
                x2="13.4031"
                y2="6.47852"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#24AFD5" />
                <stop offset="0.510417" stop-color="#3E41F1" />
                <stop offset="1" stop-color="#E2335E" />
              </linearGradient>
              <linearGradient
                id="paint4_linear_789_8706"
                x1="22.0562"
                y1="11.731"
                x2="13.4031"
                y2="11.731"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#24AFD5" />
                <stop offset="0.510417" stop-color="#3E41F1" />
                <stop offset="1" stop-color="#E2335E" />
              </linearGradient>
              <linearGradient
                id="paint5_linear_789_8706"
                x1="10.8062"
                y1="22.981"
                x2="2.15313"
                y2="22.981"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#24AFD5" />
                <stop offset="0.510417" stop-color="#3E41F1" />
                <stop offset="1" stop-color="#E2335E" />
              </linearGradient>
              <linearGradient
                id="paint6_linear_789_8706"
                x1="10.8062"
                y1="13.9785"
                x2="2.15313"
                y2="13.9785"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#24AFD5" />
                <stop offset="0.510417" stop-color="#3E41F1" />
                <stop offset="1" stop-color="#E2335E" />
              </linearGradient>
              <linearGradient
                id="paint7_linear_789_8706"
                x1="10.8062"
                y1="19.231"
                x2="2.15313"
                y2="19.231"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#24AFD5" />
                <stop offset="0.510417" stop-color="#3E41F1" />
                <stop offset="1" stop-color="#E2335E" />
              </linearGradient>
            </defs>
          </svg>
          <span className='font-extrabold  relative right-5 h-[10vh] '>10</span>
        </div>
      </div>
      <div>
        <button
          onClick={handleButtonClick}
          className="w-[150px] max-sm:items-start max-sm:justify-between mt-6 sm:mr-[16rem] sm:relative sm:left-[20%] text-gray-500 flex items-center justify-between sm:h[-0%]"
        >
          Upload Audio
          <svg
            width="21"
            height="24"
            viewBox="0 0 21 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.875 23.5H20.125V20.75H0.875V23.5ZM0.875 9.75H6.375V18H14.625V9.75H20.125L10.5 0.125L0.875 9.75Z"
              fill="#232323"
            />
          </svg>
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

      <div className="max-w-[28rem] mx-auto bg-white p-6 rounded-lg shadow-md space-y-6">
        {/* <!-- Style Section --> */}
        <div>
          <h2 className="text-lg font-semibold mb-2 flex items-center">
            Style
            <span className="ml-1 text-gray-400" title="Information">
              ⓘ
            </span>
          </h2>
          <div className="w-full p-2 border rounded mb-2">
            <textarea
              placeholder="Enter Style Of Music...."
              value={inputValue}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              className="w-full p-2 border rounded mb-2 resize-none"
            ></textarea>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  onClick={() => removeTag(tag)}
                  className="px-2 py-1 flex justify-between bg-gray-200 rounded cursor-pointer"
                >
                  {tag}
                  <svg
                    onClick={() => removeTag(tag)}
                    className="ml-2 mt-2 text-gray-500 w-[15px] h-[10px]"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 1L1 15M1 1L15 15"
                      stroke="#4D4D4D"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* <!-- Title Section --> */}
        <div>
          <h2 className="text-lg font-semibold mb-2 flex items-center">
            Title
            <span className="ml-1 text-gray-400" title="Information">
              ⓘ
            </span>
          </h2>
          <div className="w-full p-2 border rounded mb-2">
            <textarea
              placeholder="Give Your Song A Beautiful Title......."
              className="w-full p-2 border rounded mb-2 resize-none"
            ></textarea>
            <button className="w-full py-2 text-white bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] font-semibold rounded bg-custom-gradient">
              Generate Random
            </button>
          </div>
        </div>
      </div>
      <div className="mt-6 text-center">
        <p className="text-white-700 bg-custom-gradient p-2 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] md:w-[80%] md:ml-6 md:rounded">
          Credits Left: 233/500
        </p>
        <div className="mt-4 flex justify-center space-x-4">
          <svg
            width="160"
            height="40"
            viewBox="0 0 160 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_789_8643)">
              <path
                d="M150.625 0H129.375C124.197 0 120 4.19733 120 9.375V30.625C120 35.8027 124.197 40 129.375 40H150.625C155.803 40 160 35.8027 160 30.625V9.375C160 4.19733 155.803 0 150.625 0Z"
                fill="url(#paint0_radial_789_8643)"
              />
              <path
                d="M150.625 0H129.375C124.197 0 120 4.19733 120 9.375V30.625C120 35.8027 124.197 40 129.375 40H150.625C155.803 40 160 35.8027 160 30.625V9.375C160 4.19733 155.803 0 150.625 0Z"
                fill="url(#paint1_radial_789_8643)"
              />
              <path
                d="M140.001 4.375C135.758 4.375 135.225 4.39359 133.559 4.46938C131.895 4.54563 130.76 4.80891 129.766 5.19531C128.739 5.59438 127.867 6.12828 126.998 6.99703C126.129 7.86562 125.595 8.73734 125.195 9.76469C124.808 10.7584 124.544 11.8944 124.469 13.557C124.395 15.2238 124.375 15.7566 124.375 20.0002C124.375 24.2438 124.394 24.7747 124.469 26.4412C124.546 28.1047 124.809 29.2402 125.195 30.2336C125.595 31.2614 126.129 32.1331 126.997 33.0016C127.866 33.8708 128.737 34.4059 129.764 34.805C130.759 35.1914 131.894 35.4547 133.557 35.5309C135.224 35.6067 135.756 35.6253 140 35.6253C144.243 35.6253 144.774 35.6067 146.441 35.5309C148.104 35.4547 149.241 35.1914 150.235 34.805C151.263 34.4059 152.133 33.8708 153.001 33.0016C153.87 32.1331 154.404 31.2614 154.805 30.2341C155.189 29.2402 155.452 28.1044 155.531 26.4416C155.605 24.775 155.625 24.2438 155.625 20.0002C155.625 15.7566 155.605 15.2241 155.531 13.5573C155.452 11.8939 155.189 10.7586 154.805 9.76516C154.404 8.73734 153.87 7.86562 153.001 6.99703C152.132 6.12797 151.263 5.59406 150.234 5.19547C149.238 4.80891 148.102 4.54547 146.439 4.46938C144.772 4.39359 144.241 4.375 139.997 4.375H140.001ZM138.6 7.19078C139.016 7.19016 139.48 7.19078 140.001 7.19078C144.173 7.19078 144.668 7.20578 146.315 7.28063C147.839 7.35031 148.666 7.60484 149.216 7.81875C149.946 8.10188 150.465 8.44047 151.012 8.9875C151.559 9.53438 151.897 10.0552 152.181 10.7844C152.395 11.3344 152.65 12.1613 152.719 13.6847C152.794 15.3319 152.81 15.8266 152.81 19.9966C152.81 24.1666 152.794 24.6614 152.719 26.3084C152.65 27.8319 152.395 28.6587 152.181 29.2089C151.898 29.9381 151.559 30.4573 151.012 31.0039C150.465 31.5508 149.946 31.8892 149.216 32.1725C148.666 32.3873 147.839 32.6413 146.315 32.7109C144.668 32.7858 144.173 32.802 140.001 32.802C135.829 32.802 135.335 32.7858 133.688 32.7109C132.164 32.6406 131.337 32.3861 130.786 32.1722C130.057 31.8889 129.536 31.5505 128.989 31.0036C128.442 30.4567 128.104 29.9372 127.82 29.2077C127.606 28.6575 127.351 27.8306 127.282 26.3072C127.207 24.66 127.192 24.1653 127.192 19.9927C127.192 15.8202 127.207 15.328 127.282 13.6808C127.352 12.1573 127.606 11.3305 127.82 10.7797C128.103 10.0505 128.442 9.52969 128.989 8.98281C129.536 8.43594 130.057 8.09734 130.786 7.81359C131.337 7.59875 132.164 7.34484 133.688 7.27484C135.129 7.20969 135.688 7.19016 138.6 7.18687V7.19078ZM148.342 9.78516C147.307 9.78516 146.467 10.6242 146.467 11.6595C146.467 12.6947 147.307 13.5345 148.342 13.5345C149.377 13.5345 150.217 12.6947 150.217 11.6595C150.217 10.6244 149.377 9.78453 148.342 9.78453V9.78516ZM140.001 11.9759C135.57 11.9759 131.977 15.5688 131.977 20.0002C131.977 24.4316 135.57 28.0227 140.001 28.0227C144.433 28.0227 148.024 24.4316 148.024 20.0002C148.024 15.5689 144.433 11.9759 140.001 11.9759H140.001ZM140.001 14.7917C142.878 14.7917 145.21 17.1234 145.21 20.0002C145.21 22.8766 142.878 25.2086 140.001 25.2086C137.125 25.2086 134.793 22.8766 134.793 20.0002C134.793 17.1234 137.125 14.7917 140.001 14.7917Z"
                fill="white"
              />
            </g>
            <path
              d="M36.453 1.50928H3.5499C2.4229 1.50928 1.50928 2.4229 1.50928 3.5499V36.453C1.50928 37.58 2.4229 38.4937 3.5499 38.4937H36.453C37.58 38.4937 38.4937 37.58 38.4937 36.453V3.5499C38.4937 2.4229 37.58 1.50928 36.453 1.50928Z"
              fill="#3D5A98"
            />
            <path
              d="M27.0251 38.4907V24.1688H31.8313L32.5501 18.5875H27.0251V15.025C27.0251 13.4094 27.4751 12.3063 29.7907 12.3063H32.747V7.30628C31.3154 7.15736 29.8768 7.08642 28.4376 7.09378C24.1813 7.09378 21.2501 9.68753 21.2501 14.4719V18.5875H16.4438V24.1688H21.2501V38.4907H27.0251Z"
              fill="white"
            />
            <g clip-path="url(#clip1_789_8643)">
              <path
                d="M90.625 0H69.375C64.1973 0 60 4.19733 60 9.375V30.625C60 35.8027 64.1973 40 69.375 40H90.625C95.8027 40 100 35.8027 100 30.625V9.375C100 4.19733 95.8027 0 90.625 0Z"
                fill="white"
              />
              <path
                d="M90.625 0H69.375C64.1973 0 60 4.19733 60 9.375V30.625C60 35.8027 64.1973 40 69.375 40H90.625C95.8027 40 100 35.8027 100 30.625V9.375C100 4.19733 95.8027 0 90.625 0Z"
                fill="#1D9BF0"
              />
              <path
                d="M91.1831 14.283C91.2003 14.5309 91.2003 14.7789 91.2003 15.0292C91.2003 22.6537 85.3959 31.4472 74.7823 31.4472V31.4425C71.6469 31.447 68.5764 30.549 65.9375 28.8558C66.3934 28.9106 66.8516 28.938 67.3109 28.9391C69.9097 28.9411 72.4337 28.0695 74.4773 26.4642C73.2732 26.4415 72.1064 26.043 71.1398 25.3246C70.1733 24.6061 69.4554 23.6036 69.0866 22.4572C69.9511 22.6239 70.8423 22.5899 71.6916 22.3578C68.9997 21.8139 67.063 19.4487 67.063 16.7019V16.6287C67.8655 17.0757 68.7636 17.3234 69.6817 17.3509C67.1464 15.6564 66.3648 12.2834 67.8958 9.64624C69.3444 11.4289 71.1519 12.8869 73.2007 13.9255C75.2495 14.9641 77.4939 15.56 79.7881 15.6747C79.5594 14.6901 79.5932 13.6626 79.8861 12.6952C80.179 11.7277 80.7208 10.8541 81.4573 10.1617C83.7814 7.97702 87.4366 8.08906 89.6213 10.4119C90.9134 10.1567 92.1526 9.68302 93.2855 9.01109C92.8547 10.3471 91.9533 11.4812 90.7489 12.2023C91.8928 12.0676 93.0098 11.7614 94.0625 11.2941C93.2881 12.4537 92.3131 13.4658 91.1831 14.283Z"
                fill="white"
              />
            </g>
            <defs>
              <radialGradient
                id="paint0_radial_789_8643"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(130.625 43.0808) rotate(-90) scale(39.643 36.8711)"
              >
                <stop stop-color="#FFDD55" />
                <stop offset="0.1" stop-color="#FFDD55" />
                <stop offset="0.5" stop-color="#FF543E" />
                <stop offset="1" stop-color="#C837AB" />
              </radialGradient>
              <radialGradient
                id="paint1_radial_789_8643"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(113.3 2.88141) rotate(78.681) scale(17.7206 73.045)"
              >
                <stop stop-color="#3771C8" />
                <stop offset="0.128" stop-color="#3771C8" />
                <stop offset="1" stop-color="#6600FF" stop-opacity="0" />
              </radialGradient>
              <clipPath id="clip0_789_8643">
                <rect
                  width="40"
                  height="40"
                  fill="white"
                  transform="translate(120)"
                />
              </clipPath>
              <clipPath id="clip1_789_8643">
                <rect
                  width="40"
                  height="40"
                  fill="white"
                  transform="translate(60)"
                />
              </clipPath>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
