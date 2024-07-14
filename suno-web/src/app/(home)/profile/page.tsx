import SideBar from '@/components/common/SideBar';
import Footer from '@/components/common/BottomMusicPlayer';
import Banner from '@/components/widgets/Banner';
// import Card from '@/components/widgets/Card';
import {
  ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/ui/wrappers';

const Profile = () => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv>
          <Banner />

          <ScrollContainerDiv>
            {/* content */}
            <h3>Playlists</h3>
          </ScrollContainerDiv>
        </MainContainerContentsDiv>
        <Footer />
      </MainContainerDiv>
    </>
  );
};

export default Profile;
