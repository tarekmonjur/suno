import SideBar from '@/components/common/SideBar';
import Footer from '@/components/common/BottomMusicPlayer';
import '@/app/(home)/style/style.css';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import Card from '@/components/widgets/Card';
import {
  ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/common/wrappers';

const Followers = () => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv>
          <SearchWithSortby variant={'sort'} />

          <ScrollContainerDiv variant="following">
            <Card variant="follower" />
            <Card variant="followers" />
            <Card variant="follower" />
            <Card variant="follower" />

            <Card variant="follower" />
            <Card variant="followers" />
            <Card variant="follower" />
            <Card variant="follower" />

            <Card variant="follower" />
            <Card variant="followers" />
            <Card variant="follower" />
            <Card variant="follower" />

            <Card variant="follower" />
            <Card variant="followers" />
            <Card variant="follower" />
            <Card variant="follower" />
          </ScrollContainerDiv>
        </MainContainerContentsDiv>

        <Footer />
      </MainContainerDiv>
    </>
  );
};

export default Followers;
