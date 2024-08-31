import { MainWrapper } from '@/components/wrapper';
import SongDetails from './SongDetails';
import { LibrarySideBar } from '@/components/common/sidebar';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Song`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

const SongDetailsPage = ({ params }: { params: { song_id: string } }) => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />
        <SongDetails params={params} />
      </MainWrapper>
    </>
  );
  return;
};

export default SongDetailsPage;
