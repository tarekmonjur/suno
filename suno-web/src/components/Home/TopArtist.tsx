import * as React from "react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function TopArtist({arr}: {arr : any}) {
    if (arr) {
        console.log(arr);
        
    }
    return (
        <Carousel
      opts={{
        align: "start",
      }}
      className="w-full bg-red-200"
    >
      <CarouselContent>
        {arr.map((_:Object, index:number) => (
          <CarouselItem key={index} className="basis-1/3 sm:basis-1/4 lg:basis-1/5 xl:basis-1/6">


            <button className="w-[150px] h-[150px] 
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
