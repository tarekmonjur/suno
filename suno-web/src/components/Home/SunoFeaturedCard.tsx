import { Clock5, Ellipsis, ThumbsUp, Triangle } from 'lucide-react';
import React from 'react';
interface colors {
  color?: 'blue' | 'green' | 'purple' | 'pink' | 'orange' | 'red';
  className?: string;
  cardImageNo?: 1 | 2 | 3 | 4 | 5 | 6;
}
export default function SunoFeaturedCard({ color, cardImageNo }: colors) {
  let bgGradient: string = 'from-[#24AFD4] to-[#3E41F1]';
  const gradientList: Record<string, string> = {
    blue: 'from-[#24AFD4] to-[#3E41F1]',
    green: 'from-[#00F235] to-[#007319]',
    purple: 'from-[#FF25FF] to-[#820082]',
    pink: 'from-[#FF99B2] to-[#E2335E]',
    orange: 'from-[#FF9D2C] to-[#C26800]',
    red: 'from-[#CC0000] to-[#FF3131]',
  };
  if (gradientList.hasOwnProperty(color || '')) {
    bgGradient = gradientList[color as string];
  }

  const CardDummyImage: Array<string> = [
    '',
    'card-1',
    'card-2',
    'card-3',
    'card-4',
    'card-5',
    'card-6',
  ];

  {
    /*card is below*/
  }
  return (
    <div
      className={`2xl:w-[460px] xl:w-[420px] lg:w-[320px] md:w-[250px] sm:w-[230px] w-[380px] p-5 max-h-full rounded-xl bg-gradient-to-b  ${bgGradient} sh max-h-[326px] min-h-[326px] box-border`}
    >
      <div className="w-full h-full flex flex-col justify-between">
        <div className="w-full relative">
          <button className="absolute right-2 ">
            <Ellipsis color="white" size={32} />
          </button>
          <img
            src={`${CardDummyImage[cardImageNo || 1]}.png`}
            className="object-cover rounded max-h-[160px] w-full"
            alt=""
          />
          <span className="flex items-center gap-[3px] absolute bottom-3 left-2">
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
            <p className="text-white text-[16px] font-normal">Bruno Mars</p>
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-[22px] font-medium text-[#F0F0F0]">
            Whispers in the Wind
          </h3>
          <p className="text-[14px] font-medium text-[#D3D3D3] text-start">
            bossa nova, uk drill, electric piano, male singer, lofi song, best
            song
          </p>
        </div>

        <div className="flex justify-between">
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
