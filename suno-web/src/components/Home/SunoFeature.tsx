import { Plus} from 'lucide-react';
import SunoFeaturedCard from './SunoFeaturedCard';

export default function SunoFeature() {
  return (
    <section className='max-w-[1180px] mt-36'>
      <div className="w-full h-full">
        <div className="w-full flex items-center justify-between relative h-[36px]">

            <h3 className="text-start text-2xl sm:text-3xl font-medium  absolute sm:left-2 top-0">
            Suno Featured
            </h3>
          <button className="flex box-border  absolute sm:right-4 right-0 top-3 bottom-0">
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
        <SunoFeaturedCard color="blue" cardImageNo={1}/>
        <SunoFeaturedCard color="green" cardImageNo={2}/>

        <SunoFeaturedCard color="purple" cardImageNo={3} />
        </div>
      </div>
    </section> );
}
