import { Plus } from 'lucide-react';
import SunoFeaturedCard from './SunoFeaturedCard';

export default function TrendingNow() {
  return (
    <section>
      <div className="max-w-[1180px] mt-14">
        <div className="w-full flex items-center justify-between relative h-[40px]">
          <h3 className="text-start text-2xl sm:text-3xl font-medium  absolute sm:left-2 top-0">
            Trending Now
          </h3>
          <button className="flex box-border  absolute right-0 top-3 bottom-0">
            <p className="text-end text-xm">Show more</p>
            <Plus color="black" className="w-4 h-4 mt-1 rounded bg-[#D7D4D4]" />
          </button>
        </div>

        {/*later we will accept props in SunoFeaturedCard commponent such as artist name title meta description views likes etc
        this card is resposive and you can loop it
        */}

        <div
          className="w-full h-full mt-4 flex flex-wrap gap-2
        2xl:justify-between
        md:justify-evenly
        justify-center
        "
        >
          <SunoFeaturedCard color="pink" cardImageNo={4} />
          <SunoFeaturedCard color="orange" cardImageNo={5} />

          <SunoFeaturedCard color="red" cardImageNo={6} />
        </div>
      </div>
    </section>
  );
}
