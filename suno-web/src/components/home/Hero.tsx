'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import TopArtist from '@/components/home/TopArtist';
import SearchSongs from '@/components/home/SearchSongs';
import Link from 'next/link';
import { useGetProfilesQuery } from '@/store';

export default function Hero() {
  const { data, isLoading } = useGetProfilesQuery({});
  const route = useRouter();
  const handleSearch = (search: string = '') => {
    route.push('/song/?query=' + search);
  };

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section className="h-full max-h-[635px] w-full xs:mt-5 sm:mt-8 md:mt-10 lg:mt-14">
      <div className="h-full w-full text-white">
        <SearchSongs onSearch={handleSearch} />
        <div
          id="meta-div"
          className="relative h-[520px] max-h-[599px] rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] md:mt-7 xl:h-[550px] 2xl:h-[590px]"
        >
          <div className="items-items-start flex h-full w-full flex-col gap-10 md:gap-7">
            <h1 className="mt-10 max-w-[637px] text-center text-5xl font-semibold sm:mt-16 sm:text-4xl md:ml-10 md:text-start md:text-6xl lg:ml-7 lg:mt-20 lg:max-w-[480px] lg:text-5xl xl:max-w-[60%] xl:pl-5 xl:text-6xl 2xl:text-[5rem]">
              Calling All Music Innovators and Fans
            </h1>
            <p className="max-w-[516px] text-center text-lg font-medium font-normal xs:pl-5 xs:pr-5 sm:pl-5 sm:pr-5 sm:text-2xl md:ml-10 md:text-start md:text-3xl lg:ml-7 lg:max-w-[480px] lg:pl-0 lg:text-2xl xl:max-w-[55%] xl:pl-5 xl:text-3xl">
              Discover Emerging Artists, Curate Unique Playlists, and Engage
              with a Lively Community.
            </p>
            <div className="ml-12 flex h-[55px] max-h-[55px] max-w-[390px] items-center justify-center gap-2 rounded bg-[#FFFFFF] shadow-xl drop-shadow-2xl xs:ml-5 sm:ml-14">
              <img src="img/magic-icon.png" alt="magic" />
              <Link
                href="/create"
                className="max-w-[370px] bg-gradient-to-tr from-[#0400BB] to-[#0066FF] bg-clip-text font-medium text-transparent sm:w-[270px]"
              >
                Start Creating Your Own Music Effortlessly
              </Link>
            </div>
          </div>

          <div className="absolute z-0 hidden max-h-[700px] md:right-2 lg:-mt-[640px] lg:block xl:right-4 xl:-mt-[670px] xl:block 2xl:right-6 2xl:-mt-[710px]">
            <div className="h-[640px] overflow-hidden xl:h-[670px] 2xl:h-[710px]">
              <img
                src="img/hero-section-image.png"
                alt="music"
                className="h-[700px] max-h-[800px] object-cover xl:h-[750px] 2xl:h-[800px]"
              />
            </div>
          </div>
          {isClient && data?.length ? (
            <div className="absolute mt-[-110px] flex w-full justify-center xs:w-[100%] sm:w-[480px] md:w-[768px] lg:w-[100%] xl:w-[100%] 2xl:w-[1440px]">
              <TopArtist isLoading={isLoading} data={data || []} />
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>
    </section>
  );
}
