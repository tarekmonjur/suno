import Hero from '@/components/home/Hero';
import BrowsCat from '@/components/home/BrowseCat';
import CreateDiscover from '@/components/home/CreateDiscover';
import CreateSong from '@/components/home/CreateSong';
import FeatureRadio from '@/components/home/FeatureRadio';
import Footer from '@/components/home/Footer';
import SunoFeature from '@/components/home/SunoFeature';
import TopPlaylist from '@/components/home/TopPlaylist';
import TrendingNow from '@/components/home/TrendingNow';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | home`,
  description: `${process.env.APP_DISPLAY_NAME}, home page`,
};

export default function Home() {
  return (
    <>
      <div className="w-full flex justify-center gap-2 bg-[#F5F5F5]">
        <div className="xs:ml-3 xs:mr-3 h-full xs:w-[380px] sm:w-[480px] md:w-[768px] lg:w-[80%] xl:w-[80%] 2xl:w-[1440px] flex flex-col pb-20 z-30 mt-[90px]">
          <Hero />
          <SunoFeature />
          <TrendingNow />
          <BrowsCat />
          <TopPlaylist />
          <FeatureRadio />
          <CreateSong />
          <CreateDiscover />
        </div>
      </div>
      <Footer />
    </>
  );
}
