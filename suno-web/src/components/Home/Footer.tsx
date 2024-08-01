import Link from 'next/link';
import React from 'react';

export default function Footer() {
  return (
    <section className="w-full flex bg-white justify-center pt-20 pb-32">
      <footer className="w-full flex lg:flex-row flex-col xs:ml-3 xs:mr-3 mt-2 h-full sm:w-[480px] md:w-[768px] lg:w-[80%] xl:w-[80%] 2xl:w-[1440px]">
        <div className="w-full flex lg:flex-row flex-col">
          <section className="flex flex-col w-full lg:w-[50%] justify-center items-center gap-6 lg:gap-3 text-center lg:text-start sm:pb-10 xs:pb-10">
            <h1 className="text-2xl w-full font-medium">
              Subscribe to Our Newsletter
            </h1>

            <div
              className="w-full h-[64px] flex items-center justify-between bg-white rounded-[10px] px-3
                border-[#C4C4C4] border"
            >
              <label htmlFor="" className="w-full">
                <input
                  type="email"
                  name="newsletter"
                  placeholder="Your email Address"
                  className="w-full bg-transparent outline-none"
                />
              </label>

              {/*add your onClicl function below*/}
              <button
                className="
                    bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded
                    max-w-[101px] w-full h-[35px] text-[#F0F0F0] font-medium
                    "
              >
                Subscribe
              </button>
            </div>
            <p className="w-[80%] lg:w-full text-lg">
              {
                'You’ll get exclusive music updates, new releases, early event access, curated playlists, and insider news. Join now!'
              }
            </p>
          </section>

          <section
            className="w-full lg:w-[50%] flex lg:justify-end
             text-start text-lg lg:gap-[12%] xl:gap-[16%] justify-around
            "
          >
            <div className="lg:max-w-[90px] lg:h-[128px] flex flex-col justify-between space-y-2">
              <Link href={'/'} className="hover:underline">
                Home
              </Link>

              <Link href={'/create'} className="hover:underline">
                Create
              </Link>

              <Link href={'/library'} className="hover:underline">
                Library
              </Link>

              <Link href={'/explore'} className="hover:underline">
                Explore
              </Link>
            </div>

            <div className="lg:max-w-[90px] lg:h-[128px] flex flex-col justify-between space-y-2">
              <Link href={'/about'} className="hover:underline">
                About
              </Link>

              <Link href={'/subscription'} className="hover:underline">
                Pricing
              </Link>

              <Link href={'/careers'} className="hover:underline">
                Careers
              </Link>

              <Link href={'/blogs'} className="hover:underline">
                Blogs
              </Link>
            </div>

            <div className="lg:max-w-[191px] lg:h-[128px] flex flex-col justify-between space-y-2">
              <Link href={'/whats-new'} className="hover:underline">
                What’s New
              </Link>

              <Link href={'/help'} className="hover:underline">
                Help
              </Link>

              <Link href={'/support'} className="hover:underline">
                Support
              </Link>

              <Link href={'/terms-conditions'} className="hover:underline">
                Terms & Conditions
              </Link>
            </div>
          </section>
        </div>
      </footer>
    </section>
  );
}
