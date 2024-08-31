import { MainWrapper } from '@/components/wrapper';
import { LibrarySideBar } from '@/components/common/sidebar';
import SongsPage from './songs';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Songs`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

const Songs = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />
        <SongsPage />
      </MainWrapper>
    </>
  );
};

export default Songs;
