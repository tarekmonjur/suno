import Hero from '@/components/Hero';
// import SunoFeature from "@/components/Home/SunoFeature";
import CreateSection from '@/components/Home/create';

export default function Create() {
  return (
    <>
      <div
        className="m-2 md:mx-20 h-full max-w-[1403px] flex-col
    "
      >
          {/* <Hero/> */}
          <CreateSection />
          {/* <SunoFeature/> */}
      </div>
    </>
  );
}
