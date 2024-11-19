import React from 'react';
import { useSelector } from 'react-redux';
import {
  addCurrentTrack,
  addTracks,
  isPlaySelector,
  playTrack,
  useAppDispatch,
  useGetSongsQuery,
} from '@/store';

import {
  ClassicGuitarIcon,
  ElectronicIcon,
  HatIcon,
  HeadPhoneIcon,
  JazzIcon,
  MicroPhoneIcon,
  Pause,
  PlayRoundIcon,
  RockGuitarIcon,
  SpeakerIcon,
} from '@/components/common';
import SkeletonLoader from '../common/SkeletonLoading';
interface IIconName {
  iconName?:
    | 'Pop'
    | 'Rock'
    | 'Hip-Hop'
    | 'Jazz'
    | 'Classical'
    | 'Electronic'
    | 'Country'
    | 'R&B/Soul';
  color?:
    | 'pink'
    | 'orange'
    | 'yellow'
    | 'green'
    | 'blue'
    | 'purple'
    | 'light-orange'
    | 'light-blue';
  handlePlay: (category: string) => void;
  currentPlay: string;
}
export default function BrowsCatCard({
  iconName,
  color,
  handlePlay,
  currentPlay,
}: IIconName) {
  const iconList: Record<string, JSX.Element> = {
    Pop: <MicroPhoneIcon />,
    Rock: <RockGuitarIcon />,
    'Hip-Hop': <HeadPhoneIcon />,
    Jazz: <JazzIcon />,
    Classical: <ClassicGuitarIcon />,
    Electronic: <ElectronicIcon />,
    Country: <HatIcon />,
    'R&B/Soul': <SpeakerIcon />,
  };

  const gradientList: Record<string, string> = {
    pink: 'from-[#FE84FE] to-[#984F98]',
    orange: 'from-[#FF8900] to-[#99754B]',
    yellow: 'from-[#FFFF72] to-[#999944]',
    green: 'from-[#68FF89] to-[#3E9952]',
    blue: 'from-[#4FB2FF] to-[#2F6B99]',
    purple: 'from-[#C57AFF] to-[#764999]',
    'light-orange': 'from-[#FFB172] to-[#996A44]',
    'light-blue': 'from-[#63B0FF] to-[#3B6999]',
  };
  let icon: JSX.Element = iconList.Pop;
  let gradient: string = gradientList.purple;

  if (iconList.hasOwnProperty((iconName as string) || '')) {
    icon = iconList[iconName as string];
  }
  if (gradientList.hasOwnProperty((color as string) || '')) {
    gradient = gradientList[color as string];
  }

  const dispatch = useAppDispatch();
  const { data, isLoading } = useGetSongsQuery({
    search: iconName,
  });
  const isPlay = useSelector(isPlaySelector);
  const isPlaying = isPlay && currentPlay === iconName;

  const handlePlayPause = () => {
    dispatch(playTrack(!isPlay));
    handlePlay(iconName as string);
    if (!isPlaying) {
      dispatch(addCurrentTrack(data?.data?.[0]));
      dispatch(addTracks(data?.data));
    }
  };

  return (
    <div
      className={`bg-gradient-to-b ${gradient} relative flex max-h-[100px] min-h-[100px] justify-center rounded-lg md:w-[48.6%] lg:w-[32%] xl:w-[23.5%] 2xl:w-[23.9%]`}
    >
      {isLoading ? (
        <SkeletonLoader variant="category" />
      ) : (
        <>
          <img
            src="img/browse-cat-card.png"
            className={`w-full rounded-lg object-cover mix-blend-overlay`} // if the card sharpness is too much then add the opacity-60 in className of image to make it lighter
            alt=""
          />
          <span className="absolute top-[32px] mr-4 flex items-center gap-3 text-[#F0F0F0]">
            {icon}
            <p className="text-[24px]">{iconName?.toLowerCase()}</p>
            <button onClick={handlePlayPause}>
              {!isPlaying ? <PlayRoundIcon /> : <Pause />}
            </button>
          </span>
        </>
      )}
    </div>
  );
}
