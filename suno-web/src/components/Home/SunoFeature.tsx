import { Clock5, Ellipsis, Plus, ThumbsUp, Triangle } from 'lucide-react';
import SunoFeaturedCard from './SunoFeaturedCard';

export default function SunoFeature() {
  return (
    <section className="mt-10">
      <div className="w-full h-full bg-red-200 min-h-screen">
        <div className="w-full flex items-center justify-between">
          <h3 className="hello world md:w-[65%] text-start text-2xl">
            Suno Featured
          </h3>
          <button className="flex p-1 box-border">
            <p className="text-end">Show more</p>
            <Plus color="black" className="bg-[#D7D4D4] w-4 h-4 mt-1 rounded" />
          </button>
        </div>


        {/*card div is below*/}
        <div className="mt-4">
          <div
            className=" md:max-w-[380px] max-h-[326px]
            max-w-[350px]
            "
          >
            {/*card is below*/}
            <div className="pt-2 pb-6 h-1/2 px-5 max-h-full rounded-xl
            bg-gradient-to-r from-[#3E41F1] to-[#3E41F1]
            ">
              <>
                <div className="max-w-[100%] max-h-[60px] w-full  flex justify-end">
                  <button className="h-7 mr-5 relative top-[20px]">
                    <Ellipsis color="white" className="" />
                  </button>
                </div>
              </>
              <img
                src="arjit.png"
                alt=""
                className="mt-[-10px] rounded-lg h-[160px] object-cover aspect-[3/1]
                shadow-inner drop-shadow-2xl
                "
              />


              <>
                <div
                  className="max-w-[100%] max-h-[60px] w-full  flex justify-start
                relative top-[-24px]
               "
                >
                    <span className='flex ml-2 items-center gap-1'>
                      <img src="Suno-feature-card-icon.png" className='h-4' alt="" />
                      <p className='text-white'>Bruno Mars</p>
                    </span>
                </div>
              </>

              <div className='flex flex-col min-w-full gap-3'>
                <h2 className='text-white'>Whispers in the Wind</h2>
                <p className='text-sm text-white font-light'>bossa nova, uk drill, electric piano, male singer, lofi song, best song</p>

                <span className='flex justify-between'>
                  <span className='flex gap-1 items-center'>
                    <Clock5 color='white' className='w-4 h-4'/>
                    <p className='text-white'>03:09</p>
                  </span>

                  <span  className='flex gap-1 items-center'>
                    <Triangle color='white' className='w-4 h-4 rotate-90'/>
                    <p className='text-white'>919054</p>
                  </span>

                  <span  className='flex gap-1 items-center'>
                    <ThumbsUp color='white' className='w-4 h-4'/>
                    <p className='text-white'>23282</p>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <SunoFeaturedCard color="red"/>
      </div>
    </section>
  );
}
