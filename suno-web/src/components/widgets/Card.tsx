'use client';

import {
  ShareIcon,
  OptionsIcon,
  ProfileAvatarIcon,
  AddFollowerIcon,
  AddPlaylistIcon,
  SubsFollowingsIcon,
} from '@/components/common/Icons';
import Link from 'next/link';

interface IPlaylistCardProps {
  variant: string;
}

const Card = ({ variant }: IPlaylistCardProps): React.ReactElement => {
  switch (variant?.toUpperCase()) {
    // #region FOLLOWER/FOLLOWING VARIANT
    case 'FOLLOWER':
    case 'FOLLOWERS':
    case 'FOLLOWING':
    case 'FOLLOWINGS':
      return (
        <div className="flex justify-center">
          <div className="w-full rounded-lg overflow-hidden">
            <div className="relative text-center">
              {/* Background Image */}
             <Link href={'/profile'}>
              <img
                src="/assets/img/card-bg-img-headphone.jpeg"
                alt="Background Image"
                className="w-full h-auto"
                />
             </Link>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 w-full h-full">
                <div className=" text-center">
                  <div className="flex justify-between">
                    <div className="w-9 h-9 rounded bg-gray-100 border-2 border-white absolute left-[5%] top-[5%] grid items-center justify-center">
                      <div className="text-black text-center">
                        {variant?.toUpperCase() === 'FOLLOWER' ||
                        variant?.toUpperCase() === 'FOLLOWERS' ? (
                          <AddFollowerIcon />
                        ) : (
                          <SubsFollowingsIcon />
                        )}
                      </div>
                    </div>

                    <div className="absolute top-[8%] right-[5%]">
                      <OptionsIcon />
                    </div>
                  </div>
                </div>

                {/* Profile icon */}
                <div className="flex items-center justify-center relative text-center">
                  <img
                    src="/assets/img/profile.jpeg"
                    className="border border-white w-16 h-16 md:w-10 md:h-10 xl:w-12 xl:h-12 2xl:w-20 2xl:h-20 rounded-lg"
                  />
                  <div className="absolute">
                    <ProfileAvatarIcon />
                  </div>
                </div>
                {/* Expert and other texts */}
                <p className="mt-2">
                  <span className="mt-2 mr-2 expert-text-gradient text-white w-[57px] h-[18px] border-none rounded px-2 py-[3px] font-poppins text-xs font-medium">
                    Expert
                  </span>
                  <span className="mt-2 expert-text-gradient text-white w-[57px] h-[18px] border-none rounded px-2 py-[3px] font-poppins text-xs font-medium">
                    3327
                  </span>
                </p>
                <Link href={'/profile'}>
                  <h3 className="font-poppins text-2xl xl:text-lg md:text-base 2xl:text-2xl font-medium text-white">
                    Vibe Master Mike
                  </h3>
                </Link>
                <p className="font-poppins md:text-xs xl:text-xs 2xl:text-sm max-w-[90%] font-normal text-slate-200">
                  A music enthusiast and songwriter blending rock and electronic
                  genres.
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    // #region PLAYLIST VARIANT
    case 'PLAYLIST':
    case 'PLAYLISTS':
      return (
        <div className="flex justify-center">
          <div className="w-full rounded-lg overflow-hidden">
            <div className="relative text-center">
              {/* Background Image */}
              <img
                src="/assets/img/card-bg-img-headphone.jpeg"
                alt="Background Image"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 text-white bg-black bg-opacity-50">
                <div className="relative">
                  <div className="absolute top-0 left-0 p-4">
                    <ShareIcon />
                  </div>
                  <div className="absolute top-0 right-0 p-5">
                    <OptionsIcon />
                  </div>
                </div>
                <div className="max-w-sm mx-auto">
                  <div className="flex flex-col xl:mt-[50%] mt-[55%] items-center text-white p-4 text-center font-poppins ">
                    <Link href="/playlist-details" className="font-normal text-xl md:text-xs lg:text-xs xl:text-sm 2xl:text-lg ">
                      Vibe Master Mike
                    </Link>
                    <Link href="/playlist-details" className="font-medium text-2xl md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl ">
                      Late Night Grooves
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // #region ADD-PLAYLIST VARIANT
    case 'ADD-PLAYLIST':
    case 'ADD-PLAYLISTS':
      return (
        <div className="flex xs:pt-5 xs:pb-5 flex-col items-center justify-center expert-text-gradient rounded-lg shadow-lg w-full md:h-full text-gray-200">
          <div className="fa-solid fa-circle-plus text-4xl">
            <AddPlaylistIcon />
          </div>

          <p className="font-poppins text-xl font-medium">Create Playlist</p>
        </div>
      );

    // #region PROFILE-PLAYLIST VARIANT
    case 'PROFILE-PLAYLIST':
    case 'PROFILE-PLAYLISTS':
      return (
        <div className="flex justify-center">
          <div className="w-full rounded-lg overflow-hidden">
            <div className="relative text-center">
              {/* Background Image */}
              <img
                src="/assets/img/card-bg-img-headphone.jpeg"
                alt="Background Image"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 text-white bg-black bg-opacity-50">
                <div className="relative">
                  <div className="absolute">
                    <div className="absolute top-5 left-5 2xl:top-5 2xl:left-5">
                      <ShareIcon />
                    </div>
                  </div>
                  <div className="absolute top-5 right-5 2xl:top-5 2xl:right-5">
                    <OptionsIcon />
                  </div>
                </div>
                <div className="max-w-sm mx-auto">
                  <div className="flex flex-col mt-[10rem] md:mt-[70%] lg:mt-[65%] xl:mt-[70%] items-center text-white h-full p-4 text-center font-poppins">
                    <p className="text-xl lg:text-sm md:text-xl xl:text-xl 2xl:text-2xl">
                      Late Night Grooves
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // #region DEFAULT VARIANT
    default:
      return <></>;
  }
};

export default Card;
