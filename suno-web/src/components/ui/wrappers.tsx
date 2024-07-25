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
  variant?: 'playlist' | 'musicsection';
  fullWidth?: boolean;
}

/**
// #region SCROLLER DIV CONTAINER
 * SCROLLER DIV CONTAINER
 * calc(Main Height - Nav Height - Search Bar Height - Audio Player Height - Other Paddings/Margins)
 * calc(100vh      -    90px     -   123px           -   90px              -    00)
 * @param props
 * @returns
 */
// export const ScrollContainerDiv: React.FC<IWrapperProps> = (props) => {
//   return (
//     <div
//       className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:mr-2 ${props.className ?? ''}`}
//       style={{
//         maxHeight: `calc(100vh - 90px - 123px - 90px)`,
//         overflowY: 'auto',
//       }}
//     >
//       {props.children}
//     </div>
//   );
// };

import React from 'react';

interface IWrapperProps {
  className?: string;
  variant?: 'playlist' | 'musicsection';
}

export const ScrollContainerDiv: React.FC<IWrapperProps> = (props) => {
  const { variant, className, children } = props;

  let gridClasses = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:mr-2';

  switch (variant) {
    case 'playlist':
      gridClasses = 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4';
      break;
    case 'musicsection':
      gridClasses = 'grid grid-cols-1 gap-1'; // Make each item in its own row
      break;
    default:
      gridClasses = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:mr-2';
  }

  return (
    <div
      className={`${gridClasses} ${className ?? ''}`}
      style={{
        // maxHeight: `calc(100vh - 90px - 123px - 90px)`,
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
    <div
      className={`flex fixed md:fixed left-0 right-0 top-20 md:h-screen md:flex-grow flex-col md:flex-row bg-gray-100 md:w-[100vw] 2xl:w-[100%] ${props.className ?? ''}`}
    >
      {props.children}
    </div>
  );
};

/**
// #region MAIN DIV CONTAINER CONTENTS
 * @param props
 * @returns
 */
// export const MainContainerContentsDiv: React.FC<IWrapperProps> = (props) => {
//   return (
//     <main
//       className={`w-full md:w-3/4 float-none md:float-right p-4 md:p-0 md:ml-[30px] ${props.className ?? ''}`}
//     >
//       {props.children}
//     </main>
//   );
// };
export const MainContainerContentsDiv: React.FC<IWrapperProps> = ({ className, children, fullWidth = false }) => {
  return (
    <main
      className={`w-full mr-[2rem] ml-[5rem] ${!fullWidth ? 'md:w-3/4' : ''} float-none p-4 md:p-0 2xl:w-[1440px]${className ?? ''}`}
    >
      {children}
    </main>
  );
};




// /**
// // #region MAIN DIV CONTAINER WITHOUT SIDEBAR MUSIC SECTION
//  * @param props
//  * @returns
//  */
// export const MainContainerAlone: React.FC<IWrapperProps> = (props) => {
//   return (
//     <main
//       className={`flex flex-col items-center w-[100vw] md:w-[100vw] p-4 md:p-0 md:ml-[30px] ${props.className ?? ''}`}
//     >
//       {/* <SearchWithSortBy  /> */}
//       {props.children}
//     </main>
//   );
// };

