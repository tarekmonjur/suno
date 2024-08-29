import { LibrarySideBar } from '@/components/common/sidebar';
import { MainWrapper } from '@/components/wrapper';
import Followers from './Followers';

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
