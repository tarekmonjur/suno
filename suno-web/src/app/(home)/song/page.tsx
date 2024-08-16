import { HomeWrapper } from '@/components/wrapper';
import SearchSong from './song';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Song`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

const SongPage = () => {
  return (
    <>
      <HomeWrapper className="xs:h-[calc(100vh-90px)] sm:h-[calc(100vh-90px)] md:h-[calc(100vh-90px)]">
        <SearchSong />
      </HomeWrapper>
    </>
  );
};

export default SongPage;
