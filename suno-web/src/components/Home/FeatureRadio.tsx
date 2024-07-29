import React from 'react';
import { FeatureRadioCarousel } from './FeatureRadioCarousel';
import { PlayRoundIcon } from '../common';

export default function FeatureRadio() {
  return (
    <section className="w-full flex mt-14 h-full">
      <div className="lg:min-h-[520px] flex w-full justify-between items-center flex-col lg:flex-row lg:space-x-[5%]">
        <div className="w-[30%] md:w-full sm:w-full xs:w-full">
          <h2
            className="bg-gradient-to-b from-[#0066FF] to-[#0400BB] bg-clip-text texttransparent mt-1 text-5xl lg:text-5xl
            font-semibold text
            "
          >
            Feature Your Music on Suno Radio
          </h2>
          <p className="text-[#232323] font-medium lg:text-lg lg:mt-5 text">
            Share your music on Suno's curated radio channels and reach a wider
            audience. Get featured and connect globally!
          </p>
          <button
            className="relative bg-gradient-to-l from-[#24AFD4] via-[#3E41F1]
            to-[#E2335E] w-[204px] h-[49px] rounded-[5px] lg:mt-[30px] md:mt-5 sm:mt-5 sm:mb-5
            "
          >
            <span className="flex justify-center gap-1 text-white absolute top-[10px] left-[22px]">
              <PlayRoundIcon />
              <p className="text-lg font-medium w-[129px]">Start Listening</p>
            </span>
          </button>
        </div>

        <div className="bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded-[10px] max-w-[70%] lg:max-w-[70%] xl:max-w-[70%] md:max-w-full sm:max-w-full xs:max-w-full">
          <FeatureRadioCarousel />
        </div>
      </div>
    </section>
  );
}
