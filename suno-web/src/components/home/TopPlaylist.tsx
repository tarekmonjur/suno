'use client';

import { useEffect, useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  addCurrentPlaylist,
  addCurrentTrack,
  addTracks,
  currentPlaylistSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
  useGetPlaylistsQuery,
} from '@/store';
import { IPlaylistData } from '@/shared/types';
import {
  Pause,
  Play,
  ProfileIcon,
  ShareIcon,
  Share,
} from '@/components/common';
import { getShortText } from '@/shared/utils/helpers.util';
import SkeletonLoader from '@/components/common/SkeletonLoading';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import TooltipWrapper from '@/components/ui/tooltip';

export default function TopPlaylist() {
  const { data, isLoading } = useGetPlaylistsQuery({
    is_public: true,
  });
  const [playlist, setPlaylist] = useState<IPlaylistData[]>([]);

  const dispatch = useAppDispatch();
  const currentPlaylist = useSelector(currentPlaylistSelector);
  const isPlay = useSelector(isPlaySelector);

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
    setPlaylist(data?.data || []);
  }, [data]);

  const handlePlayPause = (playlistId: string) => {
    dispatch(playTrack(!isPlay));

    const findPlaylist = playlist.find((p) => p?.id === playlistId);
    if (findPlaylist && currentPlaylist?.id !== playlistId) {
      dispatch(addCurrentTrack(findPlaylist?.songs[0]));
      dispatch(addTracks(findPlaylist?.songs));
      dispatch(addCurrentPlaylist(findPlaylist));
    }
  };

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
            {isClient && isLoading && <SkeletonLoader variant="top-playlist" />}
            {isClient &&
              !isLoading &&
              (playlist || []).map((playlist: IPlaylistData, index: number) => (
                <CarouselItem
                  key={index}
                  className="xs:w-[99.7%] sm:w-[49.7%] md:w-[48.8%] lg:w-[32.3%] xl:w-[23.8%] 2xl:w-[23.96%]"
                >
                  <div className="relative top-[#000000] rounded-xl bg-gradient-to-t from-[#000000]">
                    <button className="absolute left-0 top-0 z-10 p-4">
                      <TooltipWrapper
                        className="absolute -left-6 top-8 z-20"
                        content={
                          <Share
                            url={`/playlist/${playlist?.is_source ? playlist?.id + '?source=true' : playlist?.id}`}
                            title={playlist?.name}
                            description={playlist?.description}
                          />
                        }
                      >
                        <ShareIcon />
                      </TooltipWrapper>
                    </button>
                    <button
                      className="absolute right-2 top-2 z-10"
                      onClick={() => handlePlayPause(playlist?.id)}
                    >
                      {currentPlaylist?.id !== playlist?.id ? (
                        <Play />
                      ) : (
                        <Pause />
                      )}
                    </button>
                    <img
                      src={
                        playlist?.image_url ||
                        `img/playlist-card-${Math.round(Math.random() * 4) || 1}.png`
                      }
                      className="h-[280px] max-h-[280px] w-full rounded-xl object-cover mix-blend-overlay"
                      alt={playlist?.name}
                    />

                    <div className="absolute bottom-6 w-full text-white">
                      <Link
                        href={
                          playlist?.author?.user_name
                            ? `/profile/${playlist?.author?.user_name}`
                            : '#'
                        }
                        className="flex items-center justify-center gap-[3px]"
                      >
                        <ProfileIcon color="white" />
                        <span className="text-center font-normal md:text-[14px] xl:text-[16px]">
                          {playlist?.author?.display_name || 'VibeMaster Mike'}
                        </span>
                      </Link>
                      <div className="text-center font-medium text-[#F0F0F0] md:text-[18px] xl:text-[20px]">
                        <Link
                          href={`/playlist/${playlist?.is_source ? playlist?.id + '?source=true' : playlist?.id}`}
                        >
                          {getShortText(
                            playlist?.name || 'Late Night Grooves',
                            10,
                          )}
                        </Link>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext className="lg:right-[1.4%] xl:right-[1.2%] 2xl:right-[8px]" />
        </Carousel>
      </div>
    </section>
  );
}
