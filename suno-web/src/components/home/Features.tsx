'use client';

import { Minus, Plus } from 'lucide-react';
import FeaturedCard from './FeaturedCard';
import {
  addTracks,
  contextSongs,
  tracksSelector,
  useAppDispatch,
  useGetSongsQuery,
} from '@/store';
import { useEffect, useState } from 'react';
import { ISong, ERankBy } from '@/shared/types';
import { useSelector } from 'react-redux';
import SkeletonLoader from '@/components/common/SkeletonLoading';

export default function Features({
  variant,
  title,
  className,
  colorIndex = 0,
}: {
  variant: ERankBy;
  title: string;
  className?: string;
  colorIndex?: number;
}) {
  const dispatch = useAppDispatch();
  const tracks = useSelector(tracksSelector);
  const [songs, setSongs] = useState<ISong[]>([]);
  const songsLimit = 3;
  const { data, isLoading } = useGetSongsQuery({
    is_public: true,
    search: '',
    rank_by: variant,
    version: 'home' + colorIndex,
  });

  const handlePlay = (song: ISong, play: boolean) => {
    if (play) {
      if (tracks.find((t) => t?.id != song?.id)) {
        dispatch(addTracks(songs));
      }
    }
  };

  const handleShowMore = () => {
    let songsData = songs ?? [];
    if (Array.isArray(data?.data) && data?.data?.length) {
      if (data?.data.length <= songs?.length) {
        songsData = data?.data.slice(0, songsLimit);
      } else {
        songsData = data?.data.slice(0, songs.length + songsLimit);
      }
    }

    dispatch(addTracks(songsData));
    dispatch(contextSongs(songsData));
    setSongs(songsData);
  };

  const showMore = () => {
    if (
      Array.isArray(data?.data) &&
      data?.data?.length &&
      data?.data.length <= songs?.length
    ) {
      return false;
    }
    return true;
  };

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
    const results =
      Array.isArray(data?.data) && data?.data?.length
        ? data?.data.slice(0, songsLimit)
        : [];
    setSongs(results);
    dispatch(addTracks(results));
    dispatch(contextSongs(results));
  }, [data]);

  return (
    <section className={`w-full ${className}`}>
      <div className="h-full w-full">
        <div className="flex xs:justify-center">
          <div className="relative flex h-[36px] w-full items-center justify-between xs:w-[380px] sm:w-[100%] md:w-[100%] lg:w-[100%] xl:w-[100%]">
            <h3 className="absolute top-0 text-start text-2xl font-medium sm:left-2 sm:text-3xl">
              {title}
            </h3>
            <button className="absolute bottom-0 right-0 top-3 box-border flex sm:right-4">
              <p className="text-xm text-end" onClick={handleShowMore}>
                {showMore() ? 'Show more' : 'Less more'}
              </p>
              {showMore() ? (
                <Plus
                  color="black"
                  className="mt-1 h-4 w-4 rounded bg-[#D7D4D4]"
                />
              ) : (
                <Minus
                  color="black"
                  className="mt-1 h-4 w-4 rounded bg-[#D7D4D4]"
                />
              )}
            </button>
          </div>
        </div>

        <div className="mt-4 flex h-full w-full flex-wrap justify-center gap-2 md:justify-evenly 2xl:justify-between">
          {isClient && isLoading && <SkeletonLoader variant="feature" />}
          {isClient &&
            !isLoading &&
            songs.map((song, index) => {
              colorIndex = colorIndex > 5 ? (colorIndex = 1) : colorIndex + 1;
              return (
                <FeaturedCard
                  key={index}
                  onPlay={handlePlay}
                  data={song}
                  colorIndex={colorIndex}
                />
              );
            })}
        </div>
      </div>
    </section>
  );
}
