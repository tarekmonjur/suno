import { HomeWrapper } from '@/components/wrapper';
import { Metadata } from 'next/types';
import SkeletonLoading from '@/components/common/SkeletonLoading';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Song`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

const SongPage = () => {
  return (
    <>
      <HomeWrapper className="mt-[100px] pb-[30px] xs:h-[calc(100vh-100px)] sm:h-[calc(100vh-100px)] md:h-[calc(100vh-100px)]">
        <SkeletonLoading variant="search" />
      </HomeWrapper>
    </>
  );
};

export default SongPage;
