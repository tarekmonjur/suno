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

const Following = (): React.ReactElement => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv>
          <SearchWithSortby variant={'sort'} />

          <ScrollContainerDiv>
            <SunoCard variant="following" />
            <SunoCard variant="followings" />
            <SunoCard variant="following" />
            <SunoCard variant="following" />

            <SunoCard variant="following" />
            <SunoCard variant="followings" />
            <SunoCard variant="following" />
            <SunoCard variant="following" />

            <SunoCard variant="following" />
            <SunoCard variant="followings" />
            <SunoCard variant="following" />
            <SunoCard variant="following" />

            <SunoCard variant="following" />
            <SunoCard variant="followings" />
            <SunoCard variant="following" />
            <SunoCard variant="following" />
          </ScrollContainerDiv>
        </MainContainerContentsDiv>

        <Footer />
      </MainContainerDiv>
    </>
  );
};

export default Following;
