'use client';

import { IWrapperProps } from './type';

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

  let gridClasses = `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:mr-2 ${props.className ?? ''}`;

  switch (variant?.toUpperCase()) {
    case 'PLAYLIST':
    case 'PLAYLISTS':
      gridClasses = `grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ml-1 w-[100%] gap-6 md:mr-2 ${props.className ?? ''}`;
      break;
    case 'FOLLOWING':
      gridClasses = `grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ml-1 w-[100%] gap-6 md:mr-2 ${props.className ?? ''}`;
      break;
    case 'SONGS':
    case 'SONG':
      gridClasses = 'grid grid-cols-1 gap-4';
      break;
    case 'SEARCH':
      gridClasses = 'grid grid-cols-1 pr-3';
      break;
    case 'SEARCH':
      gridClasses = 'grid grid-cols-1 pr-3';
      break;
    case 'CREATE':
      gridClasses = 'grid grid-cols-1 gap-4 md:mt-4';
      break;

    default:
      gridClasses = ``;
  }

  return (
    <div
      className={`${gridClasses} ${className ?? ''}`}
      style={{
        maxHeight: `calc(100vh - 90px - ${variant?.toUpperCase() === 'CREATE' ? '190px' : '124px'} - 90px)`,
        overflowY: 'auto',
      }}
    >
      {children}
    </div>
  );
};
