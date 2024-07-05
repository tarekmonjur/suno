import * as React from "react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function CarouselSize({arr}:any) {
    if (arr) {
        console.log(arr);
        
    }
    return (
        <Carousel
      opts={{
        align: "start",
      }}
      className="relative left-0 w-[330px] max-w-[1400px] 
      sm:w-[590px]
      md:w-[700px]
      lg:max-w-[840px] lg:w-full
      xl:max-w-[1140px]
      2xl:max-w-[1390px] 2xl:w-full
      xl:top-[-5px] xl:left-3
      xl:w-full

      "
    >
      <CarouselContent>
        {arr.map((_:Object, index:number) => (
          <CarouselItem key={index} className="basis-1/1 sm:basis-1/3 md:basis-1/3 lg:basis-1/4 xl:basis-1/6">


            <button className=" w-[150px] h-[150px] 
             md:w-[180px] md:h-[180px]">
                  <img src="/crousel-image.png" className="object-cover bg-[#F27400] border-4 rounded-[50%] h-full w-full" alt="" />
                </button>

          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
