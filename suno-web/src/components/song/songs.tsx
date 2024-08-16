'use client';

import React from 'react';
import { EditIcon } from '../common/Icons';
import {
  ClockIcon,
  LikeIcon,
  SharedIcon,
  ProfileIcon,
  PlaySongIcon,
  OptionIcon,
  Pause,
} from '@/components/common';
import Link from 'next/link';
import { ISong } from '@/shared/types';
import { formatTime, getShortText } from '@/shared/utils/helpers.util';
import {
  addCurrentTrack,
  currentTrackSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
} from '@/store';
import { useSelector } from 'react-redux';
import Options from '../widgets/Options';
import { usePathname } from 'next/navigation';
import { ToastMessage, ToastMessageWrapper } from '../wrapper';
import { downloadAudio } from '@/shared/utils/helpers.util';
import { toast } from 'react-toastify';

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
  setupMoveToTrashModal?: (song: any) => void;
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
  setupMoveToTrashModal,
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
          />
        </div>
      );

    case 'SEARCH':
      return (
        <div className="mt-5">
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
        </div>
      );

    case 'SONGS':
      return (
        <div className="">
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
            setupMoveToTrashModal={setupMoveToTrashModal}
            link={link}
            isLoading={isLoading}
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
              title: 'text-lg',
              subTitle: 'text-sm',
              image: 'h-20 w-28',
              author: 'text-xs',
              icon: 20,
            }}
            isEdit={isEdit}
            isOption={isOption}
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
            isOption={isOption}
            data={data}
            onPlay={onPlay}
            handleRemoveFromPlaylist={handleRemoveFromPlaylist}
            link={link}
          />
        </div>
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
  setupMoveToTrashModal,
  link,
}: ISongProps) => {
  const dispatch = useAppDispatch();
  const currentTrack = useSelector(currentTrackSelector);
  const isPlay = useSelector(isPlaySelector);
  const isPlaying = currentTrack?.id == data?.id && isPlay;
  const [showOptions, setShowOptions] = React.useState(false);
  const pathName = usePathname();
  const isPlaylistPage = pathName?.startsWith('/playlists/') ? true : false;

  // #region Handle Select Option
  const handleClickOptions = (event: any, option: string) => {
    event.preventDefault();

    switch (option?.toUpperCase()) {
      case 'ADD-TO-PLAYLIST':
        handleAddToPlaylist && handleAddToPlaylist(data?.id);
        break;

      case 'REMOVE-FROM-PLAYLIST':
        handleRemoveFromPlaylist && handleRemoveFromPlaylist(data?.id);
        break;

      case 'DOWNLOAD':
        handleDownload(data?.audio_url);
        break;

      case 'MOVE-TO-TRASH':
        setupMoveToTrashModal && setupMoveToTrashModal(data?.id);
        break;

      default:
        break;
    }
    setShowOptions(false);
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
    onPlay && onPlay(data, !isPlay);

    if (currentTrack?.id !== data?.id) {
      dispatch(addCurrentTrack(data));
    }
  };

  return (
    <div
      className={`relative ${isLoading && 'song-progress-bar'} ${isPlaying && 'song-play'} flex h-full w-full justify-between gap-4 rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-4`}
    >
      <section className="z-20 flex gap-4 xs:flex-col sm:flex-col">
        <Link
          href={`${link}/${data?.id}${data?.is_source ? '?source=true' : ''}`}
          className="relative max-h-40 max-w-40"
        >
          <img
            src={
              data?.image_url && data.image_url !== ''
                ? data?.image_url
                : '/img/song-lyrics.png'
            }
            alt={data?.title}
            className={`h-24 max-h-28 w-36 max-w-40 rounded object-cover xs:max-h-28 xs:max-w-36 sm:max-h-28 sm:max-w-40 ${className.image}`}
          />
          <span className="absolute bottom-4 left-[24%] flex items-center gap-1 text-white">
            <ClockIcon />
            <p>{formatTime(+(data?.metadata?.duration ?? 0)) || '0:00'}</p>
          </span>
        </Link>
        <div className="flex flex-col justify-center gap-1">
          <span className="flex gap-4 md:flex-col lg:flex-row">
            <Link
              href={`${link}/${data?.id}${data?.is_source ? '?source=true' : ''}`}
              className={`text-2xl font-normal text-gray-100 ${className.title}`}
            >
              {data?.title ?? 'Whispers in the Wind'}
            </Link>
            <span className="flex md:flex-row md:gap-4">
              <button>
                <LikeIcon size={className.icon ?? undefined} color="white" />
              </button>
              <button>
                <SharedIcon size={className.icon ?? undefined} color="white" />
              </button>
            </span>
          </span>
          <p
            className={`text-md font-normal text-gray-300 ${className.subTitle}`}
          >
            {data?.metadata?.prompt
              ? getShortText(data?.metadata?.prompt)
              : 'bossa nova, uk drill, electric piano, male singer'}
          </p>
          <span className="flex">
            <Link
              href={
                data?.author?.user_name
                  ? `/profile/${data?.author?.user_name}`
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
              {data?.author?.display_name ?? 'VibeMaster Mike'}
            </Link>
          </span>
        </div>
      </section>
      <section className="z-20 flex items-center justify-between gap-4 pr-4 xs:absolute xs:right-0 xs:top-[10%] sm:absolute sm:right-0 sm:top-[10%] md:relative md:pr-0 lg:pr-4">
        {isEdit && (
          <button className="text-white">
            <EditIcon />
          </button>
        )}
        <button onClick={handlePlayPause}>
          {!isPlaying ? <PlaySongIcon /> : <Pause size={40} />}
        </button>
        {isOption && (
          <button
            className="right-0 top-0 p-2 text-white md:absolute"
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
            options={[
              `${!isPlaylistPage ? 'Add to Playlist' : 'Remove from Playlist'}`,
              'Download',
              'Move to Trash',
            ]}
          />
        ) : null}
      </section>
    </div>
  );
};

export default SongCard;
