'use client';

import React from 'react';
import { SocialMediaIcon } from '@/components/common/Icons';
import Link from 'next/link';
import { SidebarItem } from './SidebarItem';

interface ISideBarProps {}

export const SettingsSideBar: React.FC<ISideBarProps> = ({}) => {
  return (
    <div
      className={`max-sm:w-full max-sm:mb-7 md:flex-row lg:flex-row lg:justify-between max-sm:basis-full md:h-[calc(100vh-60px)] lg:h-[calc(100vh-80px)] p-8 xl:pl-6 xl:pr-6 lg:pl-4 lg:pr-4 bg-[#efeded] sm:flex sm:flex-col max-sm:flex-col sm:h-[30%] sm:w-full lg:w-[20%] xl:w-[16%] pt-[70px] sm:p-2 sm:pl-0 sm:pr-0 xs:p-2 xs:pl-0 xs:pr-0`}
    >
      <div className="w-full text-black flex flex-col justify-between h-full">
        <div className="">
          <ul className="space-y-2 xs:flex xs:justify-evenly sm:flex sm:justify-evenly md:flex-none items-center">
            <SidebarItem name="Profile" path="/profile" />
            <SidebarItem name="Notification" path="/notification" />
            <SidebarItem name="Privacy" path="/privacy" />
            <SidebarItem name="Subscription" path="/subscription" />
          </ul>
        </div>
        <div className="flex justify-center sm:mb-[2em] relative sm:hidden xs:hidden">
          <div className=" absolute bottom-20">
            <SocialMediaIcon />
          </div>
        </div>
      </div>
    </div>
  );
};
