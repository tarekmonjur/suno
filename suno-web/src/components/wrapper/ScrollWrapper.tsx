'use client';

import { useSelector } from 'react-redux';
import { IWrapperProps } from './type';
import { currentTrackSelector } from '@/store';

/**
// #region SCROLLER DIV CONTAINER
 * SCROLLER DIV CONTAINER
 * calc(Main Height - Nav Height - Search Bar Height - Audio Player Height - Other Paddings/Margins)
 * calc(100vh      -    90px     -   123px           -   90px              -    00)
 * @param props
 * @returns
 */
export const ScrollWrapper: React.FC<IWrapperProps> = (props) => {
  const { variant, className, children } = props;
  const currentTrack = useSelector(currentTrackSelector);

  let gridClasses = `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:mr-2 ${props.className ?? ''}`;
  let heightAdjust = '124px';

  switch (variant?.toUpperCase()) {
    case 'PLAYLIST':
      gridClasses = `grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ml-1 w-[100%] gap-6 md:mr-2 ${props.className ?? ''}`;
      heightAdjust = currentTrack ? '140px' : '80px';
      break;
    case 'PLAYLISTS':
      gridClasses = `grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xs:ml-0 sm:ml-0 ml-1 w-[100%] gap-6 md:mr-2 ${props.className ?? ''}`;
      heightAdjust = currentTrack ? '125px' : '60px';
      break;
    case 'FOLLOWING':
      gridClasses = `grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ml-1 w-[100%] gap-6 md:mr-2 ${props.className ?? ''}`;
      break;
    case 'SONGS':
    case 'SONG':
      gridClasses = 'grid grid-cols-1 gap-2';
      heightAdjust = currentTrack ? '140px' : '40px';
      break;
    case 'SEARCH':
      gridClasses = 'grid grid-cols-1 pr-3';
      heightAdjust = currentTrack ? '140px' : '40px';
      break;
    case 'CREATE':
      gridClasses = 'grid grid-cols-1 gap-4 md:mt-4';
      heightAdjust = currentTrack ? '220px' : '140px';
      break;
    case 'SUBSCRIPTION':
      gridClasses = ``;
      heightAdjust = currentTrack ? '60px' : '0px';
      break;

    default:
      gridClasses = ``;
  }

  return (
    <div
      className={`${gridClasses} ${className ?? ''}`}
      style={{
        maxHeight: `calc(100vh - 90px - ${heightAdjust} - 90px)`,
        overflowY: 'auto',
      }}
    >
      {children}
    </div>
  );
};
