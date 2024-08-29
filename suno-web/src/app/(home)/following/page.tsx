import { LibrarySideBar } from '@/components/common/sidebar';
import { MainWrapper } from '@/components/wrapper';
import Followings from './Followings';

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
