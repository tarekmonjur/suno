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
              image: 'h-22 w-32',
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
              image: 'h-20 w-28',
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
              image: 'h-20 w-28',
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
  console.log(data);
  return (
    <div className="relative flex h-full w-full justify-between gap-4 rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-4">
      <section className="flex gap-4 xs:flex-col sm:flex-col">
        <Link href="/song" className="relative max-h-40 max-w-40">
          <img
            src="/img/song-lyrics.png"
            alt="song"
            className={`h-24 max-h-28 w-36 max-w-40 rounded object-cover xs:max-h-28 xs:max-w-36 sm:max-h-28 sm:max-w-40 ${className.image}`}
          />
          <span className="absolute bottom-4 left-[24%] flex items-center gap-1 text-white">
            <ClockIcon />
            <p>03:09</p>
          </span>
        </Link>
        <div className="flex flex-col justify-center gap-1">
          <span className="flex gap-4 md:flex-col lg:flex-row">
            <Link
              href="/song"
              className={`text-2xl font-normal text-gray-100 ${className.title}`}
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
            className={`text-md font-normal text-gray-300 ${className.subTitle}`}
          >
            bossa nova, uk drill, electric piano, male singer, lofi song
          </p>
          <span className="flex">
            <Link
              href=""
              className={`text-md flex font-normal text-gray-100 ${className.author}`}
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
      <section className="flex items-center justify-between gap-4 pr-4 xs:absolute xs:right-0 xs:top-[10%] sm:absolute sm:right-0 sm:top-[10%] md:relative md:pr-0 lg:pr-4">
        {isEdit && (
          <button className="text-white">
            <EditIcon />
          </button>
        )}
        <button>
          <PlaySongIcon />
        </button>
        {isOption && (
          <button className="right-0 top-0 p-2 text-white md:absolute">
            <OptionIcon />
          </button>
        )}
      </section>
    </div>
  );
};

export default SongCard;
