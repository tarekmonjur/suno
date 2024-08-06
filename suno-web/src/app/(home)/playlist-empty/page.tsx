import { LibrarySideBar } from '@/components/common/sidebar';
import Footer from '@/components/common/BottomMusicPlayer';
import DetailsBanner from '@/components/widgets/DetailsBanner';
import { LightIcon, SongsIcon } from '@/components/common/Icons';
import { MainWrapper, MainContainerWrapper } from '@/components/wrapper';

const PlaylistEmpty = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper withBanner>
          <DetailsBanner />
          {/* content */}
          <div className="absolute left-[10%] top-1/2 grid w-[95%] translate-y-1/2 items-center justify-center text-center xs:left-1 xs:top-[33rem] xs:w-[100%] sm:left-1 sm:top-[70%] sm:w-[100%] md:left-[10%] md:top-1/2 md:w-[95%]">
            <p className="text-2xl font-light xs:text-base sm:text-base md:text-lg lg:text-2xl">
              Start your playlist by creating a song or adding <br /> an
              existing song from your Library.
            </p>

            <div className="mt-5 flex justify-center gap-4">
              <button className="flex items-center gap-1 rounded bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-4 py-2 text-white">
                <LightIcon />
                <span>Create</span>
              </button>

              <button className="flex items-center gap-1 rounded bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-4 py-2 text-white">
                <SongsIcon />
                <span>Songs</span>
              </button>
            </div>
          </div>
        </MainContainerWrapper>
        <Footer />
      </MainWrapper>
    </>
  );
};

export default PlaylistEmpty;
