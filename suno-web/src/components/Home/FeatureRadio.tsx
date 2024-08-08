import React from 'react';
import { FeatureRadioCarousel } from './FeatureRadioCarousel';
import { PlayRoundIcon } from '../common';

export default function FeatureRadio() {
  return (
    <section className="mt-14 flex h-full w-full">
      <div className="flex w-full flex-col items-center justify-between lg:min-h-[520px] lg:flex-row lg:space-x-[5%]">
        <div className="w-[30%] xs:w-full sm:w-full md:w-full">
          <h2 className="texttransparent text mt-1 bg-gradient-to-b from-[#0066FF] to-[#0400BB] bg-clip-text text-5xl font-semibold lg:text-5xl">
            Feature Your Music on Suno Radio
          </h2>
          <p className="text font-medium text-[#232323] lg:mt-5 lg:text-lg">
            {`Share your music on Suno's curated radio channels and reach a wider
            audience. Get featured and connect globally!`}
          </p>
          <button className="relative h-[49px] w-[204px] rounded-[5px] bg-gradient-to-l from-[#24AFD4] via-[#3E41F1] to-[#E2335E] sm:mb-5 sm:mt-5 md:mt-5 lg:mt-[30px]">
            <span className="absolute left-[22px] top-[10px] flex justify-center gap-1 text-white">
              <PlayRoundIcon />
              <p className="w-[129px] text-lg font-medium">Start Listening</p>
            </span>
          </button>
        </div>

        <div className="max-w-[70%] rounded-[10px] bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] xs:max-w-full sm:max-w-full md:max-w-full lg:max-w-[70%] xl:max-w-[70%]">
          <FeatureRadioCarousel />
        </div>
      </div>
    </section>
  );
}
