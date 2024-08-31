'use client';

import React, { useEffect, useState } from 'react';
import {
  AvatarIcon,
  PlaySongIcon,
  LikeIcon,
  SimplePlayIcon,
  ShareIcon,
  Pause,
  LikedIconToggle,
} from '@/components/common/Icons';
import { IPlaylistData } from '@/shared/types';

import {
  addCurrentPlaylist,
  addCurrentTrack,
  addTracks,
  currentPlaylistSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
  userSelector,
  useUpdatePlaylistMutation,
} from '@/store';
import { useSelector } from 'react-redux';
import { ToastWarningMessage } from '@/components/wrapper';
import TooltipWrapper from '../ui/tooltip';
import { Share } from '../common/Share';

const PlaylistDetailsBanner: React.FC<any> = ({
  data,
}: {
  data: IPlaylistData;
}) => {
  const dispatch = useAppDispatch();
  const [updatePlaylist] = useUpdatePlaylistMutation();
  const authUser = useSelector(userSelector);
  const currentPlaylist = useSelector(currentPlaylistSelector);
  const isPlay = useSelector(isPlaySelector);
  const [playCount, setPlayCount] = useState<string[]>([]);
  const [playlist, setPlaylist] = useState({} as IPlaylistData);
  const isPlaying = isPlay && currentPlaylist?.id == data?.id;

  useEffect(() => {
    setPlaylist(data);
  }, [data]);

  const imageSrcRender = () => {
    if (playlist?.image_url) {
      return playlist.image_url;
    }
    return '/img/musicLyrics.jpeg';
  };

  const handlePlayPause = () => {
    dispatch(playTrack(!isPlay));

    if (currentPlaylist?.id !== playlist?.id) {
      dispatch(addCurrentTrack(playlist?.songs?.[0] || {}));
      dispatch(addTracks(playlist?.songs));
      dispatch(addCurrentPlaylist(playlist));
      if (!playlist?.is_source && !playCount.includes(playlist?.id as string)) {
        playCount.push(playlist?.id as string);
        setPlayCount(playCount);
        updatePlaylist({
          playlistId: playlist?.id,
          data: { play_count: true },
        });
      }
    }
  };

  const handleLike = () => {
    if (!authUser?.uid) {
      ToastWarningMessage({
        title: 'Login First',
        message: 'You have to login in your account.',
      });
      return;
    }
    const likes = [...(playlist?.likes ?? [])];
    const idIndex = likes.findIndex((id) => id === authUser?.uid);
    if (idIndex > -1) {
      likes.splice(idIndex, 1);
      updatePlaylist({ playlistId: playlist?.id, data: { like_count: false } });
      setPlaylist({
        ...playlist,
        likes,
        like_count: (playlist?.like_count || 0) - 1,
      });
    } else {
      likes.push(authUser?.uid ?? '');
      updatePlaylist({ playlistId: playlist?.id, data: { like_count: true } });
      setPlaylist({
        ...playlist,
        likes,
        like_count: (playlist?.like_count || 0) + 1,
      });
    }
  };

  return (
    <div className="flex w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 text-white xs:justify-normal sm:justify-normal md:h-64 md:flex-row md:pl-[10%] md:pr-[10%] 4xl:px-[20%]">
      <div className="hero-content flex flex-col items-center gap-5 pt-12 xs:gap-0 xs:pt-4 sm:gap-0 sm:pt-4 md:flex-row md:pt-0">
        <div className="xs:mt-2 sm:mt-2">
          <div className="relative">
            <img
              src={imageSrcRender()}
              className="h-[150px] w-[140px] rounded bg-white bg-cover object-cover xs:h-28 xs:w-28 sm:h-28 sm:w-28 lg:h-[150px] lg:w-[140px]"
              alt={playlist?.name}
            />
          </div>
        </div>

        <div className="text-side py-6 text-center xs:mt-[-20px] xs:flex xs:flex-col xs:items-center xs:py-6 sm:mt-[-20px] sm:flex sm:flex-col sm:items-center sm:py-12 md:py-12 md:text-left">
          <div className="flex flex-row gap-4 xs:flex-col xs:items-center xs:gap-2 sm:flex-col sm:items-center sm:gap-0 md:ml-0 md:flex-row md:items-center md:gap-0 xl:gap-4">
            <h2 className="text-4xl font-semibold leading-tight xs:text-lg sm:text-xl md:text-xl lg:text-2xl xl:text-4xl">
              {playlist?.name}
            </h2>
            <div className="ml-2 mt-1 flex items-center gap-4 xs:gap-2 md:gap-2 xl:gap-4">
              {!playlist?.is_source && (
                <button onClick={handleLike}>
                  <LikedIconToggle
                    isLiked={playlist?.likes?.includes(authUser?.uid ?? '')}
                  />
                </button>
              )}
              <button className="pt-1">
                <TooltipWrapper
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
            </div>
          </div>
          <p className="mt-1 w-[350px] text-lg font-light text-neutral-200 xs:text-sm sm:text-sm md:text-sm lg:w-[450px] xl:w-[550px] xl:text-lg">
            {playlist?.description}
          </p>
          <div className="mt-2 flex items-center gap-1 text-base xl:text-lg">
            <AvatarIcon size={22} />
            <span>{playlist?.author?.display_name}</span>
          </div>
        </div>
      </div>

      <div className="gap-y-15 mt-5 grid justify-items-end xs:mt-2 xs:flex xs:flex-col-reverse xs:items-center xs:gap-2 xs:pb-4 sm:mt-2 sm:flex sm:flex-col-reverse sm:items-center sm:gap-0 sm:gap-y-0 sm:pb-4 md:gap-y-8 lg:gap-y-6 xl:gap-y-4">
        <button
          className="relative mr-20 flex items-center justify-center xs:invisible xs:absolute sm:invisible sm:absolute md:visible md:mr-0 lg:visible"
          onClick={handlePlayPause}
        >
          {!isPlaying ? (
            <PlaySongIcon size={80} />
          ) : (
            <Pause color="#ee6180" size={80} />
          )}
        </button>
        <button
          className="relative mr-20 flex items-center justify-center xs:visible xs:top-0 xs:mr-0 sm:visible sm:top-0 sm:mr-0 sm:mt-3 md:invisible md:absolute md:top-16 md:mr-0 lg:invisible lg:absolute"
          onClick={handlePlayPause}
        >
          {!isPlaying ? (
            <PlaySongIcon size={60} />
          ) : (
            <Pause color="#ee6180" size={60} />
          )}
        </button>

        <div className="mt-20 flex items-center xs:mt-0 xs:flex-col xs:gap-2 sm:mt-0 sm:flex-col sm:gap-2 md:mr-0 md:mt-16 md:flex-col md:items-start md:gap-2 lg:items-center xl:flex-row xl:gap-5">
          <p className="xs:text-xs md:text-xs xl:text-sm">
            {playlist?.createdAt}
          </p>

          <div className="flex xs:gap-2 sm:gap-2 md:gap-2 xl:gap-5">
            <div className="flex items-center justify-center gap-1">
              <SimplePlayIcon />
              <span className="text-sm">{playlist?.play_count}</span>
            </div>

            <div className="flex items-center justify-center gap-1">
              <LikeIcon size={20} color="white" />
              <span className="text-sm">{playlist?.like_count}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistDetailsBanner;
