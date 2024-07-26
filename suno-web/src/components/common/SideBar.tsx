// 'use client';
// import React, { useState, useRef } from 'react';
// import { GradientCoinIcon, SocialMediaIcon, UPloadIcon } from '../ui/icons';

// const SideBar = ({ varient = false }) => {
//   const [isToggled, setIsToggled] = useState<boolean>(false);
//   const [tags, setTags] = useState<string[]>([]);
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [inputValue, setInputValue] = useState<string>('');
//   const [audioSrc, setAudioSrc] = useState<string | null>(null);

//   const addTag = (tag: string) => {
//     if (!tags.includes(tag)) {
//       setTags([...tags, tag]);
//     }
//   };

//   const handleButtonClick = () => {
//     fileInputRef.current?.click();
//   };

//   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       const fileURL = URL.createObjectURL(file);
//       setAudioSrc(fileURL);
//       console.log('Selected file:', file);
//     }
//   };

//   const removeTag = (tag: string) => {
//     setTags(tags.filter((t) => t !== tag));
//   };

//   const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
//     setInputValue(event.target.value);
//   };

//   const handleKeyPress = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
//     if (event.key === 'Enter' && inputValue.trim()) {
//       addTag(inputValue.trim());
//       setInputValue('');
//       event.preventDefault(); // Prevents new line from being added in textarea
//     }
//   };

//   const handleToggle = () => {
//     setIsToggled(!isToggled);
//   };

//   return (
//     <div className="max-sm:w-[100%] max-sm:mb-7 xl:h-[70%] md:h-[71%]  max-sm:basis[100%] mt-[50px] lg:w-[320px] shrink p-4 bg-gray-100 rounded-lg shadow-md overflow-y-auto h-[400px] sm:h-[-1%]">
//       {varient ? (
//         <>
//           <div className="flex ml-[30px] items-center justify-between max-md:justify-around">
//             <label className="flex items-center relative bottom-3">
//               <div
//                 onClick={handleToggle}
//                 className={`w-10 h-6 border-2 border-black flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
//                   isToggled ? 'bg-blue-500' : 'bg-gray-100'
//                 }`}
//               >
//                 <div
//                   className={`bg-black w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
//                     isToggled ? 'translate-x-3' : ''
//                   }`}
//                 />
//               </div>

//               <span className="ml-2 text-gray-700 font-bold">Custom</span>
//             </label>
//             <div className="text-gray-700 flex relative 2xl:mt-[40px]">
//              <GradientCoinIcon />
//               <span className="font-extrabold  relative right-5 h-[10vh] ">
//                 10
//               </span>
//             </div>
//           </div>
//           <div>
//             <button
//               onClick={handleButtonClick}
//               className="w-[150px] max-sm:items-start max-sm:justify-between mt-6 sm:mr-[16rem] sm:relative sm:left-[10%] text-gray-500 flex items-center justify-between sm:h[-0%]"
//             >
//               Upload Audio
//               <UPloadIcon/>
//             </button>
//             <input
//               type="file"
//               ref={fileInputRef}
//               accept="audio/*"
//               style={{ display: 'none' }}
//               onChange={handleFileChange}
//             />
//             {audioSrc && (
//               <div className="mt-4">
//                 <audio controls src={audioSrc} className="w-full">
//                   Your browser does not support the audio element.
//                 </audio>
//               </div>
//             )}
//           </div>

