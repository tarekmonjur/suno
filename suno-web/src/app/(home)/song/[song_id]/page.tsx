import SongDetails from './SongDetails';

const SongDetailsPage = ({
  params,
  searchParams,
}: {
  params: { song_id: string };
  searchParams: any;
}) => {
  const source = searchParams?.source ?? '';
  return <SongDetails params={{ ...params, source }} />;
};

export default SongDetailsPage;
