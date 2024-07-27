'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import logoPic from '@/public/img/logo.png';

export default function NavbarContainer({ children} : Readonly<{
  children: React.ReactNode;
}>): React.ReactElement {
  return (
    <header className="fixed top-0 flex justify-center z-50 w-screen bg-white">
      <nav className="full-w max-w-[1540px] ml-20 mr-10 sm:ml-[10%] md:ml-[5%] xs:ml-1 xs:mr-1 lg:mr-[4%] lg:ml-[9%] xl:mr-[5%] xl:ml-[8%] 2xl:ml-[2%] 2xl:mr-[4%] 3xl:ml-[6%] 3xl:mr-[2%] 4xl:ml-[4%] 4xl:mr-[0%] h-[90px] bg-white w-full flex md:pt-2 md:pb-2">
        <div className="xl:max-w-[620px] w-full flex sm:justify-start pl-7 lg:pl-2 xl:pl-5 4xl:pl-0">
          <Link href={'/'} className="flex items-center sm:w-[60%] gap-1">
            <Image
              src={logoPic}
              alt={process.env.APP_DISPLAY_NAME as string}
              className="max-w-[58px] max-h-[50px] h-full w-full"
            />
            <h2 className="xs:text-2xl sm:text-2xl md:text-4xl">Music</h2>
          </Link>
        </div>

        {children}
      </nav>
    </header>
  );
}
