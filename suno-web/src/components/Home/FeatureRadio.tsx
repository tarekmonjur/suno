import React from 'react';

export default function FeatureRadio() {
  return (
    <section className="max-w-[1180px] mt-14 bg-red-200 h-full">
      <div className="min-h-[520px] max-w-[1180px] flex justify-between items-center flex-col lg:flex-row xl:space-x-[60px]">

        <div className="w-full max-w-[90%] lg:max-w-[400px] min-w-[400px] lg:max-h-[394px] h-full lg:min-h-[394px]
        bg-green-300 
         lg:text-start text-center lg:items-start items-center 
         flex flex-col justify-between space-y-5 lg:space-y-0" >
          <h2
            className="bg-gradient-to-b from-[#0066FF] to-[#0400BB] bg-clip-text texttransparent mt-1 text-5xl lg:text-6xl
            font-semibold max-h-[204px] text
            "
          >
            Feature Your Music on Suno Radio
          </h2>
          <p className="text-[#232323] font-medium lg:text-lg max-h-[81px] h-full lg:mt 
          text">
            Share your music on Suno's curated radio channels and reach a wider
            audience. Get featured and connect globally!
          </p>
          <button
            className="relative bg-gradient-to-l from-[#24AFD4] via-[#3E41F1]
            to-[#E2335E] w-[204px] h-[49px] rounded-[5px] lg:mt-[30px]
            "
          >
            <span className="flex justify-center gap-1 text-white absolute
            top-[10px] left-[22px]
            ">
              <svg
                width="29"
                height="29"
                viewBox="0 0 29 29"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.4998 26.5834C21.1733 26.5834 26.5832 21.1735 26.5832 14.5C26.5832 7.82658 21.1733 2.41669 14.4998 2.41669C7.8264 2.41669 2.4165 7.82658 2.4165 14.5C2.4165 21.1735 7.8264 26.5834 14.4998 26.5834Z"
                  stroke="white"
                  stroke-width="2"
                />
                <path
                  d="M18.6723 14.977C18.4893 15.7343 17.6242 16.2695 15.8941 17.3398C14.2216 18.3744 13.3854 18.8918 12.7114 18.6838C12.4327 18.5978 12.179 18.4346 11.9742 18.2096C11.479 17.6656 11.479 16.6103 11.479 14.5C11.479 12.3896 11.479 11.3344 11.9742 10.7903C12.179 10.5654 12.4327 10.4021 12.7114 10.3162C13.3854 10.1082 14.2216 10.6255 15.8941 11.6602C17.6242 12.7305 18.4893 13.2657 18.6723 14.0229C18.7479 14.3355 18.7479 14.6644 18.6723 14.977Z"
                  stroke="white"
                  stroke-width="2"
                  stroke-linejoin="round"
                />
              </svg>

              <p className="text-lg font-medium w-[129px]">Start Listening</p>
            </span>
          </button>
        </div>

        <div className='bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] 
        xl:maxw-[720px] w-full
        max-h-[520px] h-[520px] rounded-[10px]'></div>

      </div>
    </section>
  );
}
