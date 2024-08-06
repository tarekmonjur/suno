import { LibrarySideBar } from '@/components/common/sidebar';
import Footer from '@/components/common/BottomMusicPlayer';
import DetailsBanner from '@/components/widgets/DetailsBanner';
import { MainWrapper, MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';

const PlaylistDetails = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper withBanner>
          <DetailsBanner />
          {/* content */}
          <div
            className="xl:scroll-vertical xs:overflow-y-hidden xl:overflow-y-auto"
            style={{ maxHeight: `calc(100vh - 90px - 260px - 90px)` }}
          >
            <div className="xs:ml-0 xs:w-[100%] xs:px-1 sm:ml-0 sm:w-[100%] sm:px-1 md:ml-[1rem] xl:ml-[2rem] xl:w-[95%]">
              <SongCard variant="playlist" isEdit isOption />
              <SongCard variant="playlist" isEdit isOption />
              <SongCard variant="playlist" isEdit isOption />
              <SongCard variant="playlist" isEdit isOption />
              <SongCard variant="playlist" isEdit isOption />
              <SongCard variant="playlist" isEdit isOption />
              <SongCard variant="playlist" isEdit isOption />
            </div>
          </div>
        </MainContainerWrapper>
        <Footer />
      </MainWrapper>
    </>
  );
};

export default PlaylistDetails;
