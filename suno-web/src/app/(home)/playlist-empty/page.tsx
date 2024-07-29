import SideBar from '@/components/common/SideBar';
import Footer from '@/components/common/BottomMusicPlayer';
import DetailsBanner from '@/components/widgets/DetailsBanner';
import { LightIcon, SongsIcon } from '@/components/common/Icons';
import {
  // ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/common/wrappers';

const PlaylistEmpty = () => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv withBanner>
          <DetailsBanner />
          {/* content */}
          <div className="w-[95%] xs:w-[100%] sm:w-[100%] md:w-[95%] grid justify-center items-center text-center absolute top-1/2 xs:top-[33rem] sm:top-[70%] md:top-1/2 left-[10%] xs:left-1 sm:left-1 md:left-[10%] translate-y-1/2">
            <p className="text-2xl font-light xs:text-base sm:text-base md:text-lg lg:text-2xl">
              Start your playlist by creating a song or adding <br /> an
              existing song from your Library.
            </p>

            <div className="flex gap-4 justify-center mt-5">
              <button className="bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover text-white px-4 py-2 rounded flex items-center gap-1">
                <LightIcon />
                <span>Create</span>
              </button>

              <button className="bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover text-white px-4 py-2 rounded flex items-center gap-1">
                <SongsIcon />
                <span>Songs</span>
              </button>
            </div>
          </div>
        </MainContainerContentsDiv>
        <Footer />
      </MainContainerDiv>
    </>
  );
};

export default PlaylistEmpty;
