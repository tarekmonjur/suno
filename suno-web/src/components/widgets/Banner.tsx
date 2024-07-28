import React from 'react';

const Banner: React.FC = () => {
  return (
    <div className="w-full h-64 px-8 xs:py-2 sm:py-3 flex flex-col md:flex-row justify-between items-center  bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover text-white">
      <div className="hero-content flex flex-col items-center gap-5 xs:gap-1 sm:gap-0 pt-12 xs:pt-1 sm:pt-1 md:flex-row">
        <div className="flex flex-wrap">
          <div className="grid justify-center items-center gap-2">
            <img
              src="/assets/img/person.png"
              className="object-cover lg:h-24 lg:w-24 xs:w-16 xs:h-16 sm:w-16 sm:h-16 md:w-16 md:h-16 rounded-full bg-white bg-cover"
              alt="no nothing"
            />
            <button className="md:w-16 md:h-6 rounded text-black bg-white text-center text-base xs:text-xs sm:text-sm md:text-sm font-medium">
              Beginner
            </button>
          </div>
        </div>
        <div className="py-6 xs:py-0 sm:py-0 sm:pt-1 md:py-12 text-side text-center md:text-left">
          <div className="ml-4 md:ml-0 flex flex-row md:flex-row md:items-center sm:justify-center xs:justify-center">
            <h2 className="font-semibold text-4xl xs:text-lg sm:text-lg md:text-lg lg:text-2xl leading-tight md:leading-13">
              Daniel Gregor Laure
            </h2>
            <div className="mt-1 ml-2 md:mt-[-1.25rem] lg:mt-0">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.7828 2.91431C7.23747 2.92069 5.38093 3.00773 4.19446 4.1942C2.91406 5.4746 2.91406 7.53537 2.91406 11.6569C2.91406 15.7785 2.91406 17.8392 4.19446 19.1196C5.47486 20.4 7.53564 20.4 11.6572 20.4C15.7787 20.4 17.8395 20.4 19.1199 19.1196C20.3063 17.9332 20.3934 16.0766 20.3998 12.5313"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M20.3993 5.85292L19.4284 5.85046C15.7986 5.84128 13.9836 5.83668 12.7078 6.75378C12.2837 7.05855 11.9117 7.42969 11.6059 7.85292C10.6855 9.12649 10.6855 10.9414 10.6855 14.5712M20.3993 5.85292C20.4059 5.69493 20.3494 5.536 20.2299 5.39444C19.4866 4.51387 17.5546 2.91406 17.5546 2.91406M20.3993 5.85292C20.3934 5.99457 20.3369 6.13547 20.2297 6.26239C19.4863 7.14279 17.5546 8.74263 17.5546 8.74263"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
          <p className="w-[350px] text-lg xs:text-xs sm:text-sm md:text-sm font-light mt-1 md:text-justify lg:text-start">
            A music enthusiast and songwriter blending rock and electronic
            genres
          </p>
        </div>
      </div>

      <div className="grid justify-items-end gap-y-15 sm:gap-y-[0.75rem] md:gap-y-8 lg:gap-y-6 xl:gap-y-4 mt-5 xs:mt-0 sm:mt-0 md:ml-3">
        <button className="mr-20 md:mr-0 flex items-center justify-center text-black bg-white w-24 h-10 rounded-lg xs:rounded sm:rounded xs:w-16 xs:h-6 sm:w-16 sm:h-6 md:w-20.5 md:h-8 lg:w-23 lg:h-10 xl:w-24 xl:h-12 relative top-9 xs:top-0 sm:top-1">
          <div className="xs:hidden sm:hidden md:block">
            <svg
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.18007 15.2964C3.92249 16.0335 0.625212 17.5386 2.63348 19.422C3.6145 20.342 4.7071 21 6.08077 21H13.9192C15.2929 21 16.3855 20.342 17.3665 19.422C19.3748 17.5386 16.0775 16.0335 14.8199 15.2964C11.8709 13.5679 8.12906 13.5679 5.18007 15.2964Z"
                stroke="#232323"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 7C14 9.20914 12.2091 11 10 11C7.79086 11 6 9.20914 6 7C6 4.79086 7.79086 3 10 3C12.2091 3 14 4.79086 14 7Z"
                stroke="#232323"
                strokeWidth="1.5"
              />
              <path
                d="M19.5 4V9M22 6.5H17"
                stroke="#232323"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="xs:block sm:block md:hidden">
            <svg
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.18007 15.2964C3.92249 16.0335 0.625212 17.5386 2.63348 19.422C3.6145 20.342 4.7071 21 6.08077 21H13.9192C15.2929 21 16.3855 20.342 17.3665 19.422C19.3748 17.5386 16.0775 16.0335 14.8199 15.2964C11.8709 13.5679 8.12906 13.5679 5.18007 15.2964Z"
                stroke="#232323"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 7C14 9.20914 12.2091 11 10 11C7.79086 11 6 9.20914 6 7C6 4.79086 7.79086 3 10 3C12.2091 3 14 4.79086 14 7Z"
                stroke="#232323"
                strokeWidth="1.5"
              />
              <path
                d="M19.5 4V9M22 6.5H17"
                stroke="#232323"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="ml-2 xs:ml-1 sm:ml-1 xs:text-xs sm:text-xs md:text-base">
            Follow
          </span>
        </button>
        <div className="flex gap-2 mt-20 xs:mt-4 sm:mt-0">
          <div className="flex justify-center items-center gap-1">
            <svg
              width="16"
              height="16"
              viewBox="0 0 17 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.0034 12.6133C2.81568 13.3094 -0.298411 14.7309 1.59829 16.5097C2.5248 17.3786 3.5567 18 4.85406 18H12.257C13.5544 18 14.5863 17.3786 15.5128 16.5097C17.4095 14.7309 14.2954 13.3094 13.1077 12.6133C10.3225 10.9808 6.78855 10.9808 4.0034 12.6133Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M12.3329 4.77778C12.3329 6.86419 10.6415 8.55555 8.55512 8.55555C6.46871 8.55555 4.77734 6.86419 4.77734 4.77778C4.77734 2.69137 6.46871 1 8.55512 1C10.6415 1 12.3329 2.69137 12.3329 4.77778Z"
                stroke="white"
                stroke-width="1.5"
              />
            </svg>
            <span className="text-sm">230897</span>
          </div>

          <div className="flex justify-center items-center gap-1">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.7425 10.705C15.4479 11.8242 14.0559 12.615 11.2717 14.1968C8.58032 15.7258 7.23466 16.4903 6.15018 16.183C5.70183 16.0559 5.29332 15.8147 4.96386 15.4822C4.16699 14.6782 4.16699 13.1188 4.16699 10C4.16699 6.88117 4.16699 5.32175 4.96386 4.51777C5.29332 4.18538 5.70183 3.94407 6.15018 3.81702C7.23466 3.50971 8.58032 4.27423 11.2717 5.80328C14.0559 7.38498 15.4479 8.17583 15.7425 9.295C15.8641 9.757 15.8641 10.243 15.7425 10.705Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linejoin="round"
              />
            </svg>
            <span className="text-sm">919054</span>
          </div>

          <div className="flex justify-center items-center gap-1">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.66699 10.4167C1.66699 9.49617 2.41318 8.75 3.33366 8.75C4.71437 8.75 5.83366 9.86925 5.83366 11.25V14.5833C5.83366 15.9641 4.71437 17.0833 3.33366 17.0833C2.41318 17.0833 1.66699 16.3372 1.66699 15.4167V10.4167Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M12.8986 6.50518L12.6767 7.22191C12.4948 7.80922 12.4039 8.10287 12.4738 8.33479C12.5304 8.52238 12.6546 8.68413 12.8238 8.79054C13.033 8.92204 13.3494 8.92204 13.9823 8.92204H14.3189C16.4607 8.92204 17.5315 8.92204 18.0373 9.55604C18.0951 9.62846 18.1465 9.70554 18.191 9.78638C18.5801 10.4934 18.1378 11.4459 17.253 13.3509C16.4411 15.099 16.0351 15.9731 15.2813 16.4876C15.2084 16.5374 15.1334 16.5844 15.0566 16.6284C14.263 17.0833 13.2798 17.0833 11.3133 17.0833H10.8868C8.50442 17.0833 7.31324 17.0833 6.57312 16.3662C5.83301 15.649 5.83301 14.4949 5.83301 12.1865V11.3752C5.83301 10.1621 5.83301 9.55563 6.04829 9.00046C6.26357 8.44529 6.6758 7.98883 7.50025 7.07589L10.9098 3.30043C10.9953 3.20574 11.038 3.15839 11.0758 3.12559C11.4276 2.81936 11.9707 2.85383 12.2783 3.20192C12.3113 3.23921 12.3473 3.29155 12.4193 3.39624C12.532 3.56 12.5883 3.64188 12.6375 3.723C13.077 4.44923 13.21 5.31193 13.0087 6.13092C12.9862 6.22239 12.957 6.31671 12.8986 6.50518Z"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <span className="text-sm">23282</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
