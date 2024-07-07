import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  return (
    <header
      className="
    
      lg:max-w-1440 lg:h-90  absolute
    bg-white w-full max-h-[90px] min-h-[60px]
    items-center md:flex top-0 
    "
    >
      <nav className="min-w-full flex">
        {/*below*/}
        <div
          className="flex justify-center items-center
        2xl:justify-start
        2xl:ml-[10%] 
        md:min-w-[20%] 
        lg:min-w-[25%] gap-5
        xl:min-w-[30%]
        2xl:min-w-[35%]
        "
        >
          {
            <svg
              width="58"
              height="50"
              viewBox="0 0 58 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.6063 45.9307C12.5737 51.6533 4.0503 51.6305 1.66995 44.0037C1.20391 42.5104 0.831297 40.9751 0.557239 39.4085C-0.561731 33.0117 0.0125652 26.3816 2.20751 20.3561C4.40245 14.3307 8.11944 9.1807 12.8885 5.55733C17.6576 1.93397 23.2644 -2.79373e-07 29.0001 0C34.7357 2.79373e-07 40.3426 1.93397 45.1115 5.55733C49.8806 9.1807 53.5976 14.3307 55.7925 20.3563C57.9875 26.3816 58.5617 33.0117 57.4428 39.4085C57.1688 40.9751 56.7961 42.5104 56.33 44.0037C53.9496 51.6305 45.4263 51.6533 40.3936 45.9307L32.625 37.0972C31.8828 36.2532 31.9595 34.8614 32.1642 33.6909C32.2886 32.9794 32.2247 32.2418 31.9805 31.5714C31.7363 30.9011 31.3229 30.3281 30.7924 29.9251C30.2619 29.5221 29.6381 29.3069 29.0001 29.3069C28.362 29.3069 27.7383 29.5221 27.2077 29.9251C26.677 30.3281 26.2636 30.9011 26.0194 31.5714C25.7752 32.2418 25.7113 32.9794 25.8359 33.6909C26.0406 34.8614 26.1172 36.2532 25.375 37.0972L17.6063 45.9307Z"
                fill="url(#paint0_linear_622_558)"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_622_558"
                  x1="55.3603"
                  y1="16.4877"
                  x2="3.88528"
                  y2="16.4877"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#24AFD5" />
                  <stop offset="0.510417" stop-color="#3E41F1" />
                  <stop offset="1" stop-color="#E2335E" />
                </linearGradient>
              </defs>
            </svg>
          }

          <p className="text-2xl">Logo</p>
        </div>
        {/*above */}
        <div className="hidden md:flex items-center gap-5 mx-auto md:justify-evenly w-full">
          <span className="flex gap-1 hover:underline">
            {
              <svg
                className=""
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 17C14.2005 17.6224 13.1503 18 12 18C10.8498 18 9.79953 17.6224 9 17"
                  stroke="url(#paint0_linear_624_597)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
                <path
                  d="M2.35139 13.2135C1.99837 10.9162 1.82186 9.76763 2.25617 8.74938C2.69047 7.73112 3.65403 7.03443 5.58114 5.64106L7.02099 4.6C9.41829 2.86667 10.617 2 12 2C13.3831 2 14.5817 2.86667 16.979 4.6L18.4189 5.64106C20.346 7.03443 21.3096 7.73112 21.7439 8.74938C22.1782 9.76763 22.0017 10.9162 21.6486 13.2135L21.3476 15.1724C20.8472 18.4289 20.5969 20.0572 19.429 21.0286C18.2611 22 16.5537 22 13.1388 22H10.8612C7.44634 22 5.73891 22 4.571 21.0286C3.40309 20.0572 3.15287 18.4289 2.65243 15.1724L2.35139 13.2135Z"
                  stroke="url(#paint1_linear_624_597)"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_624_597"
                    x1="14.7269"
                    y1="17.3298"
                    x2="9.40192"
                    y2="17.3298"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#24AFD5" />
                    <stop offset="0.510417" stop-color="#3E41F1" />
                    <stop offset="1" stop-color="#E2335E" />
                  </linearGradient>
                  <linearGradient
                    id="paint1_linear_624_597"
                    x1="21.0898"
                    y1="8.59506"
                    x2="3.33975"
                    y2="8.59506"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#24AFD5" />
                    <stop offset="0.510417" stop-color="#3E41F1" />
                    <stop offset="1" stop-color="#E2335E" />
                  </linearGradient>
                </defs>
              </svg>
            }
            <p className="font-medium">Home</p>
          </span>

          <span className="flex gap-1 hover:underline">
            {
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.08938 14.999C5.71097 14.1484 5.5 13.2021 5.5 12.2049C5.5 8.50135 8.41015 5.49902 12 5.49902C15.5899 5.49902 18.5 8.50135 18.5 12.2049C18.5 13.2021 18.289 14.1484 17.9106 14.999"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
                <path
                  d="M12 1.99902V2.99902"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M22 11.999H21"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M3 11.999H2"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M19.0704 4.92773L18.3633 5.63484"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M5.6368 5.63582L4.92969 4.92871"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M14.517 19.3055C15.5274 18.9786 15.9326 18.0538 16.0466 17.1236C16.0806 16.8458 15.852 16.6152 15.572 16.6152L8.47686 16.6154C8.18726 16.6155 7.95468 16.8612 7.98926 17.1488C8.10091 18.0771 8.38271 18.7553 9.45346 19.3055M14.517 19.3055C14.517 19.3055 9.62972 19.3055 9.45346 19.3055M14.517 19.3055C14.3955 21.2505 13.8338 22.0207 12.0068 21.9991C10.0526 22.0352 9.60304 21.0831 9.45346 19.3055"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            }

            <p className="font-medium">Create</p>
          </span>

          <span className="flex gap-1 hover:underline">
            {
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 3H20"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M2 10H15"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M2 17H9"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M18.25 19C18.25 20.6569 16.8509 22 15.125 22C13.3991 22 12 20.6569 12 19C12 17.3431 13.3991 16 15.125 16C16.8509 16 18.25 17.3431 18.25 19ZM18.25 19V10C18.6667 10.6 19 13.12 22 13.6"
                  stroke="#232323"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            }

            <p className="font-medium">Library</p>
          </span>

          <span className="flex gap-1 hover:underline">
            <span className="flex gap-1 hover:underline">
              {
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.4014 8.29796L15.3213 7.32465C16.2075 7.02924 16.6507 6.88153 16.8846 7.11544C17.1185 7.34935 16.9708 7.79247 16.6753 8.67871L15.702 11.5986C15.1986 13.1088 14.9469 13.8639 14.4054 14.4054C13.8639 14.9469 13.1088 15.1986 11.5986 15.702L8.67871 16.6753C7.79247 16.9708 7.34935 17.1185 7.11544 16.8846C6.88153 16.6507 7.02924 16.2075 7.32465 15.3213L8.29796 12.4014C8.80136 10.8912 9.05306 10.1361 9.59457 9.59457C10.1361 9.05306 10.8912 8.80136 12.4014 8.29796Z"
                    stroke="#232323"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M12.0001 12L11.9937 12.0064"
                    stroke="#232323"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z"
                    stroke="#232323"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              }

              <p className="font-medium">Explore</p>
            </span>
          </span>

          <Link href={'/signin'}>Login</Link>

          <span
            className="bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] 
            w-[101px] h-[27px] rounded-[5px] text-white
          
          text-center"
          >
            <Link href={'/signup'}>Sign Up</Link>
          </span>

          <span className="h-76">
            <span className="flex  border p-1 rounded-lg">
              <img
                src="https://s3-alpha-sig.figma.com/img/8a61/c173/8e41b9e7bf8c2743085ebbd0a4d9a87d?Expires=1721001600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Ln2YU7W2NHvbW-KyKRlkPfoCtAjysi9gZA~a6qCr2HucwFrTHtMGDMDSN9Z2tYsiVqXK3R5IY-90fnwjwnsCtM65m4LLGl37QVIFiIb6Cb~IeL3-5-VKCY96bL90u9uZC3ItgBn8WJoaUZdz6zKMFnrKd8NULxj5VAnPQunoa3ihdEv~NePWrvuuaBFjXMpN1tP3AikJR64QEILDqHddt3Q5wusvSMVhz5Fk1fPNRVAS4IofJf0P4~RJH4qVDaLlu4r96K85jgWinwmwKAnM2OW0223xoJCv8AhxfS5ZJNVXHUwgx-EknvREDuotDPBDgkvBGj3Z1lwjEIiF0aSrjQ__"
                className="h-[25px] w-[25px] rounded-full"
              />
              <select className="text-xs bg-none text-center">
                <option value="USA">EN</option>
                <option value="USA">ESP</option>
              </select>
            </span>
          </span>
        </div>
      </nav>
    </header>
  );
}
/* Header */
