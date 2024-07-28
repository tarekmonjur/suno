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

const Following = (): React.ReactElement => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv>
          <SearchWithSortby variant={'sort'} />

          <ScrollContainerDiv variant="following">
            <Card variant="following" />
            <Card variant="followings" />
            <Card variant="following" />
            <Card variant="following" />

            <Card variant="following" />
            <Card variant="followings" />
            <Card variant="following" />
            <Card variant="following" />

            <Card variant="following" />
            <Card variant="followings" />
            <Card variant="following" />
            <Card variant="following" />

            <Card variant="following" />
            <Card variant="followings" />
            <Card variant="following" />
            <Card variant="following" />
          </ScrollContainerDiv>
        </MainContainerContentsDiv>

        <Footer />
      </MainContainerDiv>
    </>
  );
};

export default Following;
