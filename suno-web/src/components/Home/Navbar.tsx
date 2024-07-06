// 'use client'
import { Menu } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import NavItemHover from './NavItemHover';
export default function Navbar() {
  
  return (
    <header className="max-w-[1440px] max-h-[90px] min-h-[90px] min-w-full fixed -top-1 z-50 box-border bg-white">
      <nav className="flex w-full min-h-[90px] lg:gap-6 2xl:gap-[50px]">
        <div id="logo-div" className="flex items-center lg:justify-center xl:justify-start 
        w-full
      2xl:max-w-[630px]
      xl:max-w-[460px]
      lg:max-w-[300px]
      sm:max-w-full
      md:max-w-[180px]
      max-w-1/2
      min-w-[200px]
      "

        >
          <Link href={"#"} className='xl:ml-[16%] 2xl:ml-[23%]'>
          <div className="max-h-[90px] flex items-center gap-5">
            <img src="logo.png" className='h-[50px] w-[58px]' alt="" />

            <p className='font-medium text-4xl'>Logo</p>
          </div>
          </Link>

        </div>
        <button className='md:hidden flex items-center justify-center max-w-16 w-full'>
          <Menu/>
        </button>

        <div  className="md:flex items-center hidden 2xl:justify-start lg:gap-8 md:gap-3 xl:gap-5 2xl:gap-12 xl:max-w-[60%] w-full">
            <Link href={"/"} className='h-full max-w-[100px] w-full md:w-full'>
            <span id='custom-nav-hover' className="flex items-center justify-center min-w-full h-full gap-1 
            ">
              <img src="navbar-icon-1.png" className='w-6 h-6' alt="Home" />
              <p className='font-medium'>Home
              </p>
              <NavItemHover url='/'/>

              </span>
            </Link>

            <Link  href={"/create"} className='h-full w-full max-w-[108px]'>
            <span id='custom-nav-hover' className="min-w-[108px] md:min-w-[90px] flex items-center justify-center w-full h-full gap-1 
            "
            >
              <img src="navbar-icon-2.png" className='w-6 h-6' alt="Create" />
              <p  className='font-medium'>Create</p>
              <NavItemHover url='/create' margin='ml-[10px]'/>
            </span>
            </Link>

            <Link href={"/library"} className='h-full max-w-[108px] '>
            <span id='custom-nav-hover' className="flex items-center min-w-[108px] md:min-w-[90px] justify-center w-full h-full gap-1 
            ">
              <img src="navbar-icon-3.png" className='w-6 h-6' alt="Library" />
              <p  className='font-medium'>Library
              </p>
              <NavItemHover url='/library' margin='ml-[6px]'/>
            </span>
            </Link>

            <Link href={"/explore"} className='h-full max-w-[111px]'>
            <span id='custom-nav-hover' className="flex min-w-[111px] md:min-w-[90px] items-center justify-center w-full h-full gap-1 
            "
            >
              <img src="navbar-icon-4.png" className='w-6 h-6' alt="explore" />
              <p  className='font-medium'>Explore
              </p>
              <NavItemHover url='/explore'  margin='ml-1'/>
            </span>
            </Link>

            <Link href={"/signin"} className='h-full max-w-[100px] '>
            <span id='custom-nav-hover' className="flex items-center md:min-w-[60px] lg:min-w-[80px]  xl:min-w-[100px] justify-center w-full h-full gap-1 
            "
            >
              <p  className='font-medium text-lg'>Login</p>
              <NavItemHover url='/signin' margin='mr-[9px]'/>
            </span>
            </Link>

            <Link href={"/signup"} className='h-full max-w-[100px] '>
            <span className="flex items-center justify-center min-w-[100px] md:min-w-[90px] w-full h-full gap-1 
            "
            >
              <p className='font-medium max-w-[101px] max-h-[35px] h-full text-[#F0F0F0] text-lg pt-1 w-full rounded text-center 
              bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
              '
              >Sign Up</p>
            </span>
            </Link>

            <span  className='h-full flex items-center justify-center max-w-[64px]'>
              <span className="flex items-center justify-center min-w-[64px] max-h-10 h-full w-full text-center
              bg-white  rounded border-2">
                <img src="uk.png" className='w-[18px] h-[18px] rounded-full ml-1'  alt="UK" />
                <select name="" id=""
                className='text-xs bg-transparent text-[#232323] font-medium '
                >
                  <option value="EN">EN</option>
                </select>
              </span>
            </span>

        </div>
      </nav>
    </header>

    
  );
}
/* Header */
