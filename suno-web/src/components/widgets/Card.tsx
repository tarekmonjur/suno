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
          <div className="w-full overflow-hidden rounded-lg">
            <div className="relative text-center">
              {/* Background Image */}
              <Link href={'/profile'}>
                <img
                  src="/assets/img/card-bg-img-headphone.jpeg"
                  alt="Background Image"
                  className="h-auto w-full"
                />
              </Link>
              <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center bg-black bg-opacity-50">
                <div className="text-center">
                  <div className="flex justify-between">
                    <div className="absolute left-[5%] top-[5%] grid h-9 w-9 items-center justify-center rounded border-2 border-white bg-gray-100">
                      <div className="text-center text-black">
                        {variant?.toUpperCase() === 'FOLLOWER' ||
                        variant?.toUpperCase() === 'FOLLOWERS' ? (
                          <AddFollowerIcon />
                        ) : (
                          <SubsFollowingsIcon />
                        )}
                      </div>
                    </div>

                    <div className="absolute right-[5%] top-[8%]">
                      <OptionsIcon />
                    </div>
                  </div>
                </div>

                {/* Profile icon */}
                <div className="relative flex items-center justify-center text-center">
                  <img
                    src="/assets/img/profile.jpeg"
                    className="h-16 w-16 rounded-lg border border-white md:h-10 md:w-10 xl:h-12 xl:w-12 2xl:h-20 2xl:w-20"
                  />
                  <div className="absolute">
                    <ProfileAvatarIcon />
                  </div>
                </div>
                {/* Expert and other texts */}
                <p className="mt-2">
                  <span className="expert-text-gradient font-poppins mr-2 mt-2 h-[18px] w-[57px] rounded border-none px-2 py-[3px] text-xs font-medium text-white">
                    Expert
                  </span>
                  <span className="expert-text-gradient font-poppins mt-2 h-[18px] w-[57px] rounded border-none px-2 py-[3px] text-xs font-medium text-white">
                    3327
                  </span>
                </p>
                <Link href={'/profile'}>
                  <h3 className="font-poppins text-2xl font-medium text-white md:text-base xl:text-lg 2xl:text-2xl">
                    Vibe Master Mike
                  </h3>
                </Link>
                <p className="font-poppins max-w-[90%] font-normal text-slate-200 md:text-xs xl:text-xs 2xl:text-sm">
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
          <div className="w-full overflow-hidden rounded-lg">
            <div className="relative text-center">
              {/* Background Image */}
              <img
                src="/assets/img/card-bg-img-headphone.jpeg"
                alt="Background Image"
                className="h-auto w-full"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 text-white">
                <div className="relative">
                  <div className="absolute left-0 top-0 p-4">
                    <ShareIcon />
                  </div>
                  <div className="absolute right-0 top-0 p-5">
                    <OptionsIcon />
                  </div>
                </div>
                <div className="mx-auto max-w-sm">
                  <div className="font-poppins mt-[55%] flex flex-col items-center p-4 text-center text-white xl:mt-[50%]">
                    <Link
                      href="/playlist-details"
                      className="text-xl font-normal md:text-xs lg:text-xs xl:text-sm 2xl:text-lg"
                    >
                      Vibe Master Mike
                    </Link>
                    <Link
                      href="/playlist-details"
                      className="text-2xl font-medium md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl"
                    >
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
        <div className="expert-text-gradient flex w-full flex-col items-center justify-center rounded-lg text-gray-200 shadow-lg xs:pb-5 xs:pt-5 md:h-full">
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
          <div className="w-full overflow-hidden rounded-lg">
            <div className="relative text-center">
              {/* Background Image */}
              <img
                src="/assets/img/card-bg-img-headphone.jpeg"
                alt="Background Image"
                className="h-auto w-full"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 text-white">
                <div className="relative">
                  <div className="absolute">
                    <div className="absolute left-5 top-5 2xl:left-5 2xl:top-5">
                      <ShareIcon />
                    </div>
                  </div>
                  <div className="absolute right-5 top-5 2xl:right-5 2xl:top-5">
                    <OptionsIcon />
                  </div>
                </div>
                <div className="mx-auto max-w-sm">
                  <div className="font-poppins mt-[10rem] flex h-full flex-col items-center p-4 text-center text-white md:mt-[70%] lg:mt-[65%] xl:mt-[70%]">
                    <p className="text-xl md:text-xl lg:text-sm xl:text-xl 2xl:text-2xl">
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
