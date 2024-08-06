'use client';
import { LibrarySideBar } from '@/components/common/sidebar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import Card from '@/components/widgets/Card';
import {
  MainWrapper,
  MainContainerWrapper,
  ScrollWrapper,
} from '@/components/wrapper';

const Playlist = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper>
          <SearchWithSortby variant={'sort'} />

          <ScrollWrapper variant={'playlist'}>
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
          </ScrollWrapper>
        </MainContainerWrapper>

        <BottomMusicPlayer />
      </MainWrapper>
    </>
  );
};

export default Playlist;
