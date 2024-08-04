import { SettingsSideBar } from '@/components/common/sidebar';
import Footer from '@/components/common/BottomMusicPlayer';
import Banner from '@/components/widgets/Banner';
import Card from '@/components/widgets/Card';
import { SortByIcon } from '@/components/common/Icons';
import { MainWrapper, MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';

const Profile = () => {
  return (
    <>
      <MainWrapper>
        <SettingsSideBar />

        <MainContainerWrapper withBanner>
          <Banner />
          {/* content */}
          <div
            className="scroll-vertical overflow-y-auto md:ml-[2rem]"
            style={{ maxHeight: `calc(100vh - 90px - 260px - 90px)` }}
          >
            <div className="mb-3 ml-[2rem] mt-8 flex w-[95%] justify-between xs:ml-[0.5rem] sm:ml-[0.5rem] md:ml-[0.5rem]">
              <h3 className="text-3xl font-medium">Playlists</h3>
              <div className="flex items-center gap-1">
                <p className="text-sm font-normal">Show More</p>
                <svg
                  width="16"
                  height="17"
                  viewBox="0 0 16 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.66699 8.49996C1.66699 5.5144 1.66699 4.02162 2.59449 3.09412C3.52199 2.16663 5.01477 2.16663 8.00033 2.16663C10.9859 2.16663 12.4787 2.16663 13.4062 3.09412C14.3337 4.02162 14.3337 5.5144 14.3337 8.49996C14.3337 11.4855 14.3337 12.9783 13.4062 13.9058C12.4787 14.8333 10.9859 14.8333 8.00033 14.8333C5.01477 14.8333 3.52199 14.8333 2.59449 13.9058C1.66699 12.9783 1.66699 11.4855 1.66699 8.49996Z"
                    fill="#D7D4D4"
                  />
                  <path
                    d="M7.99967 5.83337V11.1667M10.6663 8.50004H5.33301"
                    stroke="black"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="ml-[2rem] grid w-[95%] grid-cols-1 gap-6 xs:ml-[0.5rem] sm:ml-[0.5rem] sm:grid-cols-2 md:ml-[0.5rem] md:mr-2 md:grid-cols-2 lg:grid-cols-4">
              {/* Playlist Card */}
              <Card variant="profile-playlist" />
              <Card variant="profile-playlist" />
              <Card variant="profile-playlist" />
              <Card variant="profile-playlist" />
            </div>

            <div className="ml-[2rem] w-[95%] xs:ml-[0.5rem] sm:ml-[0.5rem] md:ml-[0.5rem]">
              <div className="mb-3 mt-8 flex justify-between">
                <h3 className="text-3xl font-medium">Songs</h3>
                <div className="font-poppins flex items-center space-x-2 text-base text-gray-500">
                  <span>
                    <SortByIcon />
                  </span>
                  <span>Sort By</span>
                  <select className="rounded-lg border border-gray-300 p-2">
                    <option>Latest</option>
                    <option>Most Popular</option>
                    <option>Favourites</option>
                    <option>Name (A-Z)</option>
                  </select>
                </div>
              </div>

              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
            </div>
          </div>
        </MainContainerWrapper>
        <Footer />
      </MainWrapper>
    </>
  );
};

export default Profile;
