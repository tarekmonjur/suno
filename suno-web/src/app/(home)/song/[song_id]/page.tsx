import { HomeWrapper } from '@/components/wrapper';
import SongDetails from './SongDetails';

const SongDetailsPage = ({
  params,
  searchParams,
}: {
  params: { song_id: string };
  searchParams: any;
}) => {
  const source = searchParams?.source ?? '';
  return (
    <>
      <HomeWrapper className="w-full pb-[30px] xs:h-[calc(100vh-90px)] sm:h-[calc(100vh-90px)] md:h-[calc(100vh-90px)]">
        <SongDetails params={{ ...params, source }} />
      </HomeWrapper>
    </>
  );
};

export default SongDetailsPage;
