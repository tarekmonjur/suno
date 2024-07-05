import { Clock5, Ellipsis, ThumbsUp, Triangle } from 'lucide-react';
import React from 'react'

interface colors {
    color: 'blue' | 'green' | 'purple' | 'pink' | 'orange' | 'red'
}
export default function SunoFeaturedCard({color}:colors) {
    let bgGradient;
    if (color === "blue") {
        bgGradient = "bg-gradient-to-r from-[#3E41F1] to-[#3E41F1]"
    } 
    else if(color === "green") {
        bgGradient = "bg-gradient-to-r from-[#007319] to-[#00F235]"
    }
    else if( color === "purple" ) {
        bgGradient ="bg-gradient-to-r from-[#820082] to-[#E2335E]"
    }
    else if( color === "pink") {
        bgGradient = "bg-gradient-to-r from-[#FF99B2] to-[#3E41F1]"
    }
    else if( color ===  "orange") {
        bgGradient = "bg-gradient-to-r from-[#C26800] to-[#FF9D2C]"
    }
    else if( color === "red") {
        bgGradient = "bg-gradient-to-r from-[#CC0000] to-[#FF3131]"
    }

  return (
    <div className="mt-4">
          <div
            className=" md:max-w-[380px] max-h-[326px]
            max-w-[350px]
            "
          >
            {/*card is below*/}
            <div className={`pt-2 pb-6 h-1/2 px-5 max-h-full rounded-xl
            ${ bgGradient}
            `}>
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
  )
}
