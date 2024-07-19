import React from 'react';
import TopArtist from '@/components/Home/TopArtist';
import SearchInputHero from './Home/SearchInputHero';

export default function Hero() {
  return (
    <section className="w-full max-h-[635px] h-full mt-14 lg:mt-[124px]">
      <div className="w-full h-full text-white bg--300">
        <SearchInputHero />
        <div
          id="meta-div"
          className="max-h-[499px] h-[499px] bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
            rounded-lg md:mt-7 relative"
        >
          <div className="w-full h-full flex flex-col items-items-start md:gap-7 gap-10">
            <h1 className="font-semibold text-5xl lg:text-5xl xl:text-6xl sm:text-4xl max-w-[637px] lg:max-w-[480px] xl:max-w-[60%] text-center md:text-start sm:mt-16 md:ml-10 lg:ml-7 mt-10 xl:pl-5">
              Calling All Creators and Music Lovers
            </h1>
            <p className="font-medium text-lg sm:text-2xl max-w-[516px] lg:max-w-[480px] xl:max-w-[55%] text-center md:text-start lg:pl-0 sm:pl-5 sm:pr-5 xs:pl-5 xs:pr-5 md:ml-10 lg:ml-7 xl:pl-5">
              Explore New Artists, Create Playlists, and Join a Vibrant
              Community.
            </p>
            <div
              className="max-w-[352px] max-h-[55px] flex h-[55px] items-center justify-center bg-[#FFFFFF] gap-2 rounded
              drop-shadow-2xl shadow-xl sm:ml-14 xs:ml-5 ml-0 xl:ml-10"
            >
              <img src="magic-icon.png" alt="" />
              <p
                className="font-medium text-transparent bg-clip-text bg-gradient-to-tr from-[#0400BB] to-[#0066FF]
                max-w-[270px] sm:w-[270px]"
              >
                Create Your Own Songs Easily
              </p>
            </div>
          </div>

          <div className="z-0 hidden lg:block xl:block max-w-[605px] max-h-[622px] w-[605px] h-[622px] absolute lg:-right-10 -mt-[622px]">
            <img
              src="hero-section-image.png"
              className="z-0 max-w-[605px] max-h-[622px] w-[605px] h-[622px] object-contain"
            />
          </div>
          <div className="absolute w-full flex justify-center xs:w-[95%] sm:w-[480px] md:w-[768px] lg:w-[100%] xl:w-[100%] 2xl:w-[1440px] mt-[-90px]">
            <TopArtist
              arr={['', '', '', '', '', '', '', '', '', '', '', '', '', '']}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
