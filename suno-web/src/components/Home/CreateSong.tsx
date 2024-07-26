import Link from 'next/link';
import React from 'react';

export default function CreateSong() {
  return (
    <section
      className="full-w mt-16 bg-gradient-to-l from-[#3E41F1] to-[#24AFD4]
    rounded-[10px] flex justify-center items-center h-[308px] p-6 ml-2 mr-2 sm:ml-0 sm:mr-0
    "
    >
      <div className="h-full w-full max-w-[1020px] sm:max-h-[148px] flex flex-col sm:justify-between justify-center gap-2">
        <h2 className="text-3xl md:text-4xl font-medium text-white">
          Create Your Own Songs Easily
        </h2>
        <div
          className="max-w-[1020px] max-h-[84px] w-full h-full pl-4 sm:pl-8 pr-4 bg-white
        
        rounded-[10px]
        flex justify-between items-center"
        >
          <p
            className="md:text-[16px] text-[#4D4D4D]
          truncate w-[150px] sm:w-[80%]
          "
          >
            ex: An infectious indie song about when you're not around...
          </p>
          <Link href={'/create'}>
            <button
              className="bg-gradient-to-r from-[#24AFD4] via-[#3E41F1] to-[#E2335E]
            flex gap-1 h-[44px] w-[105px]  items-center justify-center rounded p-2
            "
            >
              <p className="text-[#F0F0F0]">Create</p>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11 7.13678V17M11 7.13678C12.8928 8.81698 14.5706 10.0042 16.0063 10.6818C16.6937 11.0062 17.3165 11.0682 18.0198 10.7552C19.7751 9.97419 21 8.20629 21 6.15045C19.0715 7.50911 16.6876 6.77163 14.6847 5.50548C13.0454 4.46918 12.2258 3.95102 11.8569 4.00364C11.5781 4.0434 11.4283 4.1242 11.244 4.33421C11 4.61216 11 5.4537 11 7.13678Z"
                  stroke="#F0F0F0"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M11 17C11 19.2091 9.20914 21 7 21C4.79086 21 3 19.2091 3 17C3 14.7909 4.79086 13 7 13C9.20914 13 11 14.7909 11 17Z"
                  stroke="#F0F0F0"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
