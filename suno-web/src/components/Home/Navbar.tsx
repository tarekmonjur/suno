import React from 'react';
import { MobileNav } from './NavItems';
import NavIcon from './NavItems';

export default function Navbar(): React.ReactElement {
  return (
    <header className="fixed top-0 flex justify-center z-50 w-screen bg-white">
      <nav className="max-w-[1440px] lg:h-[90px] h-[60px] bg-white w-full flex">
        <div
          className="xl:max-w-[620px] w-full flex xl:justify-center sm:justify-start
        pl-7 lg:pl-2 "
        >
          <div className="flex items-center sm:w-[60%] gap-1">
            <img
              src="logo.png"
              alt="Suno Music's Logo"
              className="max-w-[58px] max-h-[50px] h-full w-full"
            />
            <h2 className="md:text-4xl">Logo</h2>
          </div>
        </div>

        <section className="w-full justify-between items-center space-x-8 hidden lg:flex">
          <NavIcon iconName="Home" path="/" />
          <NavIcon iconName="Create" path="create" />
          <NavIcon iconName="Library" path="library" />
          <NavIcon iconName="Explore" path="explore" />
          <NavIcon iconName="Login" path="signin" />
          <span className="flex justify-between gap-4 xl:pr-8">
            <button
              className="text-white bg-gradient-to-r from-[#24AFD4] via-[#3E41F1] to-[#E2335E] max-w-[101px] h-[35px] min-w-[101px] rounded-[5px] text-center
            font-medium text-lg"
            >
              Sign Up
            </button>
            <span
              className="text-black rounded flex items-center justify-center item w-[65px]

            border inner"
            >
              <img src="uk.png" className="w-4 h-4 rounded-full" alt="" />
              <select
                name="Lang"
                id=""
                className="bg-transparent pb-[1px] outline-none text-[12px] w-[40px]"
              >
                <option value="EN">EN</option>
                <option value="ESP">ESP</option>
              </select>
            </span>
          </span>
        </section>

        {/* below section only for MD screen and mobile screens */}
        <MobileNav isLoggedIn={true} />
      </nav>
    </header>
  );
}
