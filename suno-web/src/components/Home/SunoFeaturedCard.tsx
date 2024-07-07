import { Clock5, Ellipsis, ThumbsUp, Triangle } from 'lucide-react';
import React from 'react';

interface colors {
  color: 'blue' | 'green' | 'purple' | 'pink' | 'orange' | 'red';
  className?: string;
}
export default function SunoFeaturedCard({ color }: colors) {
  let bgGradient;
  if (color === 'blue') {
    bgGradient = 'bg-gradient-to-r from-[#3E41F1] to-[#3E41F1]';
  } else if (color === 'green') {
    bgGradient = 'bg-gradient-to-r from-[#007319] to-[#00F235]';
  } else if (color === 'purple') {
    bgGradient = 'bg-gradient-to-r from-[#820082] to-[#E2335E]';
  } else if (color === 'pink') {
    bgGradient = 'bg-gradient-to-r from-[#FF99B2] to-[#3E41F1]';
  } else if (color === 'orange') {
    bgGradient = 'bg-gradient-to-r from-[#C26800] to-[#FF9D2C]';
  } else if (color === 'red') {
    bgGradient = 'bg-gradient-to-r from-[#CC0000] to-[#FF3131]';
  }

  {
    /*card is below*/
  }
  return (
    <div
      className={`p-5 max-h-full rounded-xl ${bgGradient} max-h-[380px] max-w-[326px] min-h-[326px] sm:min-w-[380px] box-border`}
    >
      <div className="w-full h-full flex flex-col justify-between">
        <div className="">
          <button className="absolute ml-[256px]  sm:ml-[308px] mt-[2px]">
            <Ellipsis color="white" className="w-6 h-6" />
          </button>
          <img
            src="arjit.png"
            className="object-cover aspect-[1/0.5] sm:min-w-[340px] max-h-[160px] rounded"
            alt=""
          />
          <span className="flex items-center gap-[3px] max-w-[111px] absolute -mt-[30px] ml-2">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.38505 10.321C3.44187 10.8826 0.968909 12.0293 2.47511 13.4643C3.21088 14.1653 4.03033 14.6666 5.06058 14.6666H10.9394C11.9697 14.6666 12.7891 14.1653 13.5249 13.4643C15.0311 12.0293 12.5581 10.8826 11.6149 10.321C9.4032 9.004 6.5968 9.004 4.38505 10.321Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M11 4.33325C11 5.99011 9.65687 7.33325 8 7.33325C6.34315 7.33325 5 5.99011 5 4.33325C5 2.6764 6.34315 1.33325 8 1.33325C9.65687 1.33325 11 2.6764 11 4.33325Z"
                stroke="white"
                stroke-width="1.5"
              />
            </svg>
            <p className="text-white text-[14px] font-normal">Bruno Mars</p>
          </span>
        </div>

        <div className="mt-2 flex flex-col gap-1">
          <h3 className="text-[22px] font-medium text-[#F0F0F0]">
            Whispers in the Wind
          </h3>
          <p className="text-[13px] font-medium text-[#D3D3D3] text-start">
            bossa nova, uk drill, electric piano, male singer, lofi song, best
            song
          </p>
        </div>

        <div className="mt-5 flex justify-between">
          <span className="flex items-center text-white gap-1">
            <Clock5 className="w-[14px] h-[14px]" />
            <p className="text-[14px]">03:09</p>
          </span>

          <span className="flex items-center text-white gap-1">
            <Triangle className="w-[14px] h-[14px] rotate-90" />
            <p className="text-[14px]">919054</p>
          </span>

          <span className="flex items-center text-white gap-1">
            <ThumbsUp className="w-[14px] h-[14px]" />
            <p className="text-[14px]">23282</p>
          </span>
        </div>
      </div>
    </div>
  );
}
