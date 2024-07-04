import React from 'react';
import { CiSearch } from 'react-icons/ci';
import { HiMiniXMark } from 'react-icons/hi2';
import TopArtist from "@/components/Home/TopArtist"
export default function Hero() {
  return (
    <>
      <section className="max-w-[100%] max-h-[635px] h-full text-white box-border mt-14 md:mt-20">
        <div className="flex flex-col">
          <div
            id="input search"
            className="bg-[#F5F5F5] flex items-center mt-1 sm:mt-8
          md:max-w-[200px]
          lg:max-w-[700px] max-h-[60px] md:w-1/2 border rounded-lg p-2 
          xl:max-w-[970px]
          lg:w-[60%]
          xl:w-[70%]
          xl:gap-5
          z-50
          focus
          "
          >
            <CiSearch className="w-[24px] h-[25px] text-[#4D4D4D] ml-1 md:ml-0" />

            <input
              type="text"
              name="search"
              className="w-full bg-transparent outline-none"
              placeholder="Search for your favourite music(eg: A relaxing Song)"
            />
            <button>
            <HiMiniXMark className="w-[24px] h-[25px] text-[#4D4D4D]" />
            </button>
          </div>

          <div
            className="flex bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
            max-w-[100%] max-h-[499px] min-h-[499px] 
            relative top-2 rounded-lg 
            sm:mr-3 
        "
          >
            <div
              id="card"
              className="w-full flex flex-col items-center
              sm:mt-0
              sm:gap-0
              sm:bg-red-900
              sm:w-full min-h-[399px] sm:h-full
              sm:flex sm:flex-col 
              sm:max-w-[60%]
        "
            >
              <h2
                className="text-3xl text-center text-balance mt-32
            "
              >
                Calling All Creators and Music Lovers
              </h2> 

              <p className='text-center text-sm text-balance mt-8'>
              Explore New Artists, Create Playlists, and Join a Vibrant Community.
              </p>
              
              <button className="max-h-[50px]
              flex items-center rounded p-4 bg-white mt-16
              
              ">
                <svg
                  width="24"
                  height="25"
                  viewBox="0 0 24 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13.9258 13.2775L11.7775 11.1292C11.4847 10.8364 11.3383 10.69 11.1803 10.6117C10.8798 10.4628 10.527 10.4628 10.2264 10.6117C10.0685 10.69 9.92207 10.8364 9.62923 11.1292C9.33638 11.4221 9.18996 11.5685 9.11169 11.7264C8.96277 12.027 8.96277 12.3798 9.11169 12.6803C9.18996 12.8383 9.33638 12.9847 9.62923 13.2775L11.7775 15.4258M13.9258 13.2775L20.3708 19.7225C20.6636 20.0153 20.81 20.1617 20.8883 20.3197C21.0372 20.6202 21.0372 20.973 20.8883 21.2736C20.81 21.4315 20.6636 21.5779 20.3708 21.8708C20.0779 22.1636 19.9315 22.31 19.7736 22.3883C19.473 22.5372 19.1202 22.5372 18.8197 22.3883C18.6617 22.31 18.5153 22.1636 18.2225 21.8708L11.7775 15.4258M13.9258 13.2775L11.7775 15.4258"
                    stroke="url(#paint0_linear_632_862)"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M17 2.5L17.2948 3.2966C17.6813 4.34117 17.8746 4.86345 18.2556 5.24445C18.6366 5.62545 19.1588 5.81871 20.2034 6.20523L21 6.5L20.2034 6.79477C19.1588 7.18129 18.6366 7.37456 18.2556 7.75555C17.8746 8.13655 17.6813 8.65883 17.2948 9.7034L17 10.5L16.7052 9.7034C16.3187 8.65884 16.1254 8.13655 15.7444 7.75555C15.3634 7.37455 14.8412 7.18129 13.7966 6.79477L13 6.5L13.7966 6.20523C14.8412 5.81871 15.3634 5.62545 15.7444 5.24445C16.1254 4.86345 16.3187 4.34117 16.7052 3.2966L17 2.5Z"
                    stroke="url(#paint1_linear_632_862)"
                    stroke-width="1.5"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M6 4.5L6.22108 5.09745C6.51097 5.88087 6.65592 6.27259 6.94167 6.55834C7.22741 6.84408 7.61913 6.98903 8.40255 7.27892L9 7.5L8.40255 7.72108C7.61913 8.01097 7.22741 8.15592 6.94166 8.44167C6.65592 8.72741 6.51097 9.11913 6.22108 9.90255L6 10.5L5.77892 9.90255C5.48903 9.11913 5.34408 8.72741 5.05833 8.44167C4.77259 8.15592 4.38087 8.01097 3.59745 7.72108L3 7.5L3.59745 7.27892C4.38087 6.98903 4.77259 6.84408 5.05833 6.55833C5.34408 6.27259 5.48903 5.88087 5.77892 5.09745L6 4.5Z"
                    stroke="url(#paint2_linear_632_862)"
                    stroke-width="1.5"
                    stroke-linejoin="round"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_632_862"
                      x1="15"
                      y1="10.5"
                      x2="15"
                      y2="22.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stop-color="#0066FF" />
                      <stop offset="1" stop-color="#0400BB" />
                    </linearGradient>
                    <linearGradient
                      id="paint1_linear_632_862"
                      x1="17"
                      y1="2.5"
                      x2="17"
                      y2="10.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stop-color="#0066FF" />
                      <stop offset="1" stop-color="#0400BB" />
                    </linearGradient>
                    <linearGradient
                      id="paint2_linear_632_862"
                      x1="6"
                      y1="4.5"
                      x2="6"
                      y2="10.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stop-color="#0066FF" />
                      <stop offset="1" stop-color="#0400BB" />
                    </linearGradient>
                  </defs>
                </svg>

                <p className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] to-[#0400BB] ms:text-sm md:text-lg">
                  Create Your Own Songs Easily
                </p>
              </button>
              {/* <h2
                className="md:max-w-[637px]
             xl:max-w-[60%] max-h-[136px]
             max-w-[200px]
            font-semibold 
            xl:text-6xl
            lg:text-5xl
            md:text-4xl
            sm:text-3xl
            text-2xl
            leading-normal text-start
            lg:mt-14
            lg:ml-14
            "
              >
                Calling All Creators and Music Lovers
              </h2> */}
              {/* <p
                className="md:max-w-[516px] relative top-10
            max-w-[200px]
            xl:max-w-[40%]
            max-h-[69px] text-start text-2xl
            lg:ml-14
            lg:mt-2
            text-neutral-300
            "
              >
                Explore New Artists, Create Playlists, and Join a Vibrant
                Community.
              </p>
              <button className=" max-w-[352px] max-h-[50px] rounded p-4 bg-white flex items-center lg:ml-14 relative top-24">
                <svg
                  width="24"
                  height="25"
                  viewBox="0 0 24 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13.9258 13.2775L11.7775 11.1292C11.4847 10.8364 11.3383 10.69 11.1803 10.6117C10.8798 10.4628 10.527 10.4628 10.2264 10.6117C10.0685 10.69 9.92207 10.8364 9.62923 11.1292C9.33638 11.4221 9.18996 11.5685 9.11169 11.7264C8.96277 12.027 8.96277 12.3798 9.11169 12.6803C9.18996 12.8383 9.33638 12.9847 9.62923 13.2775L11.7775 15.4258M13.9258 13.2775L20.3708 19.7225C20.6636 20.0153 20.81 20.1617 20.8883 20.3197C21.0372 20.6202 21.0372 20.973 20.8883 21.2736C20.81 21.4315 20.6636 21.5779 20.3708 21.8708C20.0779 22.1636 19.9315 22.31 19.7736 22.3883C19.473 22.5372 19.1202 22.5372 18.8197 22.3883C18.6617 22.31 18.5153 22.1636 18.2225 21.8708L11.7775 15.4258M13.9258 13.2775L11.7775 15.4258"
                    stroke="url(#paint0_linear_632_862)"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M17 2.5L17.2948 3.2966C17.6813 4.34117 17.8746 4.86345 18.2556 5.24445C18.6366 5.62545 19.1588 5.81871 20.2034 6.20523L21 6.5L20.2034 6.79477C19.1588 7.18129 18.6366 7.37456 18.2556 7.75555C17.8746 8.13655 17.6813 8.65883 17.2948 9.7034L17 10.5L16.7052 9.7034C16.3187 8.65884 16.1254 8.13655 15.7444 7.75555C15.3634 7.37455 14.8412 7.18129 13.7966 6.79477L13 6.5L13.7966 6.20523C14.8412 5.81871 15.3634 5.62545 15.7444 5.24445C16.1254 4.86345 16.3187 4.34117 16.7052 3.2966L17 2.5Z"
                    stroke="url(#paint1_linear_632_862)"
                    stroke-width="1.5"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M6 4.5L6.22108 5.09745C6.51097 5.88087 6.65592 6.27259 6.94167 6.55834C7.22741 6.84408 7.61913 6.98903 8.40255 7.27892L9 7.5L8.40255 7.72108C7.61913 8.01097 7.22741 8.15592 6.94166 8.44167C6.65592 8.72741 6.51097 9.11913 6.22108 9.90255L6 10.5L5.77892 9.90255C5.48903 9.11913 5.34408 8.72741 5.05833 8.44167C4.77259 8.15592 4.38087 8.01097 3.59745 7.72108L3 7.5L3.59745 7.27892C4.38087 6.98903 4.77259 6.84408 5.05833 6.55833C5.34408 6.27259 5.48903 5.88087 5.77892 5.09745L6 4.5Z"
                    stroke="url(#paint2_linear_632_862)"
                    stroke-width="1.5"
                    stroke-linejoin="round"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_632_862"
                      x1="15"
                      y1="10.5"
                      x2="15"
                      y2="22.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stop-color="#0066FF" />
                      <stop offset="1" stop-color="#0400BB" />
                    </linearGradient>
                    <linearGradient
                      id="paint1_linear_632_862"
                      x1="17"
                      y1="2.5"
                      x2="17"
                      y2="10.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stop-color="#0066FF" />
                      <stop offset="1" stop-color="#0400BB" />
                    </linearGradient>
                    <linearGradient
                      id="paint2_linear_632_862"
                      x1="6"
                      y1="4.5"
                      x2="6"
                      y2="10.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stop-color="#0066FF" />
                      <stop offset="1" stop-color="#0400BB" />
                    </linearGradient>
                  </defs>
                </svg>

                <p className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] to-[#0400BB] ms:text-sm md:text-lg">
                  Create Your Own Songs Easily
                </p>
              </button> */}

            </div>

            <div className='max-w-[40%] hidden md:block min-h-[630px] md:relative top-[-131px]'>
            <img 
              className='w-full h-full object-cover
              '
              src="/hero-section-image.png" alt="" />
            </div>
          </div>
        </div>

        <div className="max-w-[200px] relative left-10">
        <TopArtist/>
        </div>
      </section>


    </>
  );
}
