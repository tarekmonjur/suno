'use client';
import { useState, useRef, useEffect } from 'react';
import { OptionsIcon, ShareButton } from '@/components/common';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Options from '@/components/widgets/Options';
import { getShortText } from '@/shared/utils/helpers.util';
import { IPlaylist } from '@/shared/types';
import { BG_GRADIENT } from '@/shared/const';

interface IPlaylistCardProps {
  item: IPlaylist;
  setPlaylistIdToTrash?: (playlistId: string) => void;
}

const PlaylistCard = ({
  item,
  setPlaylistIdToTrash,
}: IPlaylistCardProps): React.ReactElement => {
  const [showOptions, setShowOptions] = useState(false);
  const optionsRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // #region Handle Select Option
  const handleClickOptions = (event: any, option: string) => {
    event.preventDefault();

    switch (option?.toUpperCase()) {
      case 'EDIT':
        if (item?.id) {
          router.push(`/playlists/${item.id}?edit=true`);
        }
        break;

      case 'ADD-SONGS':
        if (item?.id) {
          router.push(`/songs?playlist_id=${item.id}`);
        }
        break;

      case 'MOVE-TO-TRASH':
        setPlaylistIdToTrash && setPlaylistIdToTrash(item?.id);
        break;

      default:
        break;
    }
    setShowOptions(false);
  };

  // Options Toggle
  const toggleOptions = () => {
    setShowOptions((prev) => !prev);
  };

  // Handle Click Outside
  // #region Handle Click Outside
  const handleClickOutside = (event: MouseEvent) => {
    if (
      optionsRef.current &&
      !optionsRef.current.contains(event.target as Node)
    ) {
      setShowOptions(false);
    }
  };

  // Add event listener for click outside options
  // #region Events MouseDown
  useEffect(() => {
    if (showOptions) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showOptions]);

  return (
    <div className="relative flex justify-center">
      <div className="w-full overflow-hidden rounded-lg">
        <div className="relative text-center">
          {/* Background Image */}
          <img
            src={item?.image_url ? item?.image_url : '/img/playlist-card.jpeg'}
            alt="Background Image"
            className="2xl:[320px] h-[280px] w-full object-cover lg:h-[300px]"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 text-white">
            <div className="relative">
              {item?.is_public && (
                <ShareButton
                  url={`/playlist/${item?.is_source ? item?.id + '?source=true' : item?.id}`}
                  title={item?.name}
                  description={item?.description}
                  buttonClass={`${BG_GRADIENT} rounded-lg p-1`}
                />
              )}
              <button
                className="absolute right-0 top-0 p-5"
                onClick={toggleOptions}
              >
                <OptionsIcon />
              </button>
              {showOptions && (
                <Options
                  showOptions={showOptions}
                  setShowOptions={setShowOptions}
                  handleClickOptions={handleClickOptions}
                  options={['Edit', 'Add Songs', 'Move to Trash']}
                  className="!top-8 !w-44"
                />
              )}
            </div>
            <div className="mx-auto max-w-sm">
              <div className="font-poppins mt-[55%] flex flex-col items-center p-4 text-center text-white xl:mt-[50%]">
                <Link
                  href={`/playlists/${item?.id}`}
                  className="text-xl font-normal md:text-xs lg:text-xs xl:text-sm 2xl:text-lg"
                >
                  {getShortText(item?.description ?? '', 10)}
                </Link>
                <Link
                  href={`/playlists/${item?.id}`}
                  className="text-2xl font-medium md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl"
                >
                  {item?.name}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistCard;
