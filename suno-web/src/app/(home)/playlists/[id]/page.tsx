import { MainWrapper } from '@/components/wrapper';
import PlaylistDetails from './PlaylistDetails';
import { LibrarySideBar } from '@/components/common/sidebar';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Playlist`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

export default function Page({ params }: { params: { id: string } }) {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />
        <PlaylistDetails params={params} />
      </MainWrapper>
    </>
  );
}
