import SideBar from '@/components/common/SideBar';
import Footer from '@/components/common/BottomMusicPlayer';
import DetailsBanner from '@/components/widgets/DetailsBanner';
import MusicSection from '@/components/common/MusicSection';
import {
  // ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/common/wrappers';

const PlaylistDetails = () => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv variant="with-banner">
          <DetailsBanner />
          {/* content */}
          <div
            className="scroll-vertical overflow-y-auto"
            style={{ maxHeight: `calc(100vh - 90px - 260px - 90px)` }}
          >
            <div className="ml-[2rem] w-[95%]">
              <MusicSection variant="popular" />
              <MusicSection variant="popular" />
              <MusicSection variant="popular" />
            </div>
          </div>
        </MainContainerContentsDiv>
        <Footer />
      </MainContainerDiv>
    </>
  );
};

export default PlaylistDetails;
