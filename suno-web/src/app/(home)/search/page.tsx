import { HomeWrapper } from '@/components/wrapper';
import Search from './search';

const SearchPage = () => {
  return (
    <>
      <HomeWrapper className="xs:h-[calc(100vh-100px)] sm:h-[calc(100vh-100px)] md:h-[calc(100vh-100px)]">
        <Search />
      </HomeWrapper>
    </>
  );
};

export default SearchPage;
