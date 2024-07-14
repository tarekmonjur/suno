import React from 'react';
import { CiSearch } from 'react-icons/ci';
import { HiMiniXMark } from 'react-icons/hi2';
import TopArtist from '@/components/Home/TopArtist';
import SearchInputHero from './Home/SearchInputHero';

export default function Hero() {
  return (
    <section className='max-w-[1180px] w-full xl:w-[1180px] max-h-[635px] h-full
    
    mt-14
    lg:mt-[124px]'>
      <div className="w-full h-full text-white bg--300">
        {/* input div below*/}
        
        {/* if you want to show result based on universal search on Suno then open SearchInputHero component and add the events*/}
        <SearchInputHero/>
        
        
        {/*meta div below */}

        <div id='meta-div'
            className='max-w-[1180px] max-h-[499px] h-[499px] bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
            rounded-lg
            md:mt-7
          
            
            '
        >
            <div className='w-full h-full p-1 flex flex-col items-items-start md:gap-7 gap-10
            '
            >
              <h1 className='font-semibold text-5xl sm:text-6xl max-w-[637px] text-center md:text-start sm:mt-16 md:ml-14 mt-10'
              >Calling All Creators and Music Lovers
              </h1>
              <p className='font-medium text-lg sm:text-2xl max-w-[516px] text-center md:text-start sm:ml-14 md:ml-14'
              >Explore New Artists, Create Playlists, and Join a Vibrant Community.
              </p>
              <div className='max-w-[352px] max-h-[55px] flex h-[55px] items-center justify-center bg-[#FFFFFF] gap-2 rounded
              drop-shadow-2xl shadow-xl
              sm:ml-14 ml-0
              '
              >
                <img src="magic-icon.png" alt="" />
                <p className='font-medium text-transparent bg-clip-text bg-gradient-to-tr from-[#0400BB] to-[#0066FF]
                max-w-[270px] sm:w-[270px]
                '>Create Your Own Songs Easily</p>
              </div>
            </div>
          
          <div className='z-0 hidden xl:block max-w-[605px] max-h-[622px]  w-[605px] h-[622px] absolute -mt-[622px] ml-[610px]'>
            <img src="hero-section-image.png" className='z-0 max-w-[605px] max-h-[622px] w-[605px] h-[622px] object-contain' />
          </div>
          <div className="absolute w-full flex justify-center max-w-[1180px] mt-[-90px]">
            <TopArtist
              arr={['', '', '', '', '', '', '', '', '', '', '', '', '', '']}
            />
          </div>
        </div>
      </div>
  
  </section>

  );
}

