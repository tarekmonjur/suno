'use client';

import React from 'react';
import { EditIcon } from '../ui/icons';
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

interface IMusicSectionProps {
  data?: IUnsafeObject;
  variant?: string;
  isEdit?: boolean;
  isOption?: boolean;
}

const SongCard: React.FC<IMusicSectionProps> = ({
  data = {},
  variant,
  isEdit = false,
  isOption = false,
}) => {
  switch (variant?.toUpperCase()) {
    case 'SEARCH':
      return (
        <div className="mt-5">
          <Song isEdit={isEdit} isOption={isOption} data={data} />
        </div>
      );

    case 'SONGS':
      return (
<<<<<<< HEAD
        <div className="">
=======
        <div className="mt-4">
>>>>>>> 693b47b (songs page)
          <Song isEdit={isEdit} isOption={isOption} data={data} heightWeight={'w-32 h-22'} />
        </div>
      );

    case 'RECENT':
      return (
        <div className="mt-6">
          <h3 className="text-gray-700 font-semibold">Recent Creations</h3>
          <div className="mt-4 space-y-4">
            <Song isEdit={isEdit} isOption={isOption} data={data} />
          </div>
        </div>
      );

    case 'POPULAR':
      return (
        <div className="mt-6">
          <div className="mt-4 space-y-4">
            <Song isEdit={isEdit} isOption={isOption} data={data} />
          </div>
        </div>
      );

    case 'DEFAULT':
    default:
      return <Song isEdit={isEdit} isOption={isOption} data={data} />;
  }
};

const Song = ({
  isEdit = false,
  isOption = false,
  data = {},
  heightWeight = '',
}) => {
  return (
    <div className="h-full w-full flex justify-between gap-4 p-4 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] relative rounded-lg">
      <section className="flex sm:flex-col xs:flex-col gap-4">
        <div className="relative max-w-40 max-h-40">
          <img
            src="/img/song-lyrics.png"
            alt="song"
            className={`object-cover max-w-40 max-h-28 w-36 h-24 rounded sm:max-w-40 sm:max-h-28 xs:max-w-36 xs:max-h-28 ${heightWeight}`}
          />
          <span className="absolute bottom-4 left-[24%] text-white flex items-center gap-1">
            <ClockIcon />
            <p>03:09</p>
          </span>
        </div>
        <div className="flex flex-col gap-1 justify-center">
          <span className="flex gap-4">
            <p className="text-gray-100 text-2xl font-normal">Whispers in the Wind</p>
            <button>
              <LikeIcon color="white" />
            </button>
            <button>
              <SharedIcon color="white" />
            </button>
          </span>
          <p className="text-gray-300 text-md font-normal">
            bossa nova, uk drill, electric piano, male singer, lofi song, best song
          </p>
          <span className="flex">
            <Link href="" className="text-gray-100 font-normal text-md flex">
              <span className="m-auto">
                <ProfileIcon size={20} color="white" />
              </span>
              VibeMaster Mike
            </Link>
          </span>
        </div>
      </section>
      <section className="flex justify-between items-center gap-4 pr-4 md:relative sm:absolute sm:right-0 sm:top-[10%] xs:absolute xs:right-0 xs:top-[10%]">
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
