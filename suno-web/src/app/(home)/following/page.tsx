import SideBar from '@/components/common/SideBar';
import Footer from '@/components/common/Footer';
import '@/app/(home)/style/style.css';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import SunoCard from '@/components/widgets/SunoCard';

const Following = (): React.ReactElement => {
  return (
    <>
      <div className="flex fixed md:fixed left-0 right-0 top-20 md:h-screen md:flex-grow flex-col md:flex-row bg-gray-100 md:max-w-[2100px] min-h-screen">
        <SideBar />

        <main className="w-full md:w-3/4 float-none md:float-right p-4 md:p-0">
          <SearchWithSortby variant='sort' />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <SunoCard type="following" />
            <SunoCard type="followings" />
            <SunoCard type="following" />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Following;
