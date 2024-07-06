import Hero from "@/components/Hero";
import SunoFeature from "@/components/Home/SunoFeature";
import TrendingNow from "@/components/Home/TrendingNow";

 

export default function Home() {
  
  
  return (
    <>
    <div className="mt-2 md:mx-20 h-full max-w-[1403px] flex flex-col gap-36
    ">
    <Hero/>
    <SunoFeature/>
    <TrendingNow/>
    </div>
    </>
  )
}
