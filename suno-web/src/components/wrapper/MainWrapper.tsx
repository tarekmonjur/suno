'use client';

import { IWrapperProps } from './type';

/**
 // #region MAIN CONTAINER DIV
 * @param props
 * @returns
 */
export const MainWrapper: React.FC<IWrapperProps> = (props) => {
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
export const MainContainerWrapper: React.FC<IWrapperProps> = (props) => {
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
        className={`w-full md:w-3/4 float-none md:float-right pl-8 pr-4 2xl:pr-16 3xl:pr-4 lg:w-[80%] xl:w-[84%] pt-[70px] xs:pt-[40px] ${props.className ?? ''}`}
      >
        {props.children}
      </main>
    );
  }
};