//           <div className="max-w-[28rem] bg-gray-[100] p-6 rounded-lg  space-y-6  justify-evenly flex flex-col md:gap-y-[0rem]">
//             {/* <!-- Style Section --> */}
//             <div>
//               <h2 className="text-lg font-semibold mb-2 flex items-center">
//                 Style
//                 <span className="ml-1 text-gray-400" title="Information">
//                   ⓘ
//                 </span>
//               </h2>
//               <div className="w-full p-2 mb-2 bg-gray-50  rounded-md">
//                 <textarea
//                   placeholder="Enter Style Of Music...."
//                   value={inputValue}
//                   onChange={handleInputChange}
//                   onKeyPress={handleKeyPress}
//                   className="w-full p-2 bg-gray-50 rounded mb-2 resize-none outline-none"
//                 ></textarea>
//                 <div className="flex flex-wrap gap-2">
//                   {tags.map((tag) => (
//                     <span
//                       key={tag}
//                       onClick={() => removeTag(tag)}
//                       className="px-2 py-1 flex justify-betwee rounded cursor-pointer bg-gray-200"
//                     >
//                       {tag}
//                       <svg
//                         onClick={() => removeTag(tag)}
//                         className="ml-2 mt-2 text-gray-500 w-[15px] h-[10px]"
//                         width="16"
//                         height="16"
//                         viewBox="0 0 16 16"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                       >
//                         <path
//                           d="M15 1L1 15M1 1L15 15"
//                           stroke="#4D4D4D"
//                           stroke-width="1.5"
//                           stroke-linecap="round"
//                           stroke-linejoin="round"
//                         />
//                       </svg>
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* <!-- Title Section --> */}
//             <div className="flex flex-col gap-y[10rem]">
//               <h2 className="text-lg font-semibold mb-2 flex items-center">
//                 Title
//                 <span className="ml-1 text-gray-400" title="Information">
//                   ⓘ
//                 </span>
//               </h2>
//               <div className="w-full p-2  rounded mb-2 bg-gray-50">
//                 <textarea
//                   placeholder="Give Your Song A Beautiful Title......."
//                   className="w-full p-2  mb-2 resize-none outline-none bg-gray-50"
//                 ></textarea>
//                 <button className="w-full py-2 text-white bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] font-semibold rounded bg-custom-gradient">
//                   Generate Random
//                 </button>
//               </div>
//             </div>
//           </div>
//           <div className="mt-6 text-center">
//             <p className="text-white-700 bg-custom-gradient p-2 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] md:w-[76%] md:ml-[2rem] md:rounded">
//               Credits Left: 233/500
//             </p>
//             <div className="mt-4 flex justify-center space-x-4">
//               <SocialMediaIcon/>
//             </div>
//           </div>
//         </>
//       ) : (
//         <>
//           <div className="w-1/5 bg-gradient-to-b bg-gray-100 text-white p-4 flex sm:flex-col justify-between h-[90%]">
//             <div>
//               <h1 className="text-2xl font-bold mb-6 sm:text-2xl"></h1>
//               <ul className="space-y-6">
//                 <li className="py-2 font-poppins">
//                   <a
//                     href="#"
//                     className="flex items-center justify-center space-x-2 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded py-2"
//                   >
//                     <span className="text-white">Songs</span>
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#"
//                     className="flex items-center justify-center space-x-2"
//                   >
//                     <span className="text-black font-bold">Playlists</span>
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#"
//                     className="flex items-center justify-center space-x-2"
//                   >
//                     <span className="text-black font-bold">Following</span>
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="#"
//                     className="flex items-center justify-center space-x-2"
//                   >
//                     <span className="text-black font-bold">Followers</span>
//                   </a>
//                 </li>
//               </ul>
//             </div>
//             <div className="flex relative bottom-12">
//              <SocialMediaIcon/>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default SideBar;

'use client';
import React, { useState, useRef } from 'react';
import { GradientCoinIcon, SocialMediaIcon, UPloadIcon } from '../ui/icons';

interface SideBarProps {
  variant?: boolean;
}

