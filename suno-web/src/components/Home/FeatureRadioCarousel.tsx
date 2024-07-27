import * as React from 'react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/radioCarousel';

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
        <h1 className="text-5xl xs:text-xl sm:text-3xl md:text-4xl ml-5 text-white">Midnight Whispers</h1>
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
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_751_841)">
                <path
                  d="M8.00016 14.6667C11.6821 14.6667 14.6668 11.682 14.6668 8.00007C14.6668 4.31817 11.6821 1.3334 8.00016 1.3334C4.31826 1.3334 1.3335 4.31817 1.3335 8.00007C1.3335 11.682 4.31826 14.6667 8.00016 14.6667Z"
                  stroke="white"
                  stroke-width="1.5"
                />
                <path
                  d="M8 5.33339V8.00006L9.33333 9.33339"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_751_841">
                  <rect width="16" height="16" fill="white" />
                </clipPath>
              </defs>
            </svg>
            <p>03:09</p>
          </span>

          <span className="absolute p-5 md:hidden sm:visible top-0 right-0 gap-5 flex flex-row-reverse">
            <button className="bottom-0 sm:bottom-[100%]">
              <svg
                width="24"
                height="5"
                viewBox="0 0 24 5"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="2.6087"
                  cy="2.5"
                  rx="2.6087"
                  ry="2.5"
                  fill="white"
                />
                <ellipse
                  cx="11.9998"
                  cy="2.5"
                  rx="2.6087"
                  ry="2.5"
                  fill="white"
                />
                <ellipse
                  cx="21.3914"
                  cy="2.5"
                  rx="2.6087"
                  ry="2.5"
                  fill="white"
                />
              </svg>
            </button>
            <button
              className="bg-gradient-to-r max-w-10 max-h-10 w-10 h-10
                from-[#24AFD4] via-[#3E41F1] to-[#E2335E] rounded-full
                flex justify-center items-center"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.8906 12.8461C18.5371 14.1891 16.8667 15.1381 13.5257 17.0362C10.296 18.871 8.6812 19.7885 7.37983 19.4197C6.8418 19.2672 6.35159 18.9777 5.95624 18.5788C5 17.614 5 15.7427 5 12.0001C5 8.25746 5 6.38616 5.95624 5.42138C6.35159 5.02251 6.8418 4.73294 7.37983 4.58048C8.6812 4.21171 10.296 5.12913 13.5257 6.96399C16.8667 8.86203 18.5371 9.81106 18.8906 11.1541C19.0365 11.7085 19.0365 12.2917 18.8906 12.8461Z"
                  stroke="white"
                  stroke-width="2"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="flex xs:flex-col justify-between">
            <h2 className="text-[#232323] text-[22px]">Whispers in the Wind</h2>
            <div className="flex gap-3">
              <button className="lg:flex items-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 12.5001C2 11.3955 2.89543 10.5001 4 10.5001C5.65685 10.5001 7 11.8432 7 13.5001L7 17.5001C7 19.157 5.65685 20.5001 4 20.5001C2.89543 20.5001 2 19.6047 2 18.5001L2 12.5001Z"
                    stroke="#232323"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M15.4787 7.80632L15.2124 8.6664C14.9942 9.37117 14.8851 9.72355 14.969 10.0019C15.0369 10.227 15.1859 10.4211 15.389 10.5488C15.64 10.7066 16.0197 10.7066 16.7791 10.7066L17.1831 10.7066C19.7532 10.7066 21.0382 10.7066 21.6452 11.4674C21.7145 11.5543 21.7762 11.6468 21.8296 11.7438C22.2965 12.5922 21.7657 13.7352 20.704 16.0212C19.7297 18.119 19.2425 19.1679 18.338 19.7853C18.2505 19.845 18.1605 19.9014 18.0683 19.9542C17.116 20.5001 15.9362 20.5001 13.5764 20.5001L13.0646 20.5001C10.2057 20.5001 8.77628 20.5001 7.88814 19.6396C7 18.779 7 17.394 7 14.624L7 13.6504C7 12.1947 7 11.4669 7.25834 10.8007C7.51668 10.1345 8.01135 9.5867 9.00069 8.49118L13.0921 3.96062C13.1947 3.847 13.246 3.79018 13.2913 3.75081C13.7135 3.38334 14.3652 3.4247 14.7344 3.84241C14.774 3.88716 14.8172 3.94997 14.9036 4.0756C15.0388 4.27211 15.1064 4.37037 15.1654 4.46771C15.6928 5.33919 15.8524 6.37442 15.6108 7.35721C15.5838 7.46698 15.5488 7.58016 15.4787 7.80632Z"
                    stroke="#232323"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>

              <button className="lg:flex items-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.1002 3.00006C7.45057 3.00663 5.53942 3.09623 4.31806 4.3176C3 5.63565 3 7.75704 3 11.9998C3 16.2426 3 18.364 4.31806 19.682C5.63611 21.0001 7.7575 21.0001 12.0003 21.0001C16.243 21.0001 18.3644 21.0001 19.6825 19.682C20.9038 18.4607 20.9934 16.5495 21 12.8999"
                    stroke="#232323"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M20.9995 6.02511L20 6.02258C16.2634 6.01313 14.3951 6.0084 13.0817 6.95247C12.6452 7.2662 12.2622 7.64826 11.9474 8.08394C11 9.39497 11 11.2633 11 14.9999M20.9995 6.02511C21.0062 5.86248 20.9481 5.69887 20.8251 5.55315C20.0599 4.64668 18.0711 2.99982 18.0711 2.99982M20.9995 6.02511C20.9934 6.17093 20.9352 6.31597 20.8249 6.44663C20.0596 7.35292 18.0711 8.99982 18.0711 8.99982"
                    stroke="#232323"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>
          </span>
          <p className="text-gray-400 text-sm font-light">
            bossa nova, uk drill, electric piano, male singer
          </p>

          <span className="flex">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_760_651)">
                <path
                  d="M4.38505 10.3212C3.44187 10.8828 0.968909 12.0295 2.47511 13.4645C3.21088 14.1655 4.03033 14.6668 5.06058 14.6668H10.9394C11.9697 14.6668 12.7891 14.1655 13.5249 13.4645C15.0311 12.0295 12.5581 10.8828 11.6149 10.3212C9.4032 9.00419 6.5968 9.00419 4.38505 10.3212Z"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M11 4.33344C11 5.99029 9.65687 7.33344 8 7.33344C6.34315 7.33344 5 5.99029 5 4.33344C5 2.67658 6.34315 1.33344 8 1.33344C9.65687 1.33344 11 2.67658 11 4.33344Z"
                  stroke="#232323"
                  stroke-width="1.5"
                />
              </g>
              <defs>
                <clipPath id="clip0_760_651">
                  <rect width="16" height="16" fill="white" />
                </clipPath>
              </defs>
            </svg>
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
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18.8906 12.8461C18.5371 14.1891 16.8667 15.1381 13.5257 17.0362C10.296 18.871 8.6812 19.7885 7.37983 19.4197C6.8418 19.2672 6.35159 18.9777 5.95624 18.5788C5 17.614 5 15.7427 5 12.0001C5 8.25746 5 6.38616 5.95624 5.42138C6.35159 5.02251 6.8418 4.73294 7.37983 4.58048C8.6812 4.21171 10.296 5.12913 13.5257 6.96399C16.8667 8.86203 18.5371 9.81106 18.8906 11.1541C19.0365 11.7085 19.0365 12.2917 18.8906 12.8461Z"
              stroke="white"
              stroke-width="2"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <button className="absolute bottom-0 sm:bottom-[100%] sm:top-0 right-0">
          <svg
            width="24"
            height="5"
            viewBox="0 0 24 5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse cx="2.6087" cy="2.5" rx="2.6087" ry="2.5" fill="black" />
            <ellipse cx="11.9998" cy="2.5" rx="2.6087" ry="2.5" fill="black" />
            <ellipse cx="21.3914" cy="2.5" rx="2.6087" ry="2.5" fill="black" />
          </svg>
        </button>
      </div>
    </div>
  );
}
