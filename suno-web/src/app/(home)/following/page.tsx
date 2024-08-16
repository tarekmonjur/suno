import { LibrarySideBar } from '@/components/common/sidebar';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import Card from '@/components/widgets/Card';
import {
  MainWrapper,
  MainContainerWrapper,
  ScrollWrapper,
} from '@/components/wrapper';

const Following = (): React.ReactElement => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper>
          <SearchWithSortby variant={'sort'} />

          <ScrollWrapper variant="following">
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
          </ScrollWrapper>
        </MainContainerWrapper>
      </MainWrapper>
    </>
  );
};

export default Following;
