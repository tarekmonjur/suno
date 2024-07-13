import SideBar from '@/components/common/SideBar';
import Footer from '@/components/common/BottomMusicPlayer';
import '@/app/(home)/style/style.css';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import SunoCard from '@/components/widgets/SunoCard';
import {
  ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/ui/wrappers';

const Followers = () => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv>
          <SearchWithSortby variant={'sort'} />

          <ScrollContainerDiv>
            <SunoCard variant="follower" />
            <SunoCard variant="followers" />
            <SunoCard variant="follower" />
            <SunoCard variant="follower" />

            <SunoCard variant="follower" />
            <SunoCard variant="followers" />
            <SunoCard variant="follower" />
            <SunoCard variant="follower" />

            <SunoCard variant="follower" />
            <SunoCard variant="followers" />
            <SunoCard variant="follower" />
            <SunoCard variant="follower" />

            <SunoCard variant="follower" />
            <SunoCard variant="followers" />
            <SunoCard variant="follower" />
            <SunoCard variant="follower" />
          </ScrollContainerDiv>
        </MainContainerContentsDiv>

        <Footer />
      </MainContainerDiv>
    </>
  );
};

export default Followers;
