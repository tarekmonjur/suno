import { Plus } from 'lucide-react';
import BrowsCatCard from './BrowsCatCard';

export default function BrowsCat() {
  return (
    <section className="w-full mt-14">
      <div className="w-full h-full">
        <div className="flex xs:justify-center">
          <div className="w-full flex items-center justify-between xs:w-[380px] sm:w-[100%] md:w-[100%] lg:w-[100%] xl:w-[100%] relative h-[36px]">
            <h3 className="text-start text-2xl sm:text-3xl font-medium  absolute sm:left-2 top-0">
              Browse Categoires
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

        <div className="w-full h-full mt-4 flex flex-wrap lg:gap-3 xl:gap-5 gap-5 justify-center">
          <BrowsCatCard iconName="Pop" color="pink" />
          <BrowsCatCard iconName="Rock" color="orange" />
          <BrowsCatCard iconName="Hip-Hop" color="yellow" />
          <BrowsCatCard iconName="Jazz" color="green" />
          <BrowsCatCard iconName="Classical" color="blue" />
          <BrowsCatCard iconName="Electronic" color="purple" />
          <BrowsCatCard iconName="Country" color="light-orange" />
          <BrowsCatCard iconName="R&B/Soul" color="light-blue" />
        </div>
      </div>
    </section>
  );
}
