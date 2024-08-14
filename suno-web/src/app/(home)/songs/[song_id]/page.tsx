import { MainWrapper } from '@/components/wrapper';
import SongDetails from './SongDetails';
import { LibrarySideBar } from '@/components/common/sidebar';
import { MusicPlayer } from '@/components/player';

const SongDetailsPage = ({ params }: { params: { song_id: string } }) => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />
        <SongDetails params={params} />
        <MusicPlayer />
      </MainWrapper>
    </>
  );
  return;
};

export default SongDetailsPage;
