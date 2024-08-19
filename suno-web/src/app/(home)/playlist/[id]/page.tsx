import PlaylistDetails from './PlaylistDetails';

export default function Page({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: any;
}) {
  const source = searchParams?.source ?? '';
  return (
    <>
      <div className="mt-[90px] h-[calc(100vh-90px)] w-full bg-[#F5F5F5] pb-[30px]">
        <PlaylistDetails params={{ ...params, source }} />
      </div>
    </>
  );
}
