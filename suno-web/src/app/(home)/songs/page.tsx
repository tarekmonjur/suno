import { MainWrapper } from '@/components/wrapper';
import { LibrarySideBar } from '@/components/common/sidebar';
import SongsPage from './songs';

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
