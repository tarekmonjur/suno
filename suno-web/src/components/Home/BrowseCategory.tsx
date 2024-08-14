'use client';

import { useState } from 'react';
import BrowsCatCard from './BrowsCatCard';

export default function BrowseCategory() {
  const [currentPlay, setCurrentPlay] = useState('');

  const handlePlay = (category: string) => {
    setCurrentPlay(category);
  };
  return (
    <section className="mt-14 w-full">
      <div className="h-full w-full">
        <div className="flex xs:justify-center">
          <div className="relative flex h-[36px] w-full items-center justify-between xs:w-[380px] sm:w-[100%] md:w-[100%] lg:w-[100%] xl:w-[100%]">
            <h3 className="absolute top-0 text-start text-2xl font-medium sm:left-2 sm:text-3xl">
              Browse Categories
            </h3>
          </div>
        </div>

        <div className="mt-4 flex h-full w-full flex-wrap justify-center gap-5 lg:gap-3 xl:gap-5">
          <BrowsCatCard
            iconName="Pop"
            color="pink"
            currentPlay={currentPlay}
            handlePlay={handlePlay}
          />
          <BrowsCatCard
            iconName="Rock"
            color="orange"
            currentPlay={currentPlay}
            handlePlay={handlePlay}
          />
          <BrowsCatCard
            iconName="Hip-Hop"
            color="yellow"
            currentPlay={currentPlay}
            handlePlay={handlePlay}
          />
          <BrowsCatCard
            iconName="Jazz"
            color="green"
            currentPlay={currentPlay}
            handlePlay={handlePlay}
          />
          <BrowsCatCard
            iconName="Classical"
            color="blue"
            currentPlay={currentPlay}
            handlePlay={handlePlay}
          />
          <BrowsCatCard
            iconName="Electronic"
            color="purple"
            currentPlay={currentPlay}
            handlePlay={handlePlay}
          />
          <BrowsCatCard
            iconName="Country"
            color="light-orange"
            currentPlay={currentPlay}
            handlePlay={handlePlay}
          />
          <BrowsCatCard
            iconName="R&B/Soul"
            color="light-blue"
            currentPlay={currentPlay}
            handlePlay={handlePlay}
          />
        </div>
      </div>
    </section>
  );
}
