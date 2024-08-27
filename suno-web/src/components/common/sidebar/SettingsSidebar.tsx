'use client';

import React from 'react';
import { SocialMediaIcon } from '@/components/common/Icons';
import { SidebarItem } from './SidebarItem';

interface ISideBarProps {}

export const SettingsSideBar: React.FC<ISideBarProps> = ({}) => {
  return (
    <div
      className={`max-sm:w-full max-sm:mb-7 max-sm:basis-full max-sm:flex-col bg-[#efeded] p-8 pt-[70px] xs:p-2 xs:pl-0 xs:pr-0 sm:flex sm:h-[30%] sm:w-full sm:flex-col sm:p-2 sm:pl-0 sm:pr-0 md:h-[calc(100vh-60px)] md:flex-row lg:h-[calc(100vh-80px)] lg:w-[20%] lg:flex-row lg:justify-between lg:pl-4 lg:pr-4 xl:w-[16%] xl:pl-6 xl:pr-6`}
    >
      <div className="flex h-full w-full flex-col justify-between text-black">
        <div className="">
          <ul className="items-center space-y-2 xs:flex xs:justify-evenly sm:flex sm:justify-evenly md:flex-none">
            <SidebarItem name="Profile" path="/me" />
            {/* <SidebarItem name="Notification" path="/notification" /> */}
            <SidebarItem name="Privacy" path="/privacy" />
            <SidebarItem name="Subscription" path="/subscription" />
          </ul>
        </div>
        <div className="relative flex justify-center xs:hidden sm:mb-[2em] sm:hidden">
          <div className="absolute bottom-20">
            <SocialMediaIcon />
          </div>
        </div>
      </div>
    </div>
  );
};
