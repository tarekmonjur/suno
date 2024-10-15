'use client';

import React, { useEffect, useRef, useState } from 'react';
import { EditIcon, LikedIconToggle } from '../common/Icons';
import {
  ClockIcon,
  ProfileIcon,
  PlaySongIcon,
  OptionIcon,
  Pause,
  ShareButton,
} from '@/components/common';
import Link from 'next/link';
import { ISong } from '@/shared/types';
import { formatTime, getShortText } from '@/shared/utils/helpers.util';
import {
  addCurrentTrack,
  currentTrackSelector,
  isPlaySelector,
  PlaylistSlice,
  playTrack,
  useAppDispatch,
  userSelector,
  useUpdateSongFieldsMutation,
  CREATE_SONG_TYPE,
  contextData,
  contextSelector,
  useGenerateSongMutation,
} from '@/store';
import { useSelector } from 'react-redux';
import Options from '../widgets/Options';
import { usePathname, useRouter } from 'next/navigation';
import { ToastMessage, ToastWarningMessage } from '../wrapper';
import { downloadAudio } from '@/shared/utils/helpers.util';
import { toast } from 'react-toastify';
import ConfirmationModal from '@/components/widgets/ConfirmationModal';

interface ISongsCardProps {
  data?: ISong;
  variant?: string;
  isEdit?: boolean;
  isOption?: boolean;
  isLoading?: boolean;
  isPlay?: boolean;
  onPlay?: (song: ISong, play: boolean) => void;
  handleAddToPlaylist?: (song: any) => void;
  link: '/song' | '/songs';
  showPart?: boolean;
  isExtend?: boolean;
}

interface ISongProps extends ISongsCardProps {
  className?: {
    title?: string;
    subTitle?: string;
    image?: string;
    author?: string;
    icon?: number | undefined;
  };
  handleAddToPlaylist?: (song: any) => void;
  handleRemoveFromPlaylist?: (song: any) => void;
}

const SongCard: React.FC<ISongsCardProps | any> = ({
  data = {} as ISong,
  variant,
  isEdit = false,
  isOption = false,
  isLoading = false,
  onPlay,
  handleAddToPlaylist,
  handleRemoveFromPlaylist,
  link,
}) => {
  switch (variant?.toUpperCase()) {
    case 'CREATE':
      return (
        <div className="">
          <Song
            className={{
              title: 'md:text-2xl',
              subTitle: 'md:text-lg md:font-light',
              image: '',
              author: 'hidden',
            }}
            isEdit={isEdit}
            isOption={isOption}
            data={data}
            isLoading={isLoading}
            onPlay={onPlay}
            link={link}
            handleAddToPlaylist={handleAddToPlaylist}
            showPart={true}
          />
        </div>
      );

    case 'SEARCH':
      return (
        <div className="">
          <Song
            className={{
              title: '',
              subTitle: '',
              image: '',
              author: '',
            }}
            isExtend={true}
            showPart={true}
            data={data}
            onPlay={onPlay}
            link={link}
          />
        </div>
      );

    case 'SONGS':
      return (
        <div className="mb-2">
          <Song
            className={{
              title: '',
              subTitle: '',
              image: 'h-22 w-32',
              author: '',
            }}
            isEdit={isEdit}
            isOption={isOption}
            data={data}
            onPlay={onPlay}
            handleAddToPlaylist={handleAddToPlaylist}
            link={link}
            isLoading={isLoading}
            showPart={true}
          />
        </div>
      );

    case 'SONG':
      return (
        <div className="mt-3">
          <Song
            className={{
              title: 'text-lg',
              subTitle: 'text-sm',
              image: 'h-20 w-28',
              author: 'text-xs',
              icon: 20,
            }}
            isEdit={isEdit}
            isOption={isOption}
            data={data}
            link={link}
          />
        </div>
      );

    case 'PROFILE':
      return (
        <div className="mt-3">
          <Song
            className={{
              title: '',
              subTitle: '',
              image: '',
              author: '',
            }}
            isExtend={true}
            showPart={true}
            data={data}
            onPlay={onPlay}
            link={link}
          />
        </div>
      );

    case 'PLAYLIST':
      return (
        <div className="mt-6">
          <Song
            className={{
              title: '',
              subTitle: '',
              image: '',
              author: '',
            }}
            isEdit={isEdit}
            isExtend={true}
            isOption={isOption}
            data={data}
            onPlay={onPlay}
            handleRemoveFromPlaylist={handleRemoveFromPlaylist}
            link={link}
            showPart={true}
          />
        </div>
      );

    case 'EXTEND':
      return (
        <ExtendSong
          className={{
            title: '',
            subTitle: '',
            image: '',
            author: '',
          }}
          data={data}
          link={link}
        />
      );

    case 'DEFAULT':
    default:
      return (
        <Song
          className={{
            title: '',
            subTitle: '',
            image: '',
            author: '',
          }}
          isEdit={isEdit}
          isOption={isOption}
          data={data}
          onPlay={onPlay}
          link={link}
        />
      );
  }
};

