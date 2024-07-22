import React from 'react';
import { EditIcon, LikeIcon, PlayIcon } from '../ui/icons';

interface IMusicSectionProps {
  variant: string;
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
          <h3 className="text-gray-700 font-semibold">Recent Creations</h3>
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
        <div className="flex justify-center items-center">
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
    <div className="lg:h-[105px] bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded-lg shadow-md p-4 flex items-center">
      <img
        src="texture-treble-clef-dark-background-isolated-generative-ai.png"
        alt="cover"
        className="w-12 h-12 rounded"
      />
      <div className="ml-4 flex-grow">
        <div className="flex justify-items-start items-center">
          <h4 className="text-white mr-4">Whispers in the Wind</h4>
          <LikeIcon />
        </div>
        <p className="text-white text-sm md:text-balance">
          bossa nova, uk drill, electric piano, male singer, lofi song, best
          song
        </p>
      </div>
      <div className="flex items-center ">
        {isEdit && (
          <button className="text-white mr-8">
            <EditIcon />
          </button>
        )}
        <button className="text-white mb-16 mr-[-50px]">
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
