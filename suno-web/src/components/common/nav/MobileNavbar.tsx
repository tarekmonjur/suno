'use client';

import { useState } from 'react';
import Image from 'next/image';

import NavItems, { MobileNavItems, NavItemSignUp } from './NavItems';
import NavLangs from './NavLangs';
import { BarIcon, CrossIcon } from '@/components/common/Icons';
import NavProfile from './NavProfile';
import { EIconName } from './NavIcons';
import facebookPic from '@/public/img/facebook.png';
import twitterPic from '@/public/img/twitter.png';
import instagramPic from '@/public/img/instagram.png';

interface IMobileNavOption {
  isLoggedIn?: boolean;
}

export default function MobileNavBar({ isLoggedIn = false }: IMobileNavOption) {
  const [navToggle, setNavToggle] = useState<boolean>(false);
  const handleClick = () => {
    setNavToggle(!navToggle);
  };

  return (
    <>
      <section className="w-full justify-end items-center space-x-6 flex lg:hidden pr-7">
        <NavLangs />
        {isLoggedIn && <NavProfile />}
        {!isLoggedIn && (
          <>
            <div className="xs:hidden sm:hidden">
              <NavItems
                name="Login"
                path="/signin"
                className="xs:text-xl sm:text-2xl md:text-xl"
              />
            </div>
            <div className="md:hidden">
              <NavItemSignUp name="Login" path="/signin" />
            </div>
            <div className="xs:hidden sm:hidden">
              <NavItemSignUp />
            </div>
          </>
        )}
        <button className="w-[25px]" onClick={handleClick}>
          <BarIcon />
        </button>
      </section>

      <section
        className={`absolute w-full h-[100vh] lg:hidden ${!navToggle ? 'hidden' : 'flex:block'}
        top-[90px] left-0 flex flex-col gap-20 bg-[#F0F0F0] bg-opacity-[.97]`}
      >
        <div className="pt-10 pr-16 flex justify-end">
          <span onClick={handleClick}>
            <CrossIcon size={50} />
          </span>
        </div>
        <div className="flex flex-col w-full h-full items-center relative">
          <div className="flex flex-col items-center min-w-[20%] gap-10">
            <MobileNavItems
              icon={EIconName.HOME}
              name="Home"
              path="/"
              onClick={handleClick}
            />
            <MobileNavItems
              icon={EIconName.CREATE}
              name="Create"
              path="/create"
              onClick={handleClick}
            />
            <MobileNavItems
              icon={EIconName.LIBRARY}
              name="Library"
              path="/playlist"
              onClick={handleClick}
            />
            <MobileNavItems
              icon={EIconName.EXPLORE}
              name="Explore"
              path="/explore"
              onClick={handleClick}
            />
          </div>

          <div className="flex items-center min-w-[20%] gap-10 absolute bottom-[calc(100vh-85vh)]">
            <Image
              src={facebookPic}
              quality={100}
              alt="Facebook icon"
              placeholder="blur"
            />
            <Image
              src={twitterPic}
              quality={100}
              alt="Twitter icon"
              placeholder="blur"
            />
            <Image
              src={instagramPic}
              quality={100}
              alt="Instagram icon"
              placeholder="blur"
            />
          </div>
        </div>
      </section>
    </>
  );
}