const SideBar: React.FC<SideBarProps> = ({ variant = false }) => {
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
      className={`max-sm:w-full max-sm:mb-7 md:flex-row lg:flex-row lg:justify-between max-sm:basis-full md:h-[calc(100vh-60px)] lg:h-[calc(100vh-80px)] p-8 xl:pl-6 xl:pr-6 lg:pl-4 lg:pr-4 bg-[#efeded] sm:flex sm:flex-col max-sm:flex-col sm:h-[30%] sm:w-full lg:w-[20%] xl:w-[16%] pt-[80px] sm:p-2 sm:pl-0 sm:pr-0 xs:p-2 xs:pl-0 xs:pr-0`}
    >
      {variant ? (
        <>
          <div className="flex items-center justify-between ml-8 max-md:justify-around">
            <label className="flex items-center relative bottom-3">
              <div
                onClick={handleToggle}
                className={`w-10 h-6 border-2 border-black flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                  isToggled ? 'bg-blue-500' : 'bg-gray-100'
                }`}
              >
                <div
                  className={`bg-black w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                    isToggled ? 'translate-x-3' : ''
                  }`}
                />
              </div>
              <span className="ml-2 text-gray-700 font-bold">Custom</span>
            </label>
            <div className="text-gray-700 flex relative 2xl:mt-10">
              <GradientCoinIcon />
              <span className="font-extrabold relative right-5 h-[10vh]">
                10
              </span>
            </div>
          </div>
          <div>
            <button
              onClick={handleButtonClick}
              className="w-36 mt-6 sm:mr-64 sm:relative sm:left-10 text-gray-500 flex items-center justify-between"
            >
              Upload Audio
              <UPloadIcon />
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

          <div className="max-w-md bg-gray-100 p-6 rounded-lg space-y-6 flex flex-col">
            {/* Style Section */}
            <div>
              <h2 className="text-lg font-semibold mb-2 flex items-center">
                Style
                <span className="ml-1 text-gray-400" title="Information">
                  ⓘ
                </span>
              </h2>
              <div className="w-full p-2 mb-2 bg-gray-50 rounded-md">
                <textarea
                  placeholder="Enter Style Of Music...."
                  value={inputValue}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  className="w-full p-2 bg-gray-50 rounded mb-2 resize-none outline-none"
                ></textarea>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      onClick={() => removeTag(tag)}
                      className="px-2 py-1 flex justify-between rounded cursor-pointer bg-gray-200"
                    >
                      {tag}
                      <svg
                        onClick={() => removeTag(tag)}
                        className="ml-2 mt-2 text-gray-500 w-4 h-4"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15 1L1 15M1 1L15 15"
                          stroke="#4D4D4D"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Title Section */}
            <div className="flex flex-col">
              <h2 className="text-lg font-semibold mb-2 flex items-center">
                Title
                <span className="ml-1 text-gray-400" title="Information">
                  ⓘ
                </span>
              </h2>
              <div className="w-full p-2 rounded mb-2 bg-gray-50">
                <textarea
                  placeholder="Give Your Song A Beautiful Title......."
                  className="w-full p-2 mb-2 resize-none outline-none bg-gray-50"
                ></textarea>
                <button className="w-full py-2 text-white  bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] font-semibold rounded">
                  Generate Random
                </button>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-white-700  bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-2 rounded-md md:w-3/4 md:ml-8">
              Credits Left: 233/500
            </p>
            <div className="mt-4 flex justify-center space-x-4">
              <SocialMediaIcon />
            </div>
          </div>
        </>
      ) : (
        <div className="w-full text-black flex flex-col justify-between h-full">
          <div className="">
            <ul className="space-y-2 xs:flex xs:justify-evenly sm:flex sm:justify-evenly md:flex-none items-center">
              <li className="font-poppins">
                <a
                  href="#"
                  className="flex items-center bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded py-2 text-white pl-6 xl:text-lg 2xl:text-xl md:pl-3 sm:p-3 xs:p-3 sm:text-sm"
                >
                  Songs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center py-1 text-black font-bold pl-6 xl:text-md 2xl:text-xl md:pl-3 sm:p-3 xs:p-3 sm:text-sm"
                >
                  Playlists
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center rounded py-1 font-bold pl-6 xl:text-md 2xl:text-xl md:pl-3 sm:p-3 xs:p-3 sm:text-sm"
                >
                  Following
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center text-black font-bold pl-6 xl:text-md 2xl:text-xl md:pl-3 sm:p-3 xs:p-3 sm:text-sm"
                >
                  Followers
                </a>
              </li>
            </ul>
          </div>
          <div className="flex justify-center sm:mb-[2em] relative sm:hidden xs:hidden">
            <div className=" absolute bottom-20">
              <SocialMediaIcon />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SideBar;
