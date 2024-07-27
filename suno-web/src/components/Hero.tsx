import React from 'react';
import TopArtist from '@/components/Home/TopArtist';
import SearchInputHero from './Home/SearchInputHero';

export default function Hero() {
  return (
    <section className="w-full max-h-[635px] h-full mt-14 md:mt-[100px] lg:mt-[140px]">
      <div className="w-full h-full text-white bg--300">
        <SearchInputHero />
        <div
          id="meta-div"
          className="max-h-[599px] h-[520px] xl:h-[550px] 2xl:h-[590px] bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
            rounded-lg md:mt-7 relative"
        >
          <div className="w-full h-full flex flex-col items-items-start md:gap-7 gap-10">
            <h1 className="font-semibold text-5xl sm:text-4xl md:text-6xl lg:text-5xl xl:text-6xl 2xl:text-[5rem] max-w-[637px] lg:max-w-[480px] xl:max-w-[60%] text-center md:text-start sm:mt-16 md:ml-10 lg:ml-7 mt-10 lg:mt-20 xl:pl-5">
              Calling All Creators and Music Lovers
            </h1>
            <p className="font-medium text-lg sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl font-normal max-w-[516px] lg:max-w-[480px] xl:max-w-[55%] text-center md:text-start lg:pl-0 sm:pl-5 sm:pr-5 xs:pl-5 xs:pr-5 md:ml-10 lg:ml-7 xl:pl-5">
              Explore New Artists, Create Playlists, and Join a Vibrant
              Community.
            </p>
            <div
              className="max-w-[352px] max-h-[55px] flex h-[55px] items-center justify-center bg-[#FFFFFF] gap-2 rounded
              drop-shadow-2xl shadow-xl sm:ml-14 xs:ml-5 ml-12"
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

          <div className="z-0 hidden lg:block xl:block max-h-[700px] absolute md:right-2 xl:right-4 2xl:right-6 lg:-mt-[640px] xl:-mt-[670px] 2xl:-mt-[710px]">
            <div className="overflow-hidden h-[640px] xl:h-[670px] 2xl:h-[710px]">
              <img
                src="hero-section-image.png"
                className="max-h-[800px] h-[700px] xl:h-[750px] 2xl:h-[800px] object-cover"
              />
            </div>
          </div>
          <div className="absolute w-full flex justify-center xs:w-[95%] sm:w-[480px] md:w-[768px] lg:w-[100%] xl:w-[100%] 2xl:w-[1440px] mt-[-110px]">
            <TopArtist
              arr={['', '', '', '', '', '', '', '', '', '', '', '', '', '']}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
