import { LibrarySideBar } from '@/components/common/sidebar';
import Footer from '@/components/common/BottomMusicPlayer';
import DetailsBanner from '@/components/widgets/DetailsBanner';
import MusicSection from '@/components/common/MusicSection';
import { MainWrapper, MainContainerWrapper } from '@/components/wrapper';

const PlaylistDetails = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper withBanner>
          <DetailsBanner />
          {/* content */}
          <div
            className="xl:scroll-vertical xl:overflow-y-auto xs:overflow-y-hidden"
            style={{ maxHeight: `calc(100vh - 90px - 260px - 90px)` }}
          >
            <div className="xl:ml-[2rem] xl:w-[95%] md:ml-[1rem] xs:ml-0 sm:ml-0 xs:w-[100%] sm:w-[100%] xs:px-1 sm:px-1">
              <MusicSection variant="popular" />
              <MusicSection variant="popular" />
              <MusicSection variant="popular" />
            </div>
          </div>
        </MainContainerWrapper>
        <Footer />
      </MainWrapper>
    </>
  );
};

export default PlaylistDetails;
