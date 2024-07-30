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
} from '@/components/common';
import Link from 'next/link';
import { IUnsafeObject } from '@/shared/types';

interface ISongsCardProps {
  data?: IUnsafeObject;
  variant?: string;
  isEdit?: boolean;
  isOption?: boolean;
}

interface ISongProps extends ISongsCardProps {
  className?: {
    title?: string;
    subTitle?: string;
    image?: string;
    author?: string;
    icon?: number | undefined;
  };
}

const SongCard: React.FC<ISongsCardProps> = ({
  data = {},
  variant,
  isEdit = false,
  isOption = false,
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
              image: 'w-32 h-22',
              author: '',
            }}
            isEdit={isEdit}
            isOption={isOption}
            data={data}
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
              image: 'w-28 h-20',
              author: 'text-xs',
              icon: 20,
            }}
            isEdit={isEdit}
            isOption={isOption}
            data={data}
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
              image: 'w-28 h-20',
              author: 'text-xs',
              icon: 20,
            }}
            isEdit={isEdit}
            isOption={isOption}
            data={data}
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
        />
      );
  }
};

const Song = ({
  className = {},
  isEdit = false,
  isOption = false,
  data = {},
}: ISongProps) => {
  return (
    <div className="h-full w-full flex justify-between gap-4 p-4 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] relative rounded-lg">
      <section className="flex sm:flex-col xs:flex-col gap-4">
        <Link href="/song" className="relative max-w-40 max-h-40">
          <img
            src="/img/song-lyrics.png"
            alt="song"
            className={`object-cover max-w-40 max-h-28 w-36 h-24 rounded sm:max-w-40 sm:max-h-28 xs:max-w-36 xs:max-h-28 ${className.image}`}
          />
          <span className="absolute bottom-4 left-[24%] text-white flex items-center gap-1">
            <ClockIcon />
            <p>03:09</p>
          </span>
        </Link>
        <div className="flex flex-col gap-1 justify-center">
          <span className="flex gap-4 md:flex-col lg:flex-row">
            <Link
              href="/song"
              className={`text-gray-100 text-2xl font-normal ${className.title}`}
            >
              Whispers in the Wind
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
            className={`text-gray-300 text-md font-normal ${className.subTitle}`}
          >
            bossa nova, uk drill, electric piano, male singer, lofi song
          </p>
          <span className="flex">
            <Link
              href=""
              className={`text-gray-100 font-normal text-md flex ${className.author}`}
            >
              <span className="m-auto">
                <ProfileIcon
                  size={className.icon ? className.icon - 4 : 20}
                  color="white"
                />
              </span>
              VibeMaster Mike
            </Link>
          </span>
        </div>
      </section>
      <section className="flex justify-between items-center gap-4 pr-4 md:pr-0 lg:pr-4 md:relative sm:absolute sm:right-0 sm:top-[10%] xs:absolute xs:right-0 xs:top-[10%]">
        {isEdit && (
          <button className="text-white">
            <EditIcon />
          </button>
        )}
        <button>
          <PlaySongIcon />
        </button>
        {isOption && (
          <button className="text-white md:absolute top-0 right-0 p-2">
            <OptionIcon />
          </button>
        )}
      </section>
    </div>
  );
};

export default SongCard;
