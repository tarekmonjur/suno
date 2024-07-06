import { Plus} from 'lucide-react';
import SunoFeaturedCard from './SunoFeaturedCard';

export default function SunoFeature() {
  return (
    <section>
      <div className="w-full h-full">
        <div className="w-full flex items-center justify-between">
          <span className='md:w-[65%]'><h3 className="text-start text-3xl font-medium">
            Suno Featured
          </h3></span>
          <button className="flex p-1 box-border">
            <p className="text-end">Show more</p>
            <Plus color="black" className="bg-[#D7D4D4] w-4 h-4 mt-1 rounded" />
          </button>
        </div>


        {/*later we will accept props in SunoFeaturedCard commponent such as artist name title meta description views likes etc
        this card is resposive and you can loop it
        */}

        <div className='w-full h-full mt-4 flex flex-wrap gap-10 
        2xl:justify-between
        md:justify-evenly
        justify-center
        '
        >
        <SunoFeaturedCard color="blue"/>
        <SunoFeaturedCard color="green"/>

        <SunoFeaturedCard color="purple" />
        </div>
      </div>
    </section> );
}
