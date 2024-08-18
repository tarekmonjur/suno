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
      <div className="mt-[90px] w-full bg-[#F5F5F5] pb-[30px]">
        <SongDetails params={{ ...params, source }} />
      </div>
    </>
  );
};

export default SongDetailsPage;
