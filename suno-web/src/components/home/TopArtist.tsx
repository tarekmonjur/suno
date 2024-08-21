import * as React from 'react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import SkeletonLoader from '../common/SkeletonLoading';
import Link from 'next/link';
import { IUserProfile } from '@/shared/types';

export default function TopArtist({
  data,
  isLoading,
}: {
  data: any;
  isLoading: boolean;
}) {
  return (
    <Carousel
      opts={{
        align: 'start',
      }}
      className="w-full"
    >
      <CarouselContent className="justify-center">
        {isLoading
          ? Array.from([1, 2, 3, 4, 5, 6]).map((index) => (
              <CarouselItem
                key={index}
                className="group flex basis-1/3 justify-center sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/5 2xl:basis-1/6"
              >
                <SkeletonLoader variant="artist" />
              </CarouselItem>
            ))
          : data.map((item: IUserProfile, index: number) => (
              <CarouselItem
                key={index}
                className="group flex basis-1/3 justify-center sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/5 2xl:basis-1/6"
              >
                <Link
                  href={'/profile/' + item.userName}
                  className="relative h-[150px] w-[150px] xs:h-[99%] xs:w-[98%] sm:h-[95%] sm:w-[95%] md:h-[180px] md:w-[180px] lg:h-[97%] lg:w-[95%]"
                >
                  <img
                    src={
                      item?.photoUrl
                        ? item?.photoUrl
                        : '/img/default-avatar.png'
                    }
                    className="h-full w-full rounded-[50%] border-4 bg-[#F27400] object-cover"
                    alt={item?.userName}
                  />
                  <div className="invisible absolute bottom-0 flex h-full w-full justify-center rounded-[50%] border-4 bg-black bg-opacity-40 text-white group-hover:visible">
                    <span className="pt-[60%] text-center text-base">
                      {item?.displayName}
                    </span>
                  </div>
                </Link>
              </CarouselItem>
            ))}
      </CarouselContent>
      <CarouselPrevious className="ml-2" />
      <CarouselNext />
    </Carousel>
  );
}
