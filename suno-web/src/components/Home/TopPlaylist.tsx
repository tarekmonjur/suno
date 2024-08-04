import * as React from 'react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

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
    <section className="mt-14 w-full">
      <div className="h-full w-full">
        <div className="bg- relative flex h-full min-h-[38px] w-full items-center justify-between">
          <h3 className="absolute top-0 text-start text-2xl font-medium sm:left-2 sm:text-3xl">
            Top Playlist
          </h3>
        </div>

        <Carousel
          opts={{
            align: 'start',
          }}
          className="mt-5 h-full max-h-[280px] w-full"
        >
          <CarouselContent className="flex gap-5 lg:gap-3 xl:gap-4 2xl:gap-5">
            {dummyDataForTopPlaylistCard.map(
              ({ name, description, img }, index: number) => (
                <CarouselItem
                  key={index}
                  className="xs:w-[99.7%] sm:w-[49.7%] md:w-[48.8%] lg:w-[32.3%] xl:w-[23.8%] 2xl:w-[23.96%]"
                >
                  <div className="relative top-[#000000] rounded-xl bg-gradient-to-t from-[#000000]">
                    <img
                      src={img || 'Playlist-card-1.png'}
                      className="h-[280px] max-h-[280px] w-full rounded-xl object-cover mix-blend-overlay"
                      alt=""
                    />

                    <span className="absolute bottom-6 w-full text-white">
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
                        <p className="text-center font-normal md:text-[14px] xl:text-[16px]">
                          {name || 'VibeMaster Mike'}
                        </p>
                      </span>
                      <h3 className="text-center font-medium text-[#F0F0F0] md:text-[20px] xl:text-[22px]">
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
