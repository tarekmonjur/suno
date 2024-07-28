import { Plus } from 'lucide-react';
import SunoFeaturedCard from './SunoFeaturedCard';

export default function SunoFeature() {
  return (
    <section className="w-full xs:mt-16 sm:mt-16 md:mt-24 lg:mt-24 xl:mt-36 2xl:mt-48">
      <div className="w-full h-full">
        <div className="flex xs:justify-center">
          <div className="w-full flex items-center justify-between xs:w-[380px] sm:w-[100%] md:w-[100%] lg:w-[100%] xl:w-[100%] relative h-[36px]">
            <h3 className="text-start text-2xl sm:text-3xl font-medium  absolute sm:left-2 top-0">
              Suno Featured
            </h3>
            <button className="flex box-border  absolute sm:right-4 right-0 top-3 bottom-0">
              <p className="text-end text-xm">Show more</p>
              <Plus
                color="black"
                className="w-4 h-4 mt-1 rounded bg-[#D7D4D4]"
              />
            </button>
          </div>
        </div>

        <div
          className="w-full h-full mt-4 flex flex-wrap gap-2
        2xl:justify-between
        md:justify-evenly
        justify-center
        "
        >
          <SunoFeaturedCard color="blue" cardImageNo={1} />
          <SunoFeaturedCard color="green" cardImageNo={2} />

          <SunoFeaturedCard color="purple" cardImageNo={3} />
        </div>
      </div>
    </section>
  );
}
