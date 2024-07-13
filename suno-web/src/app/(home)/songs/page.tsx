'use client';
import Footer from '@/components/common/BottomMusicPlayer';
import MusicSection from '@/components/common/MusicSection';
import SearchWithSortBy from '@/components/common/SearchWithSortby';

const Songgs = () => {
  return (
    <>
      <div className="flex h-screen  mt-12 fixed justify-between w-[100%] max-sm:flex-col">
        {/* Sidebar */}
        <div className="w-1/5 bg-gradient-to-b bg-gray-100 text-white p-4 flex flex-col justify-between h-[90%]">
          <div>
            <h1 className="text-2xl font-bold mb-6 sm:text-2xl"></h1>
            <ul className="space-y-6">
              <li className="py-2 font-poppins">
                <a
                  href="#"
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded py-2"
                >
                  <span className="text-white">Songs</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center justify-center space-x-2"
                >
                  <span className="text-black font-bold">Playlists</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center justify-center space-x-2"
                >
                  <span className="text-black font-bold">Following</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center justify-center space-x-2"
                >
                  <span className="text-black font-bold">Followers</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="flex relative bottom-12">
            <svg
              width="160"
              height="40"
              viewBox="0 0 160 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_789_8643)">
                <path
                  d="M150.625 0H129.375C124.197 0 120 4.19733 120 9.375V30.625C120 35.8027 124.197 40 129.375 40H150.625C155.803 40 160 35.8027 160 30.625V9.375C160 4.19733 155.803 0 150.625 0Z"
                  fill="url(#paint0_radial_789_8643)"
                />
                <path
                  d="M150.625 0H129.375C124.197 0 120 4.19733 120 9.375V30.625C120 35.8027 124.197 40 129.375 40H150.625C155.803 40 160 35.8027 160 30.625V9.375C160 4.19733 155.803 0 150.625 0Z"
                  fill="url(#paint1_radial_789_8643)"
                />
                <path
                  d="M140.001 4.375C135.758 4.375 135.225 4.39359 133.559 4.46938C131.895 4.54563 130.76 4.80891 129.766 5.19531C128.739 5.59438 127.867 6.12828 126.998 6.99703C126.129 7.86562 125.595 8.73734 125.195 9.76469C124.808 10.7584 124.544 11.8944 124.469 13.557C124.395 15.2238 124.375 15.7566 124.375 20.0002C124.375 24.2438 124.394 24.7747 124.469 26.4412C124.546 28.1047 124.809 29.2402 125.195 30.2336C125.595 31.2614 126.129 32.1331 126.997 33.0016C127.866 33.8708 128.737 34.4059 129.764 34.805C130.759 35.1914 131.894 35.4547 133.557 35.5309C135.224 35.6067 135.756 35.6253 140 35.6253C144.243 35.6253 144.774 35.6067 146.441 35.5309C148.104 35.4547 149.241 35.1914 150.235 34.805C151.263 34.4059 152.133 33.8708 153.001 33.0016C153.87 32.1331 154.404 31.2614 154.805 30.2341C155.189 29.2402 155.452 28.1044 155.531 26.4416C155.605 24.775 155.625 24.2438 155.625 20.0002C155.625 15.7566 155.605 15.2241 155.531 13.5573C155.452 11.8939 155.189 10.7586 154.805 9.76516C154.404 8.73734 153.87 7.86562 153.001 6.99703C152.132 6.12797 151.263 5.59406 150.234 5.19547C149.238 4.80891 148.102 4.54547 146.439 4.46938C144.772 4.39359 144.241 4.375 139.997 4.375H140.001ZM138.6 7.19078C139.016 7.19016 139.48 7.19078 140.001 7.19078C144.173 7.19078 144.668 7.20578 146.315 7.28063C147.839 7.35031 148.666 7.60484 149.216 7.81875C149.946 8.10188 150.465 8.44047 151.012 8.9875C151.559 9.53438 151.897 10.0552 152.181 10.7844C152.395 11.3344 152.65 12.1613 152.719 13.6847C152.794 15.3319 152.81 15.8266 152.81 19.9966C152.81 24.1666 152.794 24.6614 152.719 26.3084C152.65 27.8319 152.395 28.6587 152.181 29.2089C151.898 29.9381 151.559 30.4573 151.012 31.0039C150.465 31.5508 149.946 31.8892 149.216 32.1725C148.666 32.3873 147.839 32.6413 146.315 32.7109C144.668 32.7858 144.173 32.802 140.001 32.802C135.829 32.802 135.335 32.7858 133.688 32.7109C132.164 32.6406 131.337 32.3861 130.786 32.1722C130.057 31.8889 129.536 31.5505 128.989 31.0036C128.442 30.4567 128.104 29.9372 127.82 29.2077C127.606 28.6575 127.351 27.8306 127.282 26.3072C127.207 24.66 127.192 24.1653 127.192 19.9927C127.192 15.8202 127.207 15.328 127.282 13.6808C127.352 12.1573 127.606 11.3305 127.82 10.7797C128.103 10.0505 128.442 9.52969 128.989 8.98281C129.536 8.43594 130.057 8.09734 130.786 7.81359C131.337 7.59875 132.164 7.34484 133.688 7.27484C135.129 7.20969 135.688 7.19016 138.6 7.18687V7.19078ZM148.342 9.78516C147.307 9.78516 146.467 10.6242 146.467 11.6595C146.467 12.6947 147.307 13.5345 148.342 13.5345C149.377 13.5345 150.217 12.6947 150.217 11.6595C150.217 10.6244 149.377 9.78453 148.342 9.78453V9.78516ZM140.001 11.9759C135.57 11.9759 131.977 15.5688 131.977 20.0002C131.977 24.4316 135.57 28.0227 140.001 28.0227C144.433 28.0227 148.024 24.4316 148.024 20.0002C148.024 15.5689 144.433 11.9759 140.001 11.9759H140.001ZM140.001 14.7917C142.878 14.7917 145.21 17.1234 145.21 20.0002C145.21 22.8766 142.878 25.2086 140.001 25.2086C137.125 25.2086 134.793 22.8766 134.793 20.0002C134.793 17.1234 137.125 14.7917 140.001 14.7917Z"
                  fill="white"
                />
              </g>
              <path
                d="M36.453 1.50928H3.5499C2.4229 1.50928 1.50928 2.4229 1.50928 3.5499V36.453C1.50928 37.58 2.4229 38.4937 3.5499 38.4937H36.453C37.58 38.4937 38.4937 37.58 38.4937 36.453V3.5499C38.4937 2.4229 37.58 1.50928 36.453 1.50928Z"
                fill="#3D5A98"
              />
              <path
                d="M27.0251 38.4907V24.1688H31.8313L32.5501 18.5875H27.0251V15.025C27.0251 13.4094 27.4751 12.3063 29.7907 12.3063H32.747V7.30628C31.3154 7.15736 29.8768 7.08642 28.4376 7.09378C24.1813 7.09378 21.2501 9.68753 21.2501 14.4719V18.5875H16.4438V24.1688H21.2501V38.4907H27.0251Z"
                fill="white"
              />
              <g clip-path="url(#clip1_789_8643)">
                <path
                  d="M90.625 0H69.375C64.1973 0 60 4.19733 60 9.375V30.625C60 35.8027 64.1973 40 69.375 40H90.625C95.8027 40 100 35.8027 100 30.625V9.375C100 4.19733 95.8027 0 90.625 0Z"
                  fill="white"
                />
                <path
                  d="M90.625 0H69.375C64.1973 0 60 4.19733 60 9.375V30.625C60 35.8027 64.1973 40 69.375 40H90.625C95.8027 40 100 35.8027 100 30.625V9.375C100 4.19733 95.8027 0 90.625 0Z"
                  fill="#1D9BF0"
                />
                <path
                  d="M91.1831 14.283C91.2003 14.5309 91.2003 14.7789 91.2003 15.0292C91.2003 22.6537 85.3959 31.4472 74.7823 31.4472V31.4425C71.6469 31.447 68.5764 30.549 65.9375 28.8558C66.3934 28.9106 66.8516 28.938 67.3109 28.9391C69.9097 28.9411 72.4337 28.0695 74.4773 26.4642C73.2732 26.4415 72.1064 26.043 71.1398 25.3246C70.1733 24.6061 69.4554 23.6036 69.0866 22.4572C69.9511 22.6239 70.8423 22.5899 71.6916 22.3578C68.9997 21.8139 67.063 19.4487 67.063 16.7019V16.6287C67.8655 17.0757 68.7636 17.3234 69.6817 17.3509C67.1464 15.6564 66.3648 12.2834 67.8958 9.64624C69.3444 11.4289 71.1519 12.8869 73.2007 13.9255C75.2495 14.9641 77.4939 15.56 79.7881 15.6747C79.5594 14.6901 79.5932 13.6626 79.8861 12.6952C80.179 11.7277 80.7208 10.8541 81.4573 10.1617C83.7814 7.97702 87.4366 8.08906 89.6213 10.4119C90.9134 10.1567 92.1526 9.68302 93.2855 9.01109C92.8547 10.3471 91.9533 11.4812 90.7489 12.2023C91.8928 12.0676 93.0098 11.7614 94.0625 11.2941C93.2881 12.4537 92.3131 13.4658 91.1831 14.283Z"
                  fill="white"
                />
              </g>
              <defs>
                <radialGradient
                  id="paint0_radial_789_8643"
                  cx="0"
                  cy="0"
                  r="1"
                  gradientUnits="userSpaceOnUse"
                  gradientTransform="translate(130.625 43.0808) rotate(-90) scale(39.643 36.8711)"
                >
                  <stop stop-color="#FFDD55" />
                  <stop offset="0.1" stop-color="#FFDD55" />
                  <stop offset="0.5" stop-color="#FF543E" />
                  <stop offset="1" stop-color="#C837AB" />
                </radialGradient>
                <radialGradient
                  id="paint1_radial_789_8643"
                  cx="0"
                  cy="0"
                  r="1"
                  gradientUnits="userSpaceOnUse"
                  gradientTransform="translate(113.3 2.88141) rotate(78.681) scale(17.7206 73.045)"
                >
                  <stop stop-color="#3771C8" />
                  <stop offset="0.128" stop-color="#3771C8" />
                  <stop offset="1" stop-color="#6600FF" stop-opacity="0" />
                </radialGradient>
                <clipPath id="clip0_789_8643">
                  <rect
                    width="40"
                    height="40"
                    fill="white"
                    transform="translate(120)"
                  />
                </clipPath>
                <clipPath id="clip1_789_8643">
                  <rect
                    width="40"
                    height="40"
                    fill="white"
                    transform="translate(60)"
                  />
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>
        {/* Main Content */}
        <div className="bg-gray-100 w-full h-screen overflow-scroll 2xl:h-[830px] 2x:h-[380px] md:w-[76%] p-4 md:mt-5 md:h-[46rem] md:overflow-y-auto 2xl:w-[100%]  max-xl:h-[780px] xl:h-screen xl:overflow-y-auto sm:h-[800px] max-sm:w-full ">
          <div className="sticky mt-6">
            <SearchWithSortBy variant="public-like" />
          </div>

          <div className="max-h-screen">
            <div className="mt-6">
              <div className="mt-4 space-y-4">
                <MusicSection isEdit />
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
            <div className="mt-6 ">
              {/* <h3 className="text-gray-700 font-semibold">Recent Creation</h3> */}
              <div className="mt-4 space-y-4">
                <MusicSection isEdit />
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
            <div className="mt-6 ">
              {/* <h3 className="text-gray-700 font-semibold">Recent Creation</h3> */}
              <div className="mt-4 space-y-4">
                <MusicSection isEdit />
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
            <div className="mt-6 ">
              {/* <h3 className="text-gray-700 font-semibold">Recent Creation</h3> */}
              <div className="mt-4 space-y-4">
                <MusicSection isEdit />
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
            <div className="mt-6 ">
              {/* <h3 className="text-gray-700 font-semibold">Recent Creation</h3> */}
              <div className="mt-4 space-y-4">
                <MusicSection isEdit />
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Now Playing Bar */}
      <Footer />
    </>
  );
};

export default Songgs;
