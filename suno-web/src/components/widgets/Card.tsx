'use client';

import {
  ShareIcon,
  OptionsIcon,
  ProfileAvatarIcon,
  AddFollowerIcon,
  AddPlaylistIcon,
  SubsFollowingsIcon,
} from '@/components/ui/icons';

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
              <img
                src="/assets/img/card-bg-img-headphone.jpeg"
                alt="Background Image"
                className="w-full h-auto"
              />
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
                <h3 className="font-poppins text-2xl xl:text-lg md:text-base 2xl:text-2xl font-medium text-white">
                  Vibe Master Mike
                </h3>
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
                  <div className="absolute">
                    <div className="absolute top-5 left-5 2xl:top-5 2xl:left-5">
                      <ShareIcon />
                    </div>
                  </div>
                  <div className="absolute bottom-32 md:bottom-24 left-32 md:left-[5.5rem] 2xl:left-20">
                    <OptionsIcon />
                  </div>
                </div>
                <div className="max-w-sm mx-auto">
                  <div className="flex flex-col mt-[13rem] xl:mt-[10rem] 2xl:mt-[15rem] items-center text-white h-full p-4 text-center font-poppins ">
                    <h3 className="text-xl xl:text-sm 2xl:text-xl ">
                      Vibe Master Mike
                    </h3>
                    <p className="text-3xl xl:text-xl 2xl:text-3xl ">
                      Late Night Grooves
                    </p>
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
        <div className="flex flex-col items-center justify-center expert-text-gradient rounded-lg shadow-lg w-full h-80 md:h-full text-gray-200">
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
                  <div className="flex flex-col mt-[10rem] xl:mt-[10rem] 2xl:mt-[15rem] items-center text-white h-full p-4 text-center font-poppins ">
                    <p className="text-xl xl:text-xl 2xl:text-3xl ">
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
