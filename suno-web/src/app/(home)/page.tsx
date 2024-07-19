import Hero from '@/components/Hero';
import BrowsCat from '@/components/Home/BrowseCat';
import CreateDiscover from '@/components/Home/CreateDiscover';
import CreateSong from '@/components/Home/CreateSong';
import FeatureRadio from '@/components/Home/FeatureRadio';
import Footer from '@/components/Home/Footer';
import SunoFeature from '@/components/Home/SunoFeature';
import TopPlaylist from '@/components/Home/TopPlaylist';
import TrendingNow from '@/components/Home/TrendingNow';

export default function Home() {
  return (
    <>
      <div className="w-full flex justify-center gap-2 bg-[#F5F5F5]">
        <div className="xs:ml-3 xs:mr-3 mt-2 h-full xs:w-[380px] sm:w-[480px] md:w-[768px] lg:w-[80%] xl:w-[80%] 2xl:w-[1440px] flex flex-col pb-20 z-30">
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