{/*old hero section is below */}
function PrevHeroSection(){
    return (
      <>
        <section className="max-w-[100%]  max-h-[635px] h-full text-white box-border mt-14 sm:mt-[14%] lg:mt-[12%]">
          {
          /* social media icon for hero section 
          <div
            className="hidden absolute z-50
          h-full w-full max-h-[150px] max-w-[40px] bg-red-200
          right-32 top-[300px] 2xl:flex flex-col
          items-center
          "
          >
            <Facebook className="bg-blue-700 w-10 h-10" />
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_632_978)">
                <path
                  d="M30.625 0H9.375C4.19733 0 0 4.19733 0 9.375V30.625C0 35.8027 4.19733 40 9.375 40H30.625C35.8027 40 40 35.8027 40 30.625V9.375C40 4.19733 35.8027 0 30.625 0Z"
                  fill="white"
                />
                <path
                  d="M30.625 0H9.375C4.19733 0 0 4.19733 0 9.375V30.625C0 35.8027 4.19733 40 9.375 40H30.625C35.8027 40 40 35.8027 40 30.625V9.375C40 4.19733 35.8027 0 30.625 0Z"
                  fill="#1D9BF0"
                />
                <path
                  d="M31.1831 14.283C31.2003 14.5309 31.2003 14.7789 31.2003 15.0292C31.2003 22.6537 25.3959 31.4472 14.7823 31.4472V31.4425C11.6469 31.447 8.57641 30.549 5.9375 28.8558C6.39344 28.9106 6.85156 28.938 7.31094 28.9391C9.90968 28.9411 12.4337 28.0695 14.4773 26.4642C13.2732 26.4415 12.1064 26.043 11.1398 25.3246C10.1733 24.6061 9.4554 23.6036 9.08656 22.4572C9.95106 22.6239 10.8423 22.5899 11.6916 22.3578C8.99969 21.8139 7.06297 19.4487 7.06297 16.7019V16.6287C7.86546 17.0757 8.76356 17.3234 9.68172 17.3509C7.14641 15.6564 6.36484 12.2834 7.89578 9.64624C9.34442 11.4289 11.1519 12.8869 13.2007 13.9255C15.2495 14.9641 17.4939 15.56 19.7881 15.6747C19.5594 14.6901 19.5932 13.6626 19.8861 12.6952C20.179 11.7277 20.7208 10.8541 21.4573 10.1617C23.7814 7.97702 27.4366 8.08906 29.6213 10.4119C30.9134 10.1567 32.1526 9.68302 33.2855 9.01109C32.8547 10.3471 31.9533 11.4812 30.7489 12.2023C31.8928 12.0676 33.0098 11.7614 34.0625 11.2941C33.2881 12.4537 32.3131 13.4658 31.1831 14.283Z"
                  fill="white"
                />
              </g>
              <defs>
                <clipPath id="clip0_632_978">
                  <rect width="40" height="40" fill="white" />
                </clipPath>
              </defs>
            </svg>
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_632_970)">
                <path
                  d="M30.625 0H9.375C4.19733 0 0 4.19733 0 9.375V30.625C0 35.8027 4.19733 40 9.375 40H30.625C35.8027 40 40 35.8027 40 30.625V9.375C40 4.19733 35.8027 0 30.625 0Z"
                  fill="url(#paint0_radial_632_970)"
                />
                <path
                  d="M30.625 0H9.375C4.19733 0 0 4.19733 0 9.375V30.625C0 35.8027 4.19733 40 9.375 40H30.625C35.8027 40 40 35.8027 40 30.625V9.375C40 4.19733 35.8027 0 30.625 0Z"
                  fill="url(#paint1_radial_632_970)"
                />
                <path
                  d="M20.0014 4.375C15.758 4.375 15.2253 4.39359 13.5588 4.46938C11.8953 4.54563 10.7598 4.80891 9.76641 5.19531C8.73859 5.59438 7.86688 6.12828 6.99844 6.99703C6.12922 7.86562 5.59531 8.73734 5.195 9.76469C4.8075 10.7584 4.54391 11.8944 4.46906 13.557C4.39453 15.2238 4.375 15.7566 4.375 20.0002C4.375 24.2438 4.39375 24.7747 4.46938 26.4412C4.54594 28.1047 4.80922 29.2402 5.19531 30.2336C5.59469 31.2614 6.12859 32.1331 6.99734 33.0016C7.86563 33.8708 8.73734 34.4059 9.76438 34.805C10.7586 35.1914 11.8942 35.4547 13.5573 35.5309C15.2241 35.6067 15.7563 35.6253 19.9995 35.6253C24.2434 35.6253 24.7744 35.6067 26.4409 35.5309C28.1044 35.4547 29.2411 35.1914 30.2353 34.805C31.2627 34.4059 32.1331 33.8708 33.0012 33.0016C33.8705 32.1331 34.4042 31.2614 34.8047 30.2341C35.1887 29.2402 35.4525 28.1044 35.5306 26.4416C35.6055 24.775 35.625 24.2438 35.625 20.0002C35.625 15.7566 35.6055 15.2241 35.5306 13.5573C35.4525 11.8939 35.1887 10.7586 34.8047 9.76516C34.4042 8.73734 33.8705 7.86562 33.0012 6.99703C32.1322 6.12797 31.263 5.59406 30.2344 5.19547C29.2383 4.80891 28.1022 4.54547 26.4387 4.46938C24.772 4.39359 24.2414 4.375 19.9966 4.375H20.0014ZM18.5997 7.19078C19.0158 7.19016 19.48 7.19078 20.0014 7.19078C24.1734 7.19078 24.6678 7.20578 26.3153 7.28063C27.8387 7.35031 28.6656 7.60484 29.2164 7.81875C29.9456 8.10188 30.4655 8.44047 31.012 8.9875C31.5589 9.53438 31.8973 10.0552 32.1813 10.7844C32.3952 11.3344 32.65 12.1613 32.7194 13.6847C32.7942 15.3319 32.8105 15.8266 32.8105 19.9966C32.8105 24.1666 32.7942 24.6614 32.7194 26.3084C32.6497 27.8319 32.3952 28.6587 32.1813 29.2089C31.8981 29.9381 31.5589 30.4573 31.012 31.0039C30.4652 31.5508 29.9459 31.8892 29.2164 32.1725C28.6663 32.3873 27.8387 32.6413 26.3153 32.7109C24.6681 32.7858 24.1734 32.802 20.0014 32.802C15.8292 32.802 15.3347 32.7858 13.6877 32.7109C12.1642 32.6406 11.3373 32.3861 10.7861 32.1722C10.057 31.8889 9.53609 31.5505 8.98922 31.0036C8.44234 30.4567 8.10391 29.9372 7.82 29.2077C7.60609 28.6575 7.35125 27.8306 7.28188 26.3072C7.20703 24.66 7.19203 24.1653 7.19203 19.9927C7.19203 15.8202 7.20703 15.328 7.28188 13.6808C7.35156 12.1573 7.60609 11.3305 7.82 10.7797C8.10328 10.0505 8.44234 9.52969 8.98938 8.98281C9.53625 8.43594 10.057 8.09734 10.7862 7.81359C11.337 7.59875 12.1642 7.34484 13.6877 7.27484C15.1291 7.20969 15.6877 7.19016 18.5997 7.18687V7.19078ZM28.342 9.78516C27.3069 9.78516 26.467 10.6242 26.467 11.6595C26.467 12.6947 27.3069 13.5345 28.342 13.5345C29.3772 13.5345 30.217 12.6947 30.217 11.6595C30.217 10.6244 29.3772 9.78453 28.342 9.78453V9.78516ZM20.0014 11.9759C15.5702 11.9759 11.9773 15.5688 11.9773 20.0002C11.9773 24.4316 15.5702 28.0227 20.0014 28.0227C24.4328 28.0227 28.0244 24.4316 28.0244 20.0002C28.0244 15.5689 24.4325 11.9759 20.0011 11.9759H20.0014ZM20.0014 14.7917C22.8778 14.7917 25.2098 17.1234 25.2098 20.0002C25.2098 22.8766 22.8778 25.2086 20.0014 25.2086C17.1248 25.2086 14.7931 22.8766 14.7931 20.0002C14.7931 17.1234 17.1248 14.7917 20.0014 14.7917Z"
                  fill="white"
                />
              </g>
              <defs>
                <radialGradient
                  id="paint0_radial_632_970"
                  cx="0"
                  cy="0"
                  r="1"
                  gradientUnits="userSpaceOnUse"
                  gradientTransform="translate(10.625 43.0808) rotate(-90) scale(39.643 36.8711)"
                >
                  <stop stop-color="#FFDD55" />
                  <stop offset="0.1" stop-color="#FFDD55" />
                  <stop offset="0.5" stop-color="#FF543E" />
                  <stop offset="1" stop-color="#C837AB" />
                </radialGradient>
                <radialGradient
                  id="paint1_radial_632_970"
                  cx="0"
                  cy="0"
                  r="1"
                  gradientUnits="userSpaceOnUse"
                  gradientTransform="translate(-6.70016 2.88141) rotate(78.681) scale(17.7206 73.045)"
                >
                  <stop stop-color="#3771C8" />
                  <stop offset="0.128" stop-color="#3771C8" />
                  <stop offset="1" stop-color="#6600FF" stop-opacity="0" />
                </radialGradient>
                <clipPath id="clip0_632_970">
                  <rect width="40" height="40" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </div> */}
          <div className="flex flex-col">
            <div
              id="input-search"
              className="bg-[#F5F5F5] text-black font-medium flex items-center mt-10 min-h-[60px] max-h-[60px]
            sm:mt-3
            sm:max-w-[718px] sm:mr-3
            md:max-w-[890px] md:mr-3
            
            lg:max-w-[550px] border rounded-lg p-2
            xl:max-w-[930px]
            xl:w-[70%]
            xl:gap-5
            z-30
  
            "
            >
              <CiSearch className="w-[28px] h-[28px] text-[#4D4D4D] ml-1 md:ml-0 2xl:ml-4" />
              <input
                type="text"
                name="search"
                className="w-full bg-transparent outline-none text-red placeholder:text-[#4D4D4D]"
                placeholder="Search for your favourite music(eg: A relaxing Song)"
              />
              <button>
                <HiMiniXMark className="w-[24px] h-[25px] text-[#4D4D4D] 2xl:mr-2" />
              </button>
            </div>
  
            <div
              className="flex bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]
              max-w-[100%] max-h-[499px] min-h-[499px] 
              relative top-2 rounded-lg mt-2 lg:mt-6
              sm:mr-3
          "
            >
              <div
                id="card"
                className="w-full flex flex-col items-center
                xl:items-start
                sm:max-w-full
                sm:mt-0
                sm:gap-0
                sm:w-full min-h-[399px] sm:h-full
                lg:max-w-[60%]
              
                
          "
              >
                <h2
                  className="text-3xl text-center text-balance mt-32 lg:text-start lg:ml-[10%] 
                  xl:text-start xl:ml-10 xl:text-6xl xl:mt-16
                  2xl:ml-16
              "
                >
                  Calling All Creators and Music Lovers
                </h2>
  
                <p className="text text-center text-sm text-pretty mt-8 lg:text-start xl:text-start xl:ml-11
                2xl:ml-[9%]
                2xl:text-2xl 2xl:font-light 2xl:leading-8
                ">
                  Explore New Artists, Create Playlists, and Join a Vibrant
                  Community.
                </p>
  
                <button
                  className=" 2xl:ml-[9%]
                max-h-[50px]
                flex items-center justify-center rounded p-4 bg-white mt-16 lg:mr-36
                lg:ml-14
                xl:ml-10 xl:mt-6
                sm:w-full
                max-w-[352px]
                "
                >
                  <svg className=''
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
  
                  <p
                    className="
                  text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] to-[#0400BB] ms:text-sm md:text-lg"
                  >
                    Create Your Own Songs Easily
                  </p>
                </button>
              </div>
  
              <div className="hidden lg:block max-w-[40%] min-h-[620px] lg:relative top-[-121px]">
                <img
                  className="w-full h-full object-cover 2xl:h-[620px]
                "
                  src="/hero-section-image.png"
                  alt=""
                />
              </div>
            </div>
          </div>
  
          <div className="max-full  relative top-[-90px]  w-full flex justify-center">
            <TopArtist
              arr={['', '', '', '', '', '', '', '', '', '', '', '', '', '']}
            />
          </div>
        </section>
      </>
    );
}
