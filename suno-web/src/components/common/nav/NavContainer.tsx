'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import logoPic from '@/public/img/logo.png';

export default function NavbarContainer({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactElement {
  return (
    <header className="fixed top-0 z-50 flex w-screen justify-center bg-white">
      <nav className="full-w ml-20 mr-10 flex h-[90px] w-full max-w-[1540px] bg-white xs:ml-1 xs:mr-1 sm:ml-[10%] md:ml-[5%] md:pb-2 md:pt-2 lg:ml-[9%] lg:mr-[3%] xl:ml-[9%] xl:mr-[3%] 2xl:ml-[2%] 2xl:mr-[4%] 3xl:ml-[6%] 3xl:mr-[2%] 4xl:ml-[2.5%] 4xl:mr-[0%]">
        <div className="flex w-full pl-7 sm:justify-start lg:pl-2 xl:max-w-[620px] xl:pl-5 4xl:pl-0">
          <Link href={'/'} className="flex items-center gap-1 sm:w-[60%]">
            <Image
              src={logoPic}
              alt={process.env.NEXT_PUBLIC_APP_DISPLAY_NAME as string}
              className="h-full max-h-[50px] w-full max-w-[58px]"
            />
            <h2 className="xs:hidden sm:text-2xl md:text-4xl">
              {process.env.NEXT_PUBLIC_APP_DISPLAY_NAME}
            </h2>
          </Link>
        </div>

        {children}
      </nav>
    </header>
  );
}
