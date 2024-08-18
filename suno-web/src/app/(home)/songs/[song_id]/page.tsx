import { MainWrapper } from '@/components/wrapper';
import SongDetails from './SongDetails';
import { LibrarySideBar } from '@/components/common/sidebar';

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
