import { HomeWrapper } from '@/components/wrapper';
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
      <HomeWrapper className="w-full pb-[30px] xs:h-[calc(100vh-90px)] sm:h-[calc(100vh-90px)] md:h-[calc(100vh-90px)]">
        <PlaylistDetails params={{ ...params, source }} />
      </HomeWrapper>
    </>
  );
}
