import SideBar from '@/components/common/SideBar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import '@/app/(home)/style/style.css';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import Card from '@/components/widgets/Card';
import {
  ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/common/wrappers';

const Playlist = () => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv>
          <SearchWithSortby variant={'sort'} />

          <ScrollContainerDiv variant={'playlist'}>
            {/* Create Playlist */}
            <Card variant="add-playlist" />

            {/* Playlist Card */}
            <Card variant="playlist" />
            <Card variant="playlist" />
            <Card variant="playlist" />
            <Card variant="playlist" />
            <Card variant="playlist" />
            <Card variant="playlist" />
            <Card variant="playlist" />
            <Card variant="playlist" />
            <Card variant="playlist" />
            <Card variant="playlist" />
            <Card variant="playlist" />
            <Card variant="playlist" />
            {/* Repeat above block for more cards */}
          </ScrollContainerDiv>
        </MainContainerContentsDiv>

        <BottomMusicPlayer />
      </MainContainerDiv>
    </>
  );
};

export default Playlist;
