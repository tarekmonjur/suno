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
  user?: any;
}

export default function MobileNavBar({
  isLoggedIn = false,
  user,
}: IMobileNavOption) {
  const [navToggle, setNavToggle] = useState<boolean>(false);
  const handleClick = () => {
    setNavToggle(!navToggle);
  };

  return (
    <>
      <section className="flex w-full items-center justify-end space-x-6 pr-7 lg:hidden">
        <NavLangs />
        {isLoggedIn && <NavProfile user={user} />}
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
        className={`absolute h-[100vh] w-full lg:hidden ${!navToggle ? 'hidden' : 'flex:block'} left-0 top-[90px] flex flex-col gap-20 bg-[#F0F0F0] bg-opacity-[.97]`}
      >
        <div className="flex justify-end pr-16 pt-8">
          <span onClick={handleClick}>
            <CrossIcon size={50} />
          </span>
        </div>
        <div className="relative flex h-full w-full flex-col items-center">
          <div className="flex min-w-[20%] flex-col items-center gap-8">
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
            {isLoggedIn && (
              <MobileNavItems
                icon={EIconName.LIBRARY}
                name="Library"
                path="playlists"
                onClick={handleClick}
              />
            )}
            {!isLoggedIn && (
              <MobileNavItems
                icon={EIconName.SONG}
                name="Songs"
                path="/song"
                onClick={handleClick}
              />
            )}
            {!isLoggedIn && (
              <MobileNavItems
                icon={EIconName.LIBRARY}
                name="Playlist"
                path="/playlist"
                onClick={handleClick}
              />
            )}
            <MobileNavItems
              icon={EIconName.EXPLORE}
              name="Explore"
              path="/explore"
              onClick={handleClick}
            />
          </div>

          <div className="absolute bottom-[calc(100vh-85vh)] flex min-w-[20%] items-center gap-10">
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
