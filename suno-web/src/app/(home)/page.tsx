import Hero from "@/components/Hero";
import BrowsCat from "@/components/Home/BrowseCat";
import SunoFeature from "@/components/Home/SunoFeature";
import TopPlaylist from "@/components/Home/TopPlaylist";
import TrendingNow from "@/components/Home/TrendingNow";

 

export default function Home() {
  
  
  return (
    <>
    <div className="mt-2 md:mx-23 h-full max-w-[1180px] flex flex-col
    ">
    <Hero/>
    <SunoFeature/>
    <TrendingNow/>
    <BrowsCat/>
    <TopPlaylist/>
    </div>
    </>
  )
}
