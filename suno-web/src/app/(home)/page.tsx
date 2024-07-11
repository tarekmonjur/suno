import Hero from "@/components/Hero";
import BrowsCat from "@/components/Home/BrowseCat";
import CreateDiscover from "@/components/Home/CreateDiscover";
import CreateSong from "@/components/Home/CreateSong";
import FeatureRadio from "@/components/Home/FeatureRadio";
import SunoFeature from "@/components/Home/SunoFeature";
import TopPlaylist from "@/components/Home/TopPlaylist";
import TrendingNow from "@/components/Home/TrendingNow";

 

export default function Home() {
  const user = useSelector(authUserSelector);
  console.log('user', user);
  // useFirebaseAuthUser();
  return (
    <> 
    {/*bottom margin will be remove from the main div currently just added because the footer is not ready*/}
    <div className="mt-2 md:mx-23 h-full max-w-[1180px] flex flex-col pb-20
    ">
    <Hero/>
    <SunoFeature/>
    <TrendingNow/>
    <BrowsCat/>
    <TopPlaylist/>
    {/* <FeatureRadio/> dont try to changes it code its bit complicate to managing its css */}
    <CreateSong/>
    <CreateDiscover/>
    </div>
    </>
  );
}
