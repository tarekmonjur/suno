import { MainWrapper } from '@/components/wrapper';
import PlaylistDetails from './PlaylistDetails';
import { LibrarySideBar } from '@/components/common/sidebar';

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
