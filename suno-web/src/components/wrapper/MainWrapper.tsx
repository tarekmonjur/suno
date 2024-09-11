'use client';

import { useEffect } from 'react';
import { IWrapperProps } from './type';

/**
 // #region MAIN CONTAINER DIV
 * @param props
 * @returns
 */
export const MainWrapper: React.FC<IWrapperProps> = (props) => {
  useEffect(() => {
    if (window.innerWidth < 770 && document.getElementById('body')) {
      const doc = document.getElementById('body') as unknown as any;
      doc.style.backgroundColor = '#f5f5f5';
    }
  }, []);
  return (
    <div className="flex w-full bg-[#F5F5F5] sm:justify-center 2xl:justify-around">
      <div
        className={`flex h-full xs:ml-0 xs:mr-0 xs:mt-[90px] xs:w-[100%] xs:flex-col sm:ml-0 sm:mr-0 sm:mt-[90px] sm:w-[100%] sm:flex-col md:ml-0 md:mr-0 md:mt-[60px] md:w-[96%] lg:mt-[80px] lg:w-[98%] xl:w-[98%] 2xl:w-[1640px] ${props.className ?? ''}`}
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
export const MainContainerWrapper: React.FC<IWrapperProps> = (props) => {
  if (props?.withBanner === true) {
    return (
      <main
        className={`float-none w-full xs:h-[100vh] sm:h-[100vh] md:float-right md:h-auto md:w-3/4 lg:w-[80%] xl:w-[84%] ${props.className ?? ''}`}
      >
        {props.children}
      </main>
    );
  } else {
    return (
      <main
        className={`float-none w-full pl-8 pr-4 pt-[70px] xs:pl-2 xs:pr-2 xs:pt-[20px] sm:pl-4 sm:pr-4 sm:pt-[20px] md:float-right md:w-3/4 lg:w-[80%] xl:w-[84%] 2xl:pr-16 3xl:pr-4 ${props.className ?? ''}`}
      >
        {props.children}
      </main>
    );
  }
};
