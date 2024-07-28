import * as React from 'react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/radioCarousel';
import {
  ClockIcon,
  LikeIcon,
  OptionIcon,
  PlayIcon,
  ProfileIcon,
  SharedIcon,
} from '@/components/common';

export function FeatureRadioCarousel() {
  return (
    <Carousel className="w-full justify-center relative">
      <CarouselContent className="">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="flex w-full">
            <div className="flex w-full flex-col gap-4 p-5">
              <RadioTitle />
              <RadioSong />
              <RadioSong />
              <RadioSong />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

function RadioTitle() {
  return (
    <div className="flex w-full">
      <div className="">
        <svg
          width="46"
          height="36"
          viewBox="0 0 46 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M9.38944 0.882154C9.68177 1.19886 9.84574 1.62793 9.84535 2.07512C9.84496 2.52231 9.68023 2.95105 9.38735 3.26715C7.59068 5.19817 6.1657 7.49417 5.19456 10.0228C4.22342 12.5514 3.72534 15.2626 3.72902 18.0002C3.72546 20.769 4.23516 23.5105 5.22805 26.0632C6.22095 28.616 7.67696 30.9282 9.51027 32.8637C9.66019 33.0179 9.78022 33.2028 9.86339 33.4076C9.94655 33.6124 9.9912 33.833 9.99473 34.0566C9.99826 34.2802 9.9606 34.5024 9.88394 34.7101C9.80728 34.9179 9.69316 35.1071 9.54819 35.2668C9.40323 35.4265 9.23032 35.5534 9.03952 35.6403C8.84872 35.7272 8.64383 35.7723 8.43677 35.7729C8.2297 35.7735 8.02458 35.7297 7.83334 35.6439C7.6421 35.5582 7.46855 35.4322 7.32277 35.2734C5.19269 33.0238 3.50091 30.3366 2.34704 27.3701C1.19316 24.4036 0.600526 21.2178 0.604019 18.0002C0.604019 11.3132 3.1186 5.25615 7.17902 0.879903C7.47227 0.564188 7.86955 0.387091 8.28362 0.387513C8.69768 0.387935 9.09674 0.565842 9.38944 0.882154ZM36.7832 1.04415C37.0792 0.731402 37.478 0.558335 37.8921 0.562976C38.3062 0.567616 38.7016 0.749584 38.9915 1.0689C43.1019 5.58554 45.4023 11.6672 45.3957 18.0002C45.3957 24.6692 42.8957 30.7127 38.8519 35.0867C38.5591 35.4035 38.1617 35.5818 37.7472 35.5822C37.3326 35.5826 36.9349 35.4052 36.6415 35.0889C36.3481 34.7726 36.1831 34.3434 36.1827 33.8957C36.1823 33.448 36.3466 33.0185 36.6394 32.7017C38.4277 30.772 39.8457 28.48 40.812 25.9572C41.7784 23.4344 42.2741 20.7303 42.2707 18.0002C42.2779 12.551 40.2992 7.3176 36.7624 3.4314C36.4725 3.11203 36.3119 2.68144 36.3158 2.23425C36.3197 1.78705 36.4878 1.35757 36.7832 1.04415ZM15.3082 7.84815C15.5913 8.17488 15.7427 8.6097 15.729 9.05696C15.7154 9.50422 15.5378 9.92731 15.2353 10.2332C13.2582 12.2312 12.0603 14.9627 12.0603 17.9597C12.0603 20.9927 13.2874 23.7534 15.3061 25.7582C15.6111 26.0613 15.7921 26.4829 15.8093 26.9302C15.8265 27.3774 15.6785 27.8138 15.3978 28.1432C15.1171 28.4726 14.7267 28.668 14.3126 28.6866C13.8984 28.7052 13.4944 28.5453 13.1894 28.2422C10.5811 25.6524 8.93527 22.0097 8.93527 17.9597C8.93527 13.9569 10.5415 10.3547 13.1019 7.76715C13.4047 7.46164 13.8075 7.29855 14.2216 7.31374C14.6358 7.32893 15.0274 7.52116 15.3103 7.84815M30.7978 7.93365C31.0841 7.61037 31.4775 7.42309 31.8916 7.41296C32.3057 7.40283 32.7066 7.5707 33.0061 7.87965C35.4999 10.4559 37.0624 14.0154 37.0624 17.9597C37.0624 21.9534 35.4644 25.5489 32.9165 28.1319C32.7678 28.288 32.5918 28.4105 32.3987 28.4923C32.2057 28.5741 31.9995 28.6137 31.7922 28.6086C31.5848 28.6034 31.3805 28.5538 31.1912 28.4626C31.0018 28.3713 30.8311 28.2402 30.6891 28.077C30.5471 27.9138 30.4366 27.7217 30.364 27.5119C30.2915 27.3021 30.2583 27.0788 30.2665 26.855C30.2747 26.6312 30.324 26.4114 30.4117 26.2084C30.4993 26.0054 30.6235 25.8233 30.7769 25.6727C32.7457 23.6769 33.9374 20.9477 33.9374 17.9597C33.9374 15.0054 32.7728 12.3077 30.8457 10.3187C30.5466 10.0092 30.3736 9.58409 30.3646 9.13686C30.3556 8.68964 30.5114 8.25687 30.7978 7.93365Z"
            fill="white"
          />
          <path
            d="M26.4502 14.5148C28.3168 15.9953 29.2502 16.7356 29.2502 18.0023C29.2502 19.2668 28.3168 20.0048 26.4502 21.4853C25.9634 21.8748 25.4645 22.2462 24.9543 22.5991C24.5439 22.8803 24.0772 23.1706 23.5939 23.4563C21.7314 24.5588 20.8022 25.1078 19.9668 24.4981C19.1314 23.8906 19.0564 22.6126 18.9043 20.0633C18.8627 19.3433 18.8335 18.6346 18.8335 18.0001C18.8335 17.3656 18.8606 16.6591 18.9043 15.9368C19.0543 13.3876 19.1314 12.1118 19.9668 11.5043C20.8002 10.8946 21.7314 11.4436 23.5918 12.5438C24.0772 12.8296 24.5439 13.1198 24.9543 13.4011C25.4252 13.7228 25.9356 14.1076 26.4502 14.5148Z"
            fill="white"
          />
        </svg>
      </div>
      <div className="">
        <h1 className="text-5xl xs:text-xl sm:text-3xl md:text-4xl ml-5 text-white">
          Midnight Whispers
        </h1>
      </div>
    </div>
  );
}

function RadioSong() {
  return (
    <div className="p-6 h-full rounded bg-white flex justify-between flex-col md:flex-row w-full">
      <section className="flex md:flex-row xs:flex-col sm:flex-col gap-4">
        <div className="bg-gradient-to-r from-gray-500 to-gray-500 relative md:max-w-[120px] sm:max-w-full max-h-[88px] xl:h-[177px] sm:h-full w-full rounded">
          <img
            src={'card-1.png'}
            className="object-cover mix-blend-overlay
                lg:max-w-[120px] md:max-h-[120px] sm:max-h-[120px] h-full w-full rounded"
            alt=""
          />
          <span className="absolute bottom-2 left-[24%] text-white flex items-center gap-1">
            <ClockIcon />
            <p>03:09</p>
          </span>

          <span className="absolute p-5 md:hidden sm:visible top-0 right-0 gap-5 flex flex-row-reverse">
            <button className="bottom-0 sm:bottom-[100%]">
              <OptionIcon />
            </button>
            <button
              className="bg-gradient-to-r max-w-10 max-h-10 w-10 h-10
                from-[#24AFD4] via-[#3E41F1] to-[#E2335E] rounded-full
                flex justify-center items-center"
            >
              <PlayIcon />
            </button>
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="flex xs:flex-col justify-between">
            <h2 className="text-[#232323] text-[22px]">Whispers in the Wind</h2>
            <div className="flex gap-3">
              <button className="lg:flex items-center">
                <LikeIcon />
              </button>
              <button className="lg:flex items-center">
                <SharedIcon />
              </button>
            </div>
          </span>
          <p className="text-gray-400 text-sm font-light">
            bossa nova, uk drill, electric piano, male singer
          </p>

          <span className="flex">
            <ProfileIcon size={16} />
            <p className="text-[#232323] font-normal text-sm">
              VibeMaster Mike
            </p>
          </span>
        </div>
      </section>
      <div className="flex justify-between items-center relative p-5 xs:hidden sm:hidden md:block">
        <button
          className="bg-gradient-to-r max-w-10 max-h-10 w-10 h-10
                from-[#24AFD4] via-[#3E41F1] to-[#E2335E] rounded-full
                flex justify-center items-center"
        >
          <PlayIcon />
        </button>

        <button className="absolute md:top-0 right-0">
          <OptionIcon color="black" />
        </button>
      </div>
    </div>
  );
}
