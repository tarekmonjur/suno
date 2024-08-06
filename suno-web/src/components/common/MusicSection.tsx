import React from 'react';
import { EditIcon, LikeIcon, PlayIcon } from '@/components/common/Icons';

interface IMusicSectionProps {
  variant?: string;
  isEdit?: boolean;
}

/**
 // #region Music Section
 * @param param0
 * @returns
 */
const MusicSection: React.FC<IMusicSectionProps> = ({
  variant,
  isEdit = false,
}) => {
  switch (variant?.toUpperCase()) {
    case 'RECENT':
      return (
        <div className="mt-6">
          <h3 className="font-semibold text-gray-700">Recent Creations</h3>
          <div className="mt-4 space-y-4">
            <MusicCard isEdit={isEdit} />
          </div>
        </div>
      );

    case 'POPULAR':
      return (
        <div className="mt-6">
          {/* <h3 className="text-gray-700 font-semibold">Popular Creations</h3> */}
          <div className="mt-4 space-y-4">
            <MusicCard isEdit={isEdit} />
          </div>
        </div>
      );

    case 'DEFAULT':
    default:
      return (
        <div className="flex items-center justify-center">
          <MusicCard isEdit={isEdit} />
        </div>
      );
  }
};

/**
 // #region Music Card
 * @param param0 
 * @returns 
 */
const MusicCard = ({ isEdit = false }) => {
  return (
    <div className="flex items-center rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] p-4 shadow-md lg:h-[105px]">
      <img
        src="/assets/img/musicLyrics.jpeg"
        alt="cover"
        className="h-12 w-12 rounded"
      />
      <div className="ml-4 flex-grow">
        <div className="flex items-center justify-items-start">
          <h4 className="mr-4 text-white">Whispers in the Wind</h4>
          <LikeIcon />
        </div>
        <p className="text-sm text-white md:text-balance">
          bossa nova, uk drill, electric piano, male singer, lofi song, best
          song
        </p>
      </div>
      <div className="flex items-center">
        {isEdit && (
          <button className="mr-8 text-white">
            <EditIcon />
          </button>
        )}
        <button className="mb-16 mr-[-50px] text-white">
          <svg
            width="24"
            height="5"
            viewBox="0 0 24 5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse cx="2.6087" cy="2.5" rx="2.6087" ry="2.5" fill="white" />
            <ellipse cx="12.0003" cy="2.5" rx="2.6087" ry="2.5" fill="white" />
            <ellipse cx="21.3909" cy="2.5" rx="2.6087" ry="2.5" fill="white" />
          </svg>
        </button>
        <button>
          <PlayIcon />
        </button>
      </div>
    </div>
  );
};

export default MusicSection;
