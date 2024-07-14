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
    // #region FOLLOER VARIANT
    case 'FOLLOWER':
    case 'FOLLOWERS':
      return (
        <div className="flex justify-center">
          <div className="w-full md:w-64 rounded-lg overflow-hidden">
            <div className="relative text-center">
              {/* Background Image */}
              <img
                src="/assets/img/card-bg-img-headphone.jpeg"
                alt="Background Image"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black bg-opacity-50 w-full h-full md:w-64 md:h-64">
                <div className="flex items-center justify-center relative text-center">
                  <div className="w-9 h-9 rounded bg-gray-100 border-2 rounded-lg border-white absolute bottom-10 md:bottom-2 right-28 md:right-20 text-center">
                    <div className="absolute bottom-1.5 left-2 text-black">
                      <AddFollowerIcon />
                    </div>
                  </div>
                  <div className="absolute bottom-14 left-32 md:bottom-5 md:left-24">
                    <OptionsIcon />
                  </div>
                </div>
                {/* Profile icon */}
                <div className="flex items-center justify-center relative text-center">
                  <img
                    src="/assets/img/profile.jpeg"
                    className="border border-white w-16 h-16 rounded-lg"
                  />
                  <div className="absolute">
                    <ProfileAvatarIcon />
                  </div>
                </div>
                {/* Expert and other texts */}
                <p>
                  <span className="mt-2 expert-text-gradient text-white w-[57px] h-[18px] border-none rounded px-2 py-[3px] font-poppins text-xs font-medium">
                    Expert
                  </span>
                  <span className="mt-2 expert-text-gradient text-white w-[57px] h-[18px] border-none rounded px-2 py-[3px] font-poppins text-xs font-medium">
                    3327
                  </span>
                </p>
                <h3 className="font-poppins text-xl font-medium text-white">
                  Vibe Master Mike
                </h3>
                <p className="font-poppins text-xs font-normal text-white">
                  A music enthusiast and songwriter blending rock and electronic
                  genres.
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    // #region FOLLOWING VARIANT
    case 'FOLLOWING':
    case 'FOLLOWINGS':
      return (
        <div className="flex justify-center">
          <div className="w-full md:w-64 rounded-lg overflow-hidden">
            <div className="relative text-center">
              {/* Background Image */}
              <img
                src="/assets/img/card-bg-img-headphone.jpeg"
                alt="Background Image"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black bg-opacity-50 w-full h-full md:w-64 md:h-64">
                <div className="flex items-center justify-center relative text-center">
                  <div className="w-9 h-9 rounded bg-gray-100 border-2 rounded-lg border-white absolute bottom-10 md:bottom-2 right-28 md:right-20 text-center">
                    <div className="absolute bottom-1.5 left-2 text-black">
                      <SubsFollowingsIcon />
                    </div>
                  </div>
                  <div className="absolute bottom-14 left-32 md:bottom-5 md:left-24">
                    <OptionsIcon />
                  </div>
                </div>
                {/* Profile icon */}
                <div className="flex items-center justify-center relative text-center">
                  <img
                    src="/assets/img/profile.jpeg"
                    className="border border-white w-16 h-16 rounded-lg"
                  />
                  <div className="absolute">
                    <ProfileAvatarIcon />
                  </div>
                </div>
                {/* Expert and other texts */}
                <p>
                  <span className="mt-2 expert-text-gradient text-white w-[57px] h-[18px] border-none rounded px-2 py-[3px] font-poppins text-xs font-medium">
                    Expert
                  </span>
                  <span className="mt-2 expert-text-gradient text-white w-[57px] h-[18px] border-none rounded px-2 py-[3px] font-poppins text-xs font-medium">
                    3327
                  </span>
                </p>
                <h3 className="font-poppins text-xl font-medium text-white">
                  Vibe Master Mike
                </h3>
                <p className="font-poppins text-xs font-normal text-white">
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
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black bg-opacity-50">
                <div className="flex items-center justify-center relative text-center">
                  <div className="absolute bottom-20 right-36 md:right-28 text-center">
                    <div className="absolute bottom-12 md:bottom-1.5 left-0 text-white">
                      <ShareIcon />
                    </div>
                  </div>
                  <div className="absolute bottom-32 md:bottom-24 left-32 md:left-[5.5rem]">
                    <OptionsIcon />
                  </div>
                </div>
                {/* Expert and other texts */}
                <div className="bottom-6 absolute">
                  <h3 className="font-poppins text-lg">Vibe Master Mike</h3>
                  <p className="font-poppins text-2xl text-white text-center">
                    Late Night Grooves
                  </p>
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

    // #region DEFAULT VARIANT
    default:
      return <></>;
  }
};

export default Card;
