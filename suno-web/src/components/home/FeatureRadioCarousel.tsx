'use client';

import { useSelector } from 'react-redux';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/radioCarousel';
import {
  ClockIcon,
  // LikeIcon,
  Pause,
  PlayIcon,
  ProfileIcon,
  RadioIcon,
  Share,
  SharedIcon,
} from '@/components/common';
import { IPlaylistData, ISong } from '@/shared/types';
import { formatTime, getShortText } from '@/shared/utils/helpers.util';
import {
  addCurrentTrack,
  addTracks,
  currentTrackSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
} from '@/store';
import TooltipWrapper from '../ui/tooltip';
import Link from 'next/link';

export function FeatureRadioCarousel({
  playlists = [],
}: {
  playlists: IPlaylistData[];
}) {
  return (
    <Carousel className="relative w-full justify-center">
      <CarouselContent className="">
        {playlists.map((playlist: IPlaylistData, index) => (
          <CarouselItem key={index} className="flex w-full">
            <div className="flex w-full flex-col gap-4">
              <RadioTitle
                title={playlist?.name}
                description={playlist?.description as string}
              />
              <div
                className="flex flex-col gap-4 p-5 pt-0"
                style={{
                  maxHeight: `calc(55vh)`,
                  overflowY: 'auto',
                }}
              >
                {playlist?.songs.map((song, songIndex) => (
                  <RadioSong key={songIndex} song={song} playlist={playlist} />
                ))}
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

function RadioTitle({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex w-full p-5 pb-0">
      <div className="flex items-center">
        <RadioIcon />
      </div>
      <div className="">
        <h1 className="ml-5 text-5xl text-white xs:text-xl sm:text-3xl md:text-4xl">
          {title || 'Midnight Whispers'}
        </h1>
        <p className="text-md ml-5 text-white">
          {getShortText(description, 45)}
        </p>
      </div>
    </div>
  );
}

function RadioSong({
  song,
  playlist,
}: {
  song: ISong;
  playlist: IPlaylistData;
}) {
  const dispatch = useAppDispatch();
  const currentTrack = useSelector(currentTrackSelector);
  const isPlay = useSelector(isPlaySelector);
  const isPlaying = currentTrack?.id == song?.id && isPlay;

  const handlePlayPause = () => {
    dispatch(playTrack(!isPlay));
    if (currentTrack?.id !== song?.id) {
      if (!playlist?.songs.find((s) => s?.id == currentTrack?.id)) {
        dispatch(addTracks(playlist?.songs));
      }
      dispatch(addCurrentTrack(song));
    }
  };

  const songUrl = `/song/${song?.id}${song?.is_source ? `?source=true&title=${song?.title}` : ''}`;

  return (
    <div className="flex w-full flex-col justify-between rounded bg-white p-6 md:flex-row">
      <section className="flex w-full gap-4 xs:flex-col sm:flex-col md:flex-row">
        <div className="relative max-h-[88px] w-full rounded bg-gradient-to-r from-gray-500 to-gray-500 sm:h-full sm:max-w-full md:max-w-[120px] xl:h-[177px]">
          <img
            src={song?.image_url || 'img/song-card-1.png'}
            className="h-full w-full rounded object-cover mix-blend-overlay sm:max-h-[120px] md:max-h-[120px] lg:max-w-[120px]"
            alt=""
          />
          <span className="absolute bottom-2 left-[24%] flex items-center gap-1 text-white">
            <ClockIcon />
            <p>{formatTime(+song?.metadata?.duration)}</p>
          </span>

          <span className="absolute right-0 top-0 flex flex-row-reverse gap-5 p-5 sm:visible md:hidden">
            {/* <button className="bottom-0 sm:bottom-[100%]">
              <OptionIcon />
            </button> */}
            <button
              onClick={handlePlayPause}
              className="flex h-10 max-h-10 w-10 max-w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#24AFD4] via-[#3E41F1] to-[#E2335E]"
            >
              {!isPlaying ? <PlayIcon /> : <Pause />}
            </button>
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="flex gap-4 xs:flex-col">
            <Link href={songUrl} className="text-[22px] text-[#232323]">
              {song?.title}
            </Link>
            <div className="flex gap-3">
              {/* <button className="items-center lg:flex">
                <LikeIcon />
              </button> */}
              <button className="items-center lg:flex">
                <TooltipWrapper
                  content={
                    <Share
                      url={songUrl}
                      title={song?.title}
                      description={song?.metadata?.gpt_description_prompt}
                    />
                  }
                >
                  <SharedIcon />
                </TooltipWrapper>
              </button>
            </div>
          </span>
          <p className="text-sm font-light text-gray-400">
            {getShortText(song?.metadata?.prompt, 12)}
          </p>

          <span className="flex">
            <ProfileIcon size={20} />
            <p className="text-sm font-normal text-[#232323]">
              {song?.author?.display_name}
            </p>
          </span>
        </div>
      </section>
      <div className="relative flex items-center justify-between p-5 xs:hidden sm:hidden md:block">
        <button
          onClick={handlePlayPause}
          className="flex h-10 max-h-10 w-10 max-w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#24AFD4] via-[#3E41F1] to-[#E2335E]"
        >
          {!isPlaying ? <PlayIcon /> : <Pause />}
        </button>

        {/* <button className="absolute right-0 md:top-0">
          <OptionIcon color="black" />
        </button> */}
      </div>
    </div>
  );
}
