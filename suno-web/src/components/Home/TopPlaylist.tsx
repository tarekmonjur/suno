import * as React from 'react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Plus } from 'lucide-react';

export default function TopPlaylist() {
  const dummyDataForTopPlaylistCard = [
    {
      name: 'VibeMaster Mike',
      description: 'Late Night Grooves',
      img: 'Playlist-card-1.png',
    },
    {
      name: 'FitBeats Sarah',
      description: 'Workout Energy',
      img: 'Playlist-card-2.png',
    },
    {
      name: 'GuitarGuru Jess',
      description: 'Acoustic Favorites',
      img: 'Playlist-card-3.png',
    },
    {
      name: 'DJ Sunny',
      description: 'Summer Vibes',
      img: 'Playlist-card-4.png',
    },
    {
      name: 'VibeMaster Mike',
      description: 'Late Night Grooves',
      img: 'Playlist-card-1.png',
    },
    {
      name: 'FitBeats Sarah',
      description: 'Workout Energy',
      img: 'Playlist-card-2.png',
    },
    {
      name: 'GuitarGuru Jess',
      description: 'Acoustic Favorites',
      img: 'Playlist-card-3.png',
    },
    {
      name: 'DJ Sunny',
      description: 'Summer Vibes',
      img: 'Playlist-card-4.png',
    },
  ];

  return (
    <section className="w-full mt-14">
      <div className="w-full h-full">
        <div className="w-full flex items-center justify-between relative min-h-[38px] h-full bg-">
          <h3 className="text-start text-2xl sm:text-3xl font-medium  absolute sm:left-2 top-0">
            Top Playlist
          </h3>
        </div>

        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full max-h-[280px] h-full mt-5"
        >
          <CarouselContent className="flex lg:gap-3 xl:gap-4 2xl:gap-5 gap-5">
            {dummyDataForTopPlaylistCard.map(
              ({ name, description, img }, index: number) => (
                <CarouselItem
                  key={index}
                  className="xs:w-[99.7%] sm:w-[49.7%] md:w-[48.8%] lg:w-[32.3%] xl:w-[23.8%] 2xl:w-[23.96%]"
                >
                  <div className="rounded-xl bg-gradient-to-t from-[#000000] top-[#000000] relative">
                    <img
                      src={img || 'Playlist-card-1.png'}
                      className="object-cover max-h-[280px] h-[280px] w-full rounded-xl mix-blend-overlay"
                      alt=""
                    />

                    <span className="absolute w-full bottom-6 text-white">
                      <span className="flex items-center justify-center gap-[3px]">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M4.38505 10.321C3.44187 10.8826 0.968909 12.0293 2.47511 13.4643C3.21088 14.1653 4.03033 14.6666 5.06058 14.6666H10.9394C11.9697 14.6666 12.7891 14.1653 13.5249 13.4643C15.0311 12.0293 12.5581 10.8826 11.6149 10.321C9.4032 9.004 6.5968 9.004 4.38505 10.321Z"
                            stroke="white"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M11 4.33325C11 5.99011 9.65687 7.33325 8 7.33325C6.34315 7.33325 5 5.99011 5 4.33325C5 2.6764 6.34315 1.33325 8 1.33325C9.65687 1.33325 11 2.6764 11 4.33325Z"
                            stroke="white"
                            stroke-width="1.5"
                          />
                        </svg>
                        <p className="xl:text-[16px] md:text-[14px] text-center font-normal">
                          {name || 'VibeMaster Mike'}
                        </p>
                      </span>
                      <h3 className="text-[#F0F0F0] xl:text-[22px] md:text-[20px] text-center font-medium">
                        {description || 'Late Night Grooves'}
                      </h3>
                    </span>
                  </div>
                </CarouselItem>
              ),
            )}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext className="lg:right-[1.4%] xl:right-[1.2%] 2xl:right-[8px]" />
        </Carousel>
      </div>
    </section>
  );
}
