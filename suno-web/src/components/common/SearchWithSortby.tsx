// import { SearchIcon, CrossIcon, SortByIcon } from '@/components/ui/icons';

// const SearchWithSortby = () => {
//   return (
//     <div className="flex flex-col md:flex-row justify-between items-center mt-4 mb-6 mx-2 md:ml-0">
//       <div className="relative w-full md:w-1/2 mb-4 md:mb-0">
//         <input
//           type="text"
//           placeholder="Search Here"
//           className="w-full text-base font-poppins py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8 pl-10"
//         />
//         <div className="absolute left-0 top-0 h-full flex items-center pl-3 pointer-events-none">
//           <SearchIcon />
//         </div>
//         <div className="absolute right-4 top-0 h-full flex items-center cursor-pointer">
//           <CrossIcon />
//         </div>
//       </div>

//       <div className="text-base text-gray-500 font-poppins flex items-center space-x-2">
//         <span>
//           <SortByIcon />
//         </span>
//         <span>Sort By</span>
//         <select className="p-2 border border-gray-300 rounded-lg">
//           <option>Latest</option>
//           <option>Popular</option>
//         </select>
//       </div>
//     </div>
//   );
// };

// export default SearchWithSortby;
"use client"
import { useState, ChangeEvent } from 'react';
import { SearchIcon, CrossIcon, SortByIcon, PublicIcon, LikedIcons } from '@/components/ui/icons';

type SearchWithFiltersProps = {
  variant: 'sort' | 'public-like';
};

const SearchWithSortBy: React.FC<SearchWithFiltersProps> = ({ variant }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-center mt-4 mb-6 mx-2 md:ml-0 ">
      <div className="relative w-full md:w-1/2 mb-4 md:mb-0">
        <input
          type="text"
          placeholder="Search Here"
          value={searchTerm}
          onChange={handleInputChange}
          className="w-full text-base font-poppins py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8 pl-10 bg-gray-100"
        />
        <div className="absolute left-0 top-0 h-full flex items-center pl-3 pointer-events-none">
          <SearchIcon />
        </div>
        {searchTerm && (
          <div
            className="absolute right-4 top-0 h-full flex items-center cursor-pointer"
            onClick={handleClearSearch}
          >
            <CrossIcon />
          </div>
        )}
      </div>

      {variant === 'sort' && (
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
      )}

      {variant === 'public-like' && (
        <div className="flex items-center space-x-4">
          <div className="text-base text-gray-500 font-poppins flex items-center space-x-2">
            {/* <span>Public</span>
            <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600" /> */}
            <span>
              <PublicIcon />
            </span>
          </div>

          <div className="text-base text-gray-500 font-poppins flex items-center space-x-2">
            {/* <span>Like</span> */}
            <button className="flex items-center space-x-1 text-blue-600">
              <LikedIcons />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchWithSortBy;
