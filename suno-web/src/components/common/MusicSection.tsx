
// import { EditIcon, LikeIcon, PlayIcon } from '../ui/icons';



// const MusicSection = ({isEdit= false}) => {
//   return (
//     <div className=" bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded-lg shadow-md p-4 flex items-center fl">
//       <img
//         src="https://s3-alpha-sig.figma.com/img/8f3a/7b51/71172a0a5a6735fa66f19499fb9dab54?Expires=1721001600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M1ZuDrKQJqX0Aop9ppC43uCUNcGpJxFWcoz05FeQELPkqFBupGFTDSDiqXyzGL1-fL3Hcxv-1SDPUxCJZRJHsteiDBEvcJ2XKKstMo4b07zkPewJtUZFlgGjFzXrlV3dtzclsXUQL2SCvugaovmUgRSuKpDWYcjZNgXmXTfR9FyLQJ7UyvwkNpBr0TnSqTyqxEisjpWQWhXRCASQJSpXzMgbPFR96EwHV3WMRWjv2M2j3WkoD2EY4GUHqIWbyxPRFyO4DNAW6qPTFSSfzqTX25cAb1OnGOpQXKvBJmpAkll95AG7NO778ljs4mTRvavHSiQ09OMVwOHM06cqEQ8FtA__"
//         alt="cover"
//         className="w-12 h-12 rounded"
//       />
//       <div className="ml-4">
//         <div className=" relative left-[45%] sm:left-[65%] top-[1.5rem] mr-[40px] md:mr-[6rem] md:relative md:left-[11rem]">
//           <LikeIcon />
//         </div>
//         <h4 className="text-white">Whispers in the Wind</h4>

//         <p className="text-white text-sm">
//           bossa nova, uk drill, electric piano, male singer, lofi song, best
//           song
//         </p>
//       </div>
//       <div className="ml-auto flex items-center">
//         {/* <span className="text-white">03:09</span> */}
//         {isEdit && (<button className="text-white ml-auto mr-[-10px]">
//           <EditIcon  />

//         </button>) }
//         <button className="text-white relative bottom-8 left-12">
//           <svg
//             width="24"
//             height="5"
//             viewBox="0 0 24 5"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <ellipse cx="2.6087" cy="2.5" rx="2.6087" ry="2.5" fill="white" />
//             <ellipse cx="12.0003" cy="2.5" rx="2.6087" ry="2.5" fill="white" />
//             <ellipse cx="21.3909" cy="2.5" rx="2.6087" ry="2.5" fill="white" />
//           </svg>
//         </button>
//        <button>
//        <PlayIcon />
//        </button>

//       </div>
//     </div>
//   );
// };

// export default MusicSection;

"use client";
import React, { useState } from 'react';
import { EditIcon, LikeIcon, PersonSmallIcon, PlayIcon, ThreeDotsIcon, TimeIcon } from '../ui/icons';

interface IMusicSectionProps {
  variant: string;
  isEdit?: boolean;
  isPerson?: boolean;
}

const MusicSection: React.FC<IMusicSectionProps> = ({ variant, isEdit = false, isPerson = false }) => {
  switch (variant?.toUpperCase()) {
    case 'RECENT':
      return (
        <div className="mt-6">
          <h3 className="text-gray-700 font-semibold">Recent Creations</h3>
          <div className="mt-4 space-y-4">
            <MusicCard isEdit={isEdit} isPerson={isPerson} />
          </div>
        </div>
      );

    case 'POPULAR':
      return (
        <div className="mt-6">
          <div className="mt-4 space-y-4">
            <MusicCard isEdit={isEdit} isPerson={isPerson} />
          </div>
        </div>
      );

    case 'DEFAULT':
    default:
      return (
        <div className='flex justify-center items-center'>
          <MusicCard isEdit={isEdit} isPerson={isPerson} />
        </div>
      );
  }
};

const MusicCard: React.FC<{ isEdit?: boolean, isPerson?: boolean }> = ({ isEdit = false, isPerson = false }) => {
  const [time] = useState('03:09');

  return (
    <div className="lg:h-[140px]  bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded-lg shadow-md p-4 flex items-center max-sm:w-full lg:flex-row md:flex-col sm:flex-col max-sm:flex-col" >
      <img
        src="/assets/img/musicLayrics.jpeg"
        alt="cover"
        className="lg:w-[135px] h-[120px] rounded border-radius-4 md:w-full sm:w-full max-sm:w-full xs:w-full"
      />
      <div className="ml-4 mt-6 flex-grow">
        <div className="flex justify-start items-center mb-[11px]">
          <h4 className="text-white lg:mr-4 md:mr-40">Whispers in the Wind</h4>
          <button className={`lg:top-0 lg:left-0 md:relative ${isPerson ? 'md:top-[9rem]' : 'md:top-[7rem]'} lg:right-[8rem] md:right-[20rem] sm:relative sm:top-[9rem] sm:right-[10rem] max-sm:relative max-sm:top-[9rem] max-sm:right-[10rem]`}>
            <LikeIcon />
          </button>
        </div>
        <p className="text-white text-sm md:text-balance mb-4 sm:text-balance max-sm:text-balance">
          bossa nova, uk drill, electric piano, male singer, lofi song, best song
        </p>
        <div className='flex justify-start items-center'>
          <div className="flex items-center lg:ml-[-120px] md:relative lg:bottom-0 lg:left-0 md:left-40 md:bottom-40 mb-[28px] max-sm:ml-[-120px] md:ml-0 sm:relative bottom-[10rem] sm:ml-[13px] sm:left-[10rem] max-sm:relative max-sm:bottom-[10rem] max-sm:ml[-13px] max-sm:left-[15rem]">
            <TimeIcon />
            <span className="text-white ml-2">{time}</span>
          </div>
          {isPerson && (
            <div className="flex items-center lg:ml-[51px] md:ml-[92px] md:mb-[20px] sm:mr-[40px] max-sm:mr-[65px] sm:ml-[75px] max-sm:ml-[48px] mb-[40px]">
              <PersonSmallIcon />
              <span className="text-white ml-2">Bruno Mars</span>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center md:mr-[3rem] sm:mr-[3rem] xs:mr-[10rem]  max-sm:mr-[5rem] lg:mr-[3rem] lg:ml-0 md:ml-[360px] sm:ml-[360px] max-sm:ml-[360px] sm:mt-[-14px] max-sm:mt-[-14px] max-sm:mr-[9rem]">
        {isEdit && (
          <button className="text-white mr-12 max-sm:mr-[60px]">
            <EditIcon />
          </button>
        )}
        <button className="text-white lg:mb-[6rem] sm:mb-[1rem] md:mb-[1rem] lg:mr-[-60px] md:mr-[-72px] md:ml-[14px] max-sm:mr-[-75px] sm:mr-[-72px] sm:ml-[14px]">
          <ThreeDotsIcon />
        </button>
        <button className='mr-[40px]'>
          <PlayIcon />
        </button>
      </div>
    </div>
  );
};

export default MusicSection;

