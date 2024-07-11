import { Menu } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import NavItemHover from './NavItemHover';
export default function Navbar() {
  return (
    <header className="fixed min-w-screen w-screen bg-white z-50">
      <nav className="flex w-full min-h-[90px]">
        <div className="2xl:max-w-[50%] lg:max-w-[45%] md:max-w-[20%] w-[90%] flex items-center">
          <div
            className="max-h-[90px] max-w-[200px] flex justify-center items-center
            2xl:ml-[340px]
            xl:ml-[130px] 
            lg:ml-[34px]

            "
          >
            <Link href={'#'} className="flex items-center">
              <img src="logo.png" className="h-[50px] w-[58px]" alt="" />

              <p className="font-medium text-4xl">Logo</p>
            </Link>
          </div>
        </div>

        <div className="w-full hidden md:flex justify-between">
          <Link href={'/'} className="max-w-[100px] sm:w-[100px]">
            <span
              id="custom-nav-hover"
              className="flex items-center justify-center min-w-full h-full gap-1 
            "
            >
              <img src="navbar-icon-1.png" className="w-6 h-6" alt="Home" />
              <p className="font-medium">Home</p>
              <NavItemHover url="/" />
            </span>
          </Link>

          <Link href={'/create'} className="max-w-[108px] w-[108px]">
            <span
              id="custom-nav-hover"
              className="flex items-center justify-center w-full h-full gap-1 
            "
            >
              <img src="navbar-icon-2.png" className="w-6 h-6" alt="Create" />
              <p className="font-medium">Create</p>
              <NavItemHover url="/create" margin="ml-[13px]" />
            </span>
          </Link>

          <Link
            href={'/library'}
            className="max-w-[108px]  w-[108px] flex justify-center"
          >
            <span
              id="custom-nav-hover"
              className="flex items-center justify-center gap-1
            "
            >
              <img src="navbar-icon-3.png" className="w-6 h-6" alt="Library" />
              <p className="font-medium">Library</p>
              <NavItemHover url="/library" margin="ml-[10px]" />
            </span>
          </Link>

          <Link
            href={'/explore'}
            className="max-w-[111px] lg:w-[111px] flex justify-center"
          >
            <span
              id="custom-nav-hover"
              className="flex items-center justify-center gap-1 
            "
            >
              <img src="navbar-icon-4.png" className="w-6 h-6" alt="explore" />
              <p className="font-medium">Explore</p>
              <NavItemHover url="/explore" margin="ml-1" />
            </span>
          </Link>

          <Link
            href={'/signin'}
            className="max-w-[100px] w-[100px] flex justify-center"
          >
            <span
              id="custom-nav-hover"
              className="flex items-center justify-center gap-1 
            "
            >
              <p className="font-medium text-lg">Login</p>
              <NavItemHover url="/signin" margin="mr-[12px]" />
            </span>
          </Link>

          <Link
            href={'/signup'}
            className="max-w-[100px] w-[100px] flex justify-center"
          >
            <span
              className="flex items-center justify-center gap-1 
            "
            >
              <p
                className="font-medium max-w-[101px] w-[100px] max-h-[35px] h-full text-[#F0F0F0] text-lg pt-1 rounded text-center 
              bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
              "
              >
                Sign Up
              </p>
            </span>
          </Link>

          <span className="flex items-center justify-center max-w-[64px] w-[64px] mr-4">
            <span
              className="flex items-center justify-center max-h-10 h-full text-center
              bg-white  rounded border-2"
            >
              <img
                src="uk.png"
                className="w-[18px] h-[18px] rounded-full ml-1"
                alt="UK"
              />
              <select
                name=""
                id=""
                className="text-xs bg-transparent text-[#232323] font-medium "
              >
                <option value="EN">EN</option>
              </select>
            </span>
          </span>
        </div>

        <button className="md:hidden flex items-center justify-center max-w-16 w-full">
          <Menu />
        </button>
      </nav>
    </header>
  );
}
