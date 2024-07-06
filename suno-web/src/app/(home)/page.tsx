import Hero from "@/components/Hero";
import BrowsCat from "@/components/Home/BrowseCat";
import SunoFeature from "@/components/Home/SunoFeature";
import TrendingNow from "@/components/Home/TrendingNow";

 

export default function Home() {
  
  
  return (
    <>
    <div className="mt-2 md:mx-23 h-full max-w-[1403px] flex flex-col gap-32
    ">
    <Hero/>
    <SunoFeature/>
    <TrendingNow/>
    <BrowsCat/>
    </div>
    </>
  )
}
