'use client';
import { useState, useRef, useEffect } from 'react';
import { ShareIcon, OptionsIcon } from '@/components/common/Icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Options from '@/components/widgets/Options';

interface IPlaylistCardProps {
  item: {
    id: string;
    title: string;
    image_url: string;
    description: string;
    name: string;
  };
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
        alert(option);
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
            src={
              item?.image_url?.trim() === ''
                ? '/assets/img/card-bg-img-headphone.jpeg'
                : item?.image_url
            }
            alt="Background Image"
            className="h-auto w-full"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 text-white">
            <div className="relative">
              <div className="absolute left-0 top-0 p-4">
                <ShareIcon />
              </div>
              <button
                className="absolute right-0 top-0 p-5"
                onClick={toggleOptions}
              >
                <OptionsIcon />
              </button>
              {showOptions && (
                <div
                  ref={optionsRef}
                  className="border-lightgray absolute right-[5px] top-[10px] z-10 w-[200px] rounded-[6px] border bg-white text-black shadow-[5px_5px_30px_rgba(0,0,0,0.2)]"
                >
                  <ul className="p-2">
                    <li
                      className="cursor-pointer p-2 hover:bg-gray-100"
                      onClick={(event) => handleClickOptions(event, 'edit')}
                    >
                      Edit Playlist
                    </li>
                    <li
                      className="cursor-pointer p-2 hover:bg-gray-100"
                      onClick={(event) =>
                        handleClickOptions(event, 'add-songs')
                      }
                    >
                      Add Songs
                    </li>
                    <li
                      className="cursor-pointer p-2 hover:bg-gray-100"
                      onClick={(event) =>
                        handleClickOptions(event, 'move-to-trash')
                      }
                    >
                      Move to Trash
                    </li>
                  </ul>
                </div>
              )}
            </div>
            <div className="mx-auto max-w-sm">
              <div className="font-poppins mt-[55%] flex flex-col items-center p-4 text-center text-white xl:mt-[50%]">
                <Link
                  href={`/playlist/${item?.id}`}
                  className="text-xl font-normal md:text-xs lg:text-xs xl:text-sm 2xl:text-lg"
                >
                  {item?.description}
                </Link>
                <Link
                  href={`/playlist/${item?.id}`}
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
