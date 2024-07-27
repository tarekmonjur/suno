import * as React from 'react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function TopArtist({ arr }: { arr: any }) {
  if (arr) {
    console.log(arr);
  }
  return (
    <Carousel
      opts={{
        align: 'start',
      }}
      className="w-full"
    >
      <CarouselContent>
        {arr.map((_: Object, index: number) => (
          <CarouselItem
            key={index}
            className="basis-1/3 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/5 2xl:basis-1/6 flex justify-center group"
          >
            <button
              className="w-[150px] h-[150px] 
             md:w-[180px] md:h-[180px] sm:w-[95%] sm:h-[95%] xs:w-[98%] xs:h-[99%] lg:w-[95%] lg:h-[97%] relative"
            >
              <img
                src="/crousel-image.png"
                className="object-cover bg-[#F27400] border-4 rounded-[50%] h-full w-full"
                alt=""
              />
              <div className="flex h-full w-full border-4 rounded-[50%] absolute text-white bottom-0 justify-center invisible group-hover:visible bg-black bg-opacity-40">
                <span className="text-center pt-[60%] text-base">Artist Name</span>
              </div>
            </button>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="ml-2" />
      <CarouselNext />
    </Carousel>
  );
}
