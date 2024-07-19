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
      {/*bottom margin will be remove from the main div currently just added because the footer is not ready*/}
      <div className="flex justify-center gap-2 bg-[#F5F5F5]">
        <div className="xs:ml-3 xs:mr-3 mt-2 h-full sm:w-[480px] md:w-[768px] lg:w-[1024px] xl:w-[1280px] 2xl:w-[1440px] flex flex-col pb-20 z-30">
          <Hero />
          <SunoFeature />
          <TrendingNow />
          <BrowsCat />
          <TopPlaylist />
          <FeatureRadio />
          <CreateSong />
          <CreateDiscover />
          <Footer />
        </div>
      </div>
    </>
  );
}
