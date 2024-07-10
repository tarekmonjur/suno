import { SearchIcon, CrossIcon, SortByIcon } from '@/components/ui/icons';

const SearchWithSortby = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center mt-4 mb-6 mx-2 md:ml-0">
      <div className="relative w-full md:w-1/2 mb-4 md:mb-0">
        <input
          type="text"
          placeholder="Search Here"
          className="w-full text-base font-poppins py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8 pl-10"
        />
        <div className="absolute left-0 top-0 h-full flex items-center pl-3 pointer-events-none">
          <SearchIcon />
        </div>
        <div className="absolute right-4 top-0 h-full flex items-center cursor-pointer">
          <CrossIcon />
        </div>
      </div>

      <div className="text-base text-gray-500 font-poppins flex items-center space-x-2">
        <span>
          <SortByIcon />
        </span>
        <span>Sort By</span>
        <select className="p-2 border border-gray-300 rounded-lg">
          <option>Latest</option>
          <option>Popular</option>
        </select>
      </div>
    </div>
  );
};

export default SearchWithSortby;
