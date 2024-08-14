import { Plus } from 'lucide-react';
import BrowsCatCard from './BrowsCatCard';

export default function BrowseCategory() {
  return (
    <section className="mt-14 w-full">
      <div className="h-full w-full">
        <div className="flex xs:justify-center">
          <div className="relative flex h-[36px] w-full items-center justify-between xs:w-[380px] sm:w-[100%] md:w-[100%] lg:w-[100%] xl:w-[100%]">
            <h3 className="absolute top-0 text-start text-2xl font-medium sm:left-2 sm:text-3xl">
              Browse Categories
            </h3>
            {/* <button className="absolute bottom-0 right-0 top-3 box-border flex sm:right-4">
              <p className="text-xm text-end">Show more</p>
              <Plus
                color="black"
                className="mt-1 h-4 w-4 rounded bg-[#D7D4D4]"
              />
            </button> */}
          </div>
        </div>

        <div className="mt-4 flex h-full w-full flex-wrap justify-center gap-5 lg:gap-3 xl:gap-5">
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
