import { LibrarySideBar } from '@/components/common/sidebar';
import { MainWrapper } from '@/components/wrapper';
import Followings from './Followings';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Following`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

const Following = (): React.ReactElement => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />
        <Followings />
      </MainWrapper>
    </>
  );
};

export default Following;
