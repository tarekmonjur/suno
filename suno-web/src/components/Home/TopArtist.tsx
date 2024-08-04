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
        {arr.map((_: any, index: number) => (
          <CarouselItem
            key={index}
            className="group flex basis-1/3 justify-center sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/5 2xl:basis-1/6"
          >
            <button className="relative h-[150px] w-[150px] xs:h-[99%] xs:w-[98%] sm:h-[95%] sm:w-[95%] md:h-[180px] md:w-[180px] lg:h-[97%] lg:w-[95%]">
              <img
                src="/crousel-image.png"
                className="h-full w-full rounded-[50%] border-4 bg-[#F27400] object-cover"
                alt=""
              />
              <div className="invisible absolute bottom-0 flex h-full w-full justify-center rounded-[50%] border-4 bg-black bg-opacity-40 text-white group-hover:visible">
                <span className="pt-[60%] text-center text-base">
                  Artist Name
                </span>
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
