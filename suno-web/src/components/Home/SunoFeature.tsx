import { Plus} from 'lucide-react';
import SunoFeaturedCard from './SunoFeaturedCard';

export default function SunoFeature() {
  return (
    <section className='max-w-[1180px]'>
      <div className="w-full h-full">
        <div className="w-full flex items-center justify-between">
          <span className='md:w-[65%]'>
            <h3 className="text-start text-2xl sm:text-3xl font-medium  ml-4 sm:ml-0">
            Suno Featured
            </h3>
          </span>
          <button className="flex p-1 box-border mr-3 sm:mr-0">
            <p className="text-end text-xm">Show more</p>
            <Plus color="black" className="w-4 h-4 mt-1 rounded bg-[#D7D4D4]" />
          </button>
        </div>


        {/*later we will accept props in SunoFeaturedCard commponent such as artist name title meta description views likes etc
        this card is resposive and you can loop it
        */}

        <div className='w-full h-full mt-4 flex flex-wrap gap-2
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