const Song = ({
  className = {},
  isEdit = false,
  isOption = false,
  data = {} as ISong,
  isLoading = false,
  onPlay,
  handleAddToPlaylist,
  handleRemoveFromPlaylist,
  link,
  showPart,
  isExtend = false,
}: ISongProps) => {
  const songRef = useRef<any>(data?.id);
  const dispatch = useAppDispatch();
  const creteSong = useSelector(contextSelector).creteSong;
  const [updateSong, updateSongResult] = useUpdateSongFieldsMutation();
  const [generateSong, generateSongResult] = useGenerateSongMutation();
  isLoading = generateSongResult?.isLoading ? true : isLoading;
  const authUser = useSelector(userSelector);
  isExtend = isOption ? false : isExtend && authUser?.uid ? true : false;
  const currentTrack = useSelector(currentTrackSelector);
  const isPlay = useSelector(isPlaySelector);
  const [song, setSong] = useState(() => data);
  const isPlaying = currentTrack?.id == song?.id && isPlay;
  const [showOptions, setShowOptions] = React.useState(false);
  const pathName = usePathname();
  const isPlaylistPage = pathName?.startsWith('/playlists/') ? true : false;
  const isCreatePage = pathName?.startsWith('/create') ? true : false;
  const isSongsPage = pathName?.startsWith('/songs') ? true : false;
  const route = useRouter();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const handleLike = () => {
    if (!authUser?.uid) {
      ToastWarningMessage({
        title: 'Login First',
        message: 'You have to login in your account.',
      });
      return;
    }
    const likes = [...(song?.likes ?? [])];
    const idIndex = likes.findIndex((id) => id === authUser?.uid);
    if (idIndex > -1) {
      likes.splice(idIndex, 1);
      updateSong({ songId: song?.id, data: { like_count: false } });
    } else {
      likes.push(authUser?.uid ?? '');
      updateSong({ songId: song?.id, data: { like_count: true } });
    }
    setSong({ ...song, likes });
  };

  // region Handle Download Song
  function handleDownload(audioUrl: string) {
    const toastId = Date.now() + 'downloadSong';
    ToastMessage({
      title: 'Star Downloading Song....',
      options: { isLoading: true, toastId: toastId },
    });
    downloadAudio(audioUrl, (progress) => {
      if (progress < 100) {
        toast.update(toastId, {
          render: `Downloading Progress ${progress.toFixed(0)}%`,
          autoClose: 5000,
          isLoading: true,
        });
      } else {
        toast.dismiss(toastId);
      }
    });
  }

  const handlePlayPause = () => {
    dispatch(playTrack(!isPlay));
    onPlay && onPlay(song, !isPlay);

    if (currentTrack?.id !== song?.id) {
      dispatch(addCurrentTrack(song));
    }
  };

  // #region Move to Trash
  const setupMoveToTrashModal = (trackId: string) => {
    if (trackId) {
      setOpenDeleteModal(true);
    }
  };

  const handleMoveToTrash = async (songId: string) => {
    if (songId) {
      await updateSong({
        songId: songId,
        data: {
          is_trashed: true,
        },
      });
      if (isPlaylistPage) {
        dispatch(PlaylistSlice.util.invalidateTags(['Playlist']));
      }
      setOpenDeleteModal(false);
    }
  };

  const handleExtendSong = (song: ISong) => {
    dispatch(
      contextData({
        type: CREATE_SONG_TYPE,
        payload: {
          ...creteSong,
          extend: song,
          continue_clip_id: song?.id,
          continue_at: song?.metadata?.duration,
          title: song?.title,
          tags: song?.metadata?.tags,
        },
      }),
    );
    if (!isCreatePage) {
      route.push('/create');
    }
  };

  const handleGenerateFullSong = async (songId: string) => {
    if (songId) {
      songRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // const element = document.getElementById(`song-${songId}`);
      // element?.scrollIntoView({
      //   behavior: 'smooth',
      //   block: 'start',
      // });

      if (!isCreatePage || !isSongsPage) {
        route.push('/songs');
      }

      await generateSong({
        song_id: songId,
      });
    }
  };

  // #region Handle Select Option
  const handleClickOptions = (event: any, option: string) => {
    event.preventDefault();

    switch (option?.toUpperCase()) {
      case 'ADD-TO-PLAYLIST':
        handleAddToPlaylist && handleAddToPlaylist(song?.id);
        break;

      case 'REMOVE-FROM-PLAYLIST':
        handleRemoveFromPlaylist && handleRemoveFromPlaylist(song?.id);
        break;

      case 'DOWNLOAD':
        handleDownload(song?.audio_url);
        break;

      case 'MOVE-TO-TRASH':
        setupMoveToTrashModal && setupMoveToTrashModal(song?.id);
        break;

      case 'EXTEND-SONG':
        handleExtendSong && handleExtendSong(song);
        break;

      case 'GET-FULL-SONG':
        handleGenerateFullSong && handleGenerateFullSong(song?.id);
        break;

      default:
        break;
    }
    setShowOptions(false);
  };

  const songUrl = `${link}/${song?.id}${song?.is_source ? '?source=true' : ''}`;
  const songShareUrl = `/song/${song?.id}${song?.is_source ? `?source=true&title=${song?.title}` : ''}`;
  let parts = 0;
  if (song?.metadata?.history) {
    try {
      parts = JSON.parse(song?.metadata?.history).length;
    } catch (error) {}
  }

  let isFullSong = false;
  if (song?.metadata?.concat_history && song?.metadata?.type === 'concat') {
    isFullSong = true;
  }

  if (isLoading) {
    const timeoutId = setTimeout(() => {
      songRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      clearTimeout(timeoutId);
    }, 100);
  }

  return (
    <>
      <div
        id={'song-' + song?.id}
        ref={songRef}
        className={`relative ${isLoading && 'song-progress-bar'} ${isPlaying && 'song-play'} flex h-full w-full justify-between gap-4 rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-4`}
      >
        <ConfirmationModal
          title="Trash Confirmation"
          description="Are you sure you want to delete this"
          confirmBtnText="Move to Trash"
          isOpen={openDeleteModal}
          onClose={() => setOpenDeleteModal(false)}
          onConfirm={() => handleMoveToTrash(song?.id)}
          itemName="Song"
          isLoading={updateSongResult?.isLoading}
        />
        <section className="z-20 flex gap-4 xs:flex-col sm:flex-col">
          <Link href={songUrl} className="relative max-h-40 max-w-40">
            <img
              src={
                song?.image_url && song.image_url !== ''
                  ? song?.image_url
                  : '/img/song-lyrics.png'
              }
              alt={song?.title}
              className={`h-24 max-h-28 w-36 max-w-40 rounded object-cover xs:max-h-28 xs:max-w-36 sm:max-h-28 sm:max-w-40 ${className.image}`}
            />
            <span className="absolute bottom-4 left-[24%] flex items-center gap-1 text-white">
              <ClockIcon />
              <p>{formatTime(+(song?.metadata?.duration ?? 0)) || '0:00'}</p>
            </span>
          </Link>
          <div className="flex flex-col justify-center gap-1">
            <span className="flex items-center gap-4 md:flex-col lg:flex-row">
              <Link
                href={songUrl}
                className={`text-2xl font-normal text-gray-100 ${className.title}`}
              >
                {song?.title ?? ''}
              </Link>

              <span className="flex xs:gap-4 sm:gap-4 md:flex-row md:gap-4">
                {!song?.is_source && (
                  <button className="flex" onClick={handleLike}>
                    <LikedIconToggle
                      size={className.icon ?? undefined}
                      isLiked={song?.likes?.includes(authUser?.uid ?? '')}
                    />
                  </button>
                )}
                {song?.is_public && (
                  <ShareButton
                    className="no-class"
                    url={songShareUrl}
                    title={data?.title}
                    description={data?.metadata?.gpt_description_prompt}
                  />
                )}
              </span>
              {showPart && parts ? (
                <span className="rounded bg-purple-500 px-2 py-0.5 text-xs font-medium text-white xs:hidden sm:hidden md:visible lg:text-sm">
                  Extended
                </span>
              ) : isFullSong ? (
                <span className="rounded bg-purple-500 px-2 py-0.5 text-xs font-medium text-white xs:hidden sm:hidden md:visible lg:text-sm">
                  Full Song
                </span>
              ) : (
                ''
              )}
            </span>
            <p
              className={`text-md font-normal text-gray-300 ${className.subTitle}`}
            >
              {song?.metadata?.prompt
                ? getShortText(song?.metadata?.prompt)
                : getShortText(song?.metadata?.gpt_description_prompt ?? '')}
            </p>
            <span className="flex">
              <Link
                href={
                  song?.author?.user_name
                    ? `/profile/${song?.author?.user_name}`
                    : '#'
                }
                className={`text-md flex font-normal text-gray-100 ${className.author}`}
              >
                <span className="m-auto">
                  <ProfileIcon
                    size={className.icon ? className.icon - 4 : 20}
                    color="white"
                  />
                </span>
                {song?.author?.display_name ?? 'VibeMaster Mike'}
              </Link>
            </span>
          </div>
        </section>
        <section className="flex items-center justify-center gap-2 pr-0 xs:absolute xs:right-0 xs:top-[10%] xs:flex-row sm:absolute sm:right-0 sm:top-[10%] sm:flex-row md:relative md:pr-0 lg:pr-4">
          {showPart && parts ? (
            <span className="rounded bg-purple-500 px-2 py-0.5 text-xs font-medium text-white xs:visible sm:visible md:hidden lg:text-sm">
              Extended
            </span>
          ) : isFullSong ? (
            <span className="rounded bg-purple-500 px-2 py-0.5 text-xs font-medium text-white xs:visible sm:visible md:hidden lg:text-sm">
              Full Song
            </span>
          ) : (
            ''
          )}
          {isEdit && (
            <button
              className="z-20 text-white"
              onClick={() => route.push(`/songs/${song?.id}?edit=true`)}
            >
              <EditIcon />
            </button>
          )}
          <button
            className={`z-20 ${!(isOption || isExtend) ? 'xs:pr-2 sm:pr-2' : ''}`}
            onClick={handlePlayPause}
          >
            {!isPlaying ? <PlaySongIcon /> : <Pause size={40} />}
          </button>
          {(isOption || isExtend) && (
            <button
              className="right-0 top-0 z-20 p-2 text-white md:absolute"
              onClick={() => setShowOptions(!showOptions)}
            >
              <OptionIcon />
            </button>
          )}

          {showOptions ? (
            <Options
              showOptions={showOptions}
              setShowOptions={setShowOptions}
              handleClickOptions={handleClickOptions}
              options={
                !isExtend
                  ? [
                      `${!isPlaylistPage ? 'Add to Playlist' : 'Remove from Playlist'}`,
                      `${!isPlaylistPage ? 'Extend Song' : ''}`,
                      `${!isPlaylistPage && !isFullSong && showPart && parts ? 'Get Full Song' : ''}`,
                      'Download',
                      'Move to Trash',
                    ]
                  : [
                      `${!isPlaylistPage ? 'Extend Song' : ''}`,
                      `${!isPlaylistPage && !isFullSong && showPart && parts ? 'Get Full Song' : ''}`,
                    ]
              }
              className="!top-6 !w-44"
            />
          ) : null}
        </section>
      </div>
    </>
  );
};

