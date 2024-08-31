import { LibrarySideBar } from '@/components/common/sidebar';
import { MainWrapper } from '@/components/wrapper';
import Followers from './Followers';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Follower`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

const FollowersPage = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />
        <Followers />
      </MainWrapper>
    </>
  );
};
export default FollowersPage;
