'use client';

import { ShareIcon, Pause, Play, ProfileIcon } from '@/components/common/Icons';
import Link from 'next/link';
import {
  addCurrentPlaylist,
  addCurrentTrack,
  addTracks,
  currentPlaylistSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
} from '@/store';
import { useSelector } from 'react-redux';
import { IPlaylistData } from '@/shared/types';
import { getShortText } from '@/shared/utils/helpers.util';
import TooltipWrapper from '@/components/ui/tooltip';
import { Share } from '@/components/common/Share';

interface IPlaylistCardProps {
  playlist: IPlaylistData;
}

const PlaylistPlayCard = ({
  playlist,
}: IPlaylistCardProps): React.ReactElement => {
  const dispatch = useAppDispatch();
  const currentPlaylist = useSelector(currentPlaylistSelector);
  const isPlay = useSelector(isPlaySelector);

  const handlePlayPause = () => {
    dispatch(playTrack(!isPlay));

    if (playlist && currentPlaylist?.id !== playlist?.id) {
      dispatch(addCurrentTrack(playlist?.songs[0]));
      dispatch(addTracks(playlist?.songs));
      dispatch(addCurrentPlaylist(playlist));
    }
  };

  return (
    <div className="relative flex justify-center">
      <div className="w-full overflow-hidden rounded-lg">
        <div className="relative text-center">
          <img
            src={
              playlist?.image_url
                ? playlist?.image_url
                : '/img/playlist-card.jpeg'
            }
            alt="Background Image"
            className="2xl:[320px] h-[280px] w-full object-cover lg:h-[300px]"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 text-white">
            <div className="relative">
              <button className="absolute left-0 top-0 p-4">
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
              <button
                className="absolute right-0 top-0 p-5"
                onClick={handlePlayPause}
              >
                {currentPlaylist?.id !== playlist?.id ? <Play /> : <Pause />}
              </button>
            </div>
            <div className="mx-auto max-w-sm">
              <div className="font-poppins mt-[55%] flex flex-col items-center p-4 text-center text-white xl:mt-[50%]">
                <Link
                  href={
                    playlist?.author?.user_name
                      ? `/profile/${playlist?.author?.user_name}`
                      : '#'
                  }
                  className="flex items-center justify-center gap-[3px]"
                >
                  <ProfileIcon color="white" />
                  <span className="text-center font-normal md:text-[14px] xl:text-[16px]">
                    {playlist?.author?.display_name || 'VibeMaster Mike'}
                  </span>
                </Link>
                <div className="text-center font-medium text-[#F0F0F0] md:text-[18px] xl:text-[20px]">
                  <Link
                    href={`/playlist/${playlist?.is_source ? playlist?.id + '?source=true' : playlist?.id}`}
                  >
                    {getShortText(playlist?.name || 'Late Night Grooves', 10)}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistPlayCard;