const ExtendSong = ({ className = {}, data = {} as ISong, link }: any) => {
  const [song, setSong] = useState(() => data);
  const songUrl = `${link}/${data?.id}${data?.is_source ? '?source=true' : ''}`;

  useEffect(() => {
    setSong(data);
  }, [data]);

  return (
    <div
      className={`relative flex h-full w-full justify-between gap-2 rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-2`}
    >
      <section className="z-20 flex gap-4">
        <Link href={songUrl} className="relative max-h-20 max-w-28">
          <img
            src={
              song?.image_url && song.image_url !== ''
                ? song?.image_url
                : '/img/song-lyrics.png'
            }
            alt={song?.title}
            className={`h-24 max-h-20 max-w-28 rounded object-cover ${className.image}`}
          />
          <span className="absolute bottom-4 left-[24%] flex items-center gap-1 text-white">
            <ClockIcon />
            <p>{formatTime(+(song?.metadata?.duration ?? 0)) || '0:00'}</p>
          </span>
        </Link>
        <div className="flex flex-col justify-center gap-1">
          <span className="flex flex-col items-center gap-1">
            <Link
              href={songUrl}
              className={`text-md font-normal text-gray-100 xs:text-xl sm:text-xl ${className.title}`}
            >
              {song?.title ?? ''}
            </Link>
            <span className="text-sm font-normal text-gray-100">
              {song?.metadata?.tags}
            </span>
          </span>
        </div>
      </section>
    </div>
  );
};

export default SongCard;
