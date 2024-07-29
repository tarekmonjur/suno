import { LibrarySideBar } from '@/components/common/sidebar';
import Footer from '@/components/common/BottomMusicPlayer';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import Card from '@/components/widgets/Card';
import {
  MainWrapper,
  MainContainerWrapper,
  ScrollWrapper,
} from '@/components/wrapper';

const Followers = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper>
          <SearchWithSortby variant={'sort'} />

          <ScrollWrapper variant="following">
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
          </ScrollWrapper>
        </MainContainerWrapper>

        <Footer />
      </MainWrapper>
    </>
  );
};

export default Followers;
