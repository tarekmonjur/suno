'use client';

import {
  ReactElement,
  JSXElementConstructor,
  ReactNode,
  ReactPortal,
  AwaitedReactNode,
} from 'react';

interface IWrapperProps {
  children:
    | string
    | number
    | bigint
    | boolean
    | ReactElement<any, string | JSXElementConstructor<any>>
    | Iterable<ReactNode>
    | ReactPortal
    | Promise<AwaitedReactNode>
    | null
    | undefined;
  className?: string;
  isSearchable?: boolean;
  isCreateSong?: boolean;
  variant?: 'playlist' | 'songs' | 'following' | 'with-banner' | 'search';
  withBanner?: boolean;
}

/**
// #region SCROLLER DIV CONTAINER
 * SCROLLER DIV CONTAINER
 * calc(Main Height - Nav Height - Search Bar Height - Audio Player Height - Other Paddings/Margins)
 * calc(100vh      -    90px     -   123px           -   90px              -    00)
 * @param props
 * @returns
 */
export const ScrollContainerDiv: React.FC<IWrapperProps> = (props) => {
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

    default:
      gridClasses = ``;
  }

  return (
    <div
      className={`${gridClasses} ${className ?? ''}`}
      style={{
        maxHeight: `calc(100vh - 90px - 123px - 90px)`,
        overflowY: 'auto',
      }}
    >
      {children}
    </div>
  );
};

/**
 // #region MAIN CONTAINER DIV
 * @param props
 * @returns
 */
export const MainContainerDiv: React.FC<IWrapperProps> = (props) => {
  return (
    <div className="w-full flex sm:justify-center 2xl:justify-around bg-[#F5F5F5]">
      <div
        className={`xs:flex-col sm:flex-col xs:ml-0 xs:mr-0 sm:ml-0 sm:mr-0 md:ml-0 md:mr-0 h-full xs:w-[100%] sm:w-[100%] md:w-[96%] lg:w-[98%] xl:w-[98%] 2xl:w-[1640px] flex lg:mt-[80px] md:mt-[60px] sm:mt-[90px] xs:mt-[90px] ${props.className ?? ''}`}
      >
        {props.children}
      </div>
    </div>
  );
};

/**
// #region MAIN DIV CONTAINER CONTENTS
 * @param props
 * @returns
 */
export const MainContainerContentsDiv: React.FC<IWrapperProps> = (props) => {
  if (props?.withBanner === true) {
    return (
      <main
        className={`w-full md:w-3/4 float-none md:float-right lg:w-[80%] xl:w-[84%] xs:h-[100vh] sm:h-[100vh] md:h-auto ${props.className ?? ''}`}
      >
        {props.children}
      </main>
    );
  } else {
    return (
      <main
        className={`w-full md:w-3/4 float-none md:float-right p-8 lg:w-[80%] xl:w-[84%] pt-[70px] xs:pt-[40px] ${props.className ?? ''}`}
      >
        {props.children}
      </main>
    );
  }
};
