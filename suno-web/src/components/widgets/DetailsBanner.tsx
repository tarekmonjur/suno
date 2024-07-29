import React from 'react';
import {
  PublicPeoplesIcon,
  AvatarIcon,
  OptionsIcon,
  BigPlayIcon,
  ClockIcon,
} from '@/components/common/Icons';

const DetailsBanner: React.FC = () => {
  return (
    <div className="w-full h-64 xs:h-fit sm:h-fit px-8 lg:px-8 md:px-3 flex flex-col md:flex-row justify-between xs:justify-normal  sm:justify-normal items-center  bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover text-white">
      <div className="hero-content flex flex-col items-center gap-5 xs:gap-0 sm:gap-0 pt-12 xs:pt-4 sm:pt-4 md:flex-row">
        <div className="mt-5 xs:mt-2 sm:mt-2">
          <img
            src="/assets/img/musicLyrics.jpeg"
            className="object-cover h-[150px] w-[140px] lg:h-[150px] lg:w-[140px] xs:h-24 xs:w-24 sm:h-24 sm:w-24 md:h-24 md:w-24 bg-white bg-cover rounded"
            alt="no nothing"
          />

          <div className="flex gap-2 items-center text-sm justify-center relative bottom-8 pb-2 bg-[#00000026] pt-1 rounded">
            <ClockIcon />
            <span>{'03:09'}</span>
          </div>
        </div>

        <div className="xs:mt-[-20px] sm:mt-[-20px] py-6 xs:py-0 sm:py-0 xs:flex xs:flex-col xs:items-center sm:flex sm:flex-col sm:items-center md:py-12 text-side text-center md:text-left">
          <div className="ml-4 md:ml-0 flex flex-row xs:flex-col sm:flex-col md:flex-row md:items-center sm:items-center xs:items-center gap-4 xs:gap-2 sm:gap-0 md:gap-0 xl:gap-4">
            <h2 className="font-semibold text-4xl xs:text-lg sm:text-xl md:text-lg lg:text-2xl xl:text-4xl leading-tight md:leading-13">
              Daniel Gregor Laure
            </h2>
            <div className="mt-1 ml-2 flex gap-4 xs:gap-2 md:gap-2 xl:gap-4 items-center">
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

              <button>
                <OptionsIcon />
              </button>
            </div>
          </div>
          <p className="text-lg xs:text-sm sm:text-sm md:text-sm xl:text-lg font-light mt-1 w-[350px] md:w-44 lg:w-72 xl:w-80 text-neutral-200">
            A short Description about playlist will be added here
          </p>

          <div className="flex items-center gap-1 mt-2 text-base xl:text-lg">
            <AvatarIcon size={22} />
            <span>Bruno Mars</span>
          </div>
        </div>
      </div>

      <div className="grid justify-items-end gap-y-15 sm:gap-y-0 md:gap-y-8 lg:gap-y-6 xl:gap-y-4 mt-5 xs:mt-2 sm:mt-2 xs:flex xs:flex-col-reverse xs:items-center sm:flex sm:flex-col-reverse sm:items-center xs:gap-2 sm:gap-0 xs:pb-4 sm:pb-4">
        <button className="mr-20 md:mr-0 flex items-center justify-center relative top-9 xs:hidden sm:hidden md:hidden lg:block lg:top-16">
          <BigPlayIcon />
        </button>
        <button className="sm:mt-3 mr-20 md:mr-0 md:top-16 xs:mr-0 sm:mr-0 flex items-center justify-center relative top-9 xs:top-0 sm:top-0 xs:block sm:block md:block lg:hidden">
          <BigPlayIcon size={60} />
        </button>

        <div className="flex xs:flex-col sm:flex-col md:flex-col xl:flex-row lg:items-center xs:gap-2 sm:gap-2 md:gap-2 xl:gap-5 md:mb-14 md:mr-0 mt-20 xs:mt-0 sm:mt-0 items-center md:items-start">
        <p className='xs:text-xs md:text-xs xl:text-sm'>February 24, 2024 at 10:59 AM</p>

          <div className='flex xs:gap-2 sm:gap-2 md:gap-2 xl:gap-5'>
           <div className='flex justify-center items-center gap-1'>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.7425 10.705C15.4479 11.8242 14.0559 12.615 11.2717 14.1968C8.58032 15.7258 7.23466 16.4903 6.15018 16.183C5.70183 16.0559 5.29332 15.8147 4.96386 15.4822C4.16699 14.6782 4.16699 13.1188 4.16699 10C4.16699 6.88117 4.16699 5.32175 4.96386 4.51777C5.29332 4.18538 5.70183 3.94407 6.15018 3.81702C7.23466 3.50971 8.58032 4.27423 11.2717 5.80328C14.0559 7.38498 15.4479 8.17583 15.7425 9.295C15.8641 9.757 15.8641 10.243 15.7425 10.705Z" stroke="white" stroke-width="1.5" stroke-linejoin="round" />
            </svg>
            <span className='text-sm'>919054</span>
          </div>

          <div className='flex justify-center items-center gap-1'>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.66699 10.4167C1.66699 9.49617 2.41318 8.75 3.33366 8.75C4.71437 8.75 5.83366 9.86925 5.83366 11.25V14.5833C5.83366 15.9641 4.71437 17.0833 3.33366 17.0833C2.41318 17.0833 1.66699 16.3372 1.66699 15.4167V10.4167Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M12.8986 6.5053L12.6767 7.22203C12.4948 7.80934 12.4039 8.10299 12.4738 8.33492C12.5304 8.5225 12.6546 8.68425 12.8238 8.79067C13.033 8.92217 13.3494 8.92217 13.9823 8.92217H14.3189C16.4607 8.92217 17.5315 8.92217 18.0373 9.55617C18.0951 9.62858 18.1465 9.70567 18.191 9.7865C18.5801 10.4935 18.1378 11.446 17.253 13.351C16.4411 15.0992 16.0351 15.9732 15.2813 16.4877C15.2084 16.5375 15.1334 16.5845 15.0566 16.6285C14.263 17.0834 13.2798 17.0834 11.3133 17.0834H10.8868C8.50442 17.0834 7.31324 17.0834 6.57312 16.3663C5.83301 15.6492 5.83301 14.495 5.83301 12.1867V11.3753C5.83301 10.1622 5.83301 9.55575 6.04829 9.00058C6.26357 8.44542 6.6758 7.98895 7.50025 7.07602L10.9098 3.30055C10.9953 3.20587 11.038 3.15852 11.0758 3.12571C11.4276 2.81948 11.9707 2.85395 12.2783 3.20204C12.3113 3.23933 12.3473 3.29167 12.4193 3.39637C12.532 3.56012 12.5883 3.64201 12.6375 3.72312C13.077 4.44936 13.21 5.31205 13.0087 6.13104C12.9862 6.22252 12.957 6.31683 12.8986 6.5053Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span className='text-sm'>230897</span>
          </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default DetailsBanner;
