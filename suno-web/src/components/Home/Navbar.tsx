import { Menu } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  return (
    <header className="max-w-[1440px] max-h-[90px] min-h-[90px] min-w-full fixed -top-1 z-50 box-border bg-white">
      <nav className="flex w-full min-h-[90px] bg-rd-200 lg:gap-6">
        <div id="logo-div" className="flex items-center md:justify-center
        w-full bg-geen-500
      2xl:max-w-[730px]
      xl:max-w-[460px]
      lg:max-w-[300px]
      sm:max-w-full
      md:max-w-[180px]
      max-w-1/2
      "

        >
          <Link href={"/"}>
          <div className="max-h-[90px] flex items-center md:ml-4 ml-4 lg:ml-0  mr-16 gap-5">
            <img src="logo.png" className='h-[50px] w-[58px]' alt="" />

            <p className='font-medium text-4xl'>Logo</p>
          </div>
          </Link>

        </div>
        <button className='md:hidden flex items-center justify-center max-w-16 w-full'>
          <Menu/>
        </button>

        <div id="" className="md:flex items-center hidden justify-between w-full ">
          <Link href="/" className='h-full max-w-[100px] w-auto md:w-full'>
          <span className="flex items-center justify-center w-full h-full gap-1 
          ">
            <img src="navbar-icon-1.png" className='w-6 h-6' alt="Home" />
            <p className='font-medium'>Home</p>
          </span>
          </Link>

          <Link href="/create" className='h-full max-w-[100px] w-auto md:w-full 2xl:relative 2xl:right-[2%]'>
          <span className="flex items-center justify-center w-full h-full gap-1 
          "
          >
            <img src="navbar-icon-2.png" className='w-6 h-6' alt="Create" />
            <p  className='font-medium'>Create</p>
          </span>
          </Link>

          <Link href="/library" className='h-full max-w-[100px] w-auto md:w-full 2xl:relative 2xl:right-[4%]'>
          <span className="flex items-center justify-center w-full h-full gap-1 
          ">
            <img src="navbar-icon-3.png" className='w-6 h-6' alt="Library" />
            <p  className='font-medium'>Library</p>
          </span>
          </Link>

          <Link href="/library" className='h-full max-w-[100px] w-auto md:w-full 2xl:relative 2xl:right-[6%]'>
          <span className="flex items-center justify-center w-full h-full gap-1 
          "
          >
            <img src="navbar-icon-4.png" className='w-6 h-6' alt="explore" />
            <p  className='font-medium'>Explore</p>
          </span>
          </Link>

          <Link href="/signin" className='h-full max-w-[100px] w-auto md:w-full 2xl:relative 2xl:right-[8%]'>
          <span className="flex items-center justify-center w-full h-full gap-1 
          "
          >
            <p  className='font-medium'>Login</p>
          </span>
          </Link>

          <Link href="/signup" className='h-full max-w-[100px] w-full 2xl:relative 2xl:right-[10%]'>
          <span className="flex items-center justify-center w-full h-full gap-1 
          "
          >
            <p className='font-medium max-w-[101px] max-h-[35px] h-full text-[#F0F0F0] text-lg pt-1 w-full rounded text-center 
            bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
            '
            >Sign Up</p>
          </span>
          </Link>

          <span  className='h-full max-w-[100px] w-auto md:w-full flex items-center justify-center 2xl:relative 2xl:right-[12%] '>
          <span className="flex items-center justify-center max-w-16 max-h-10 h-full w-full text-center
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
