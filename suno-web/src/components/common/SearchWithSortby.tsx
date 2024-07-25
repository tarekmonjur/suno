// 'use client';
// import { useState, ChangeEvent } from 'react';
// import {
//   SearchIcon,
//   CrossIcon,
//   SortByIcon,
//   PublicIcon,
//   LikedIcons,
// } from '@/components/ui/icons';

// type ISearchWithFiltersProps = {
//   variant: 'sort' | 'public-like';
// };

// const SearchWithSortBy: React.FC<ISearchWithFiltersProps> = ({ variant }) => {
//   const [searchTerm, setSearchTerm] = useState<string>('');

//   const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
//     setSearchTerm(event.target.value);
//   };

//   const handleClearSearch = () => {
//     setSearchTerm('');
//   };

//   return (
//     <div className="flex flex-col md:flex-row justify-between items-center mt-4 mb-2 mx-2 md:ml-0 md:h-[40px] md:mt-[80px] md:mb-[10px]">
//       <div className="relative w-full md:w-1/2 mb-4 md:mb-0">
//         <input
//           type="text"
//           placeholder="Search Here"
//           value={searchTerm}
//           onChange={handleInputChange}
//           className="w-full text-base font-poppins py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8 pl-10 bg-gray-100"
//         />
//         <div className="absolute left-0 top-0 h-full flex items-center pl-3 pointer-events-none">
//           <SearchIcon />
//         </div>
//         {searchTerm && (
//           <div
//             className="absolute right-4 top-0 h-full flex items-center cursor-pointer"
//             onClick={handleClearSearch}
//           >
//             <CrossIcon />
//           </div>
//         )}
//       </div>

//       {variant === 'sort' && (
//         <div className="text-base text-gray-500 font-poppins flex items-center space-x-2">
//           <span>
//             <SortByIcon />
//           </span>
//           <span>Sort By</span>
//           <select className="p-2 border border-gray-300 rounded-lg">
//             <option>Latest</option>
//             <option>Popular</option>
//           </select>
//         </div>
//       )}

//       {variant === 'public-like' && (
//         <div className="flex items-center space-x-4">
//           <div className="text-base text-gray-500 font-poppins">
//             {/* <span>Public</span>
//             <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600" /> */}
//             <span>
//               <PublicIcon />
//             </span>
//           </div>

//           <div className="text-base text-gray-500 font-poppins">
//             {/* <span>Like</span> */}
//             <button className="flex items-center space-x-1 text-blue-600">
//               <LikedIcons />
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SearchWithSortBy;


'use client';
import { useState, ChangeEvent } from 'react';
import {
  SearchIcon,
  CrossIcon,
  SortByIcon,
  PublicIcon,
  LikedIcons,
} from '@/components/ui/icons';

type ISearchWithFiltersProps = {
  variant: 'sort' | 'public-like' | 'default';
};

const SearchWithSortBy: React.FC<ISearchWithFiltersProps> = ({ variant }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isLiked, setIsLiked] = useState<Boolean>(false)
  const [isPlublic, setIsPublic] = useState<Boolean>(false)

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  const handlePublic = () => {
    setIsPublic(!isPlublic)
  }
  return (
    <div className="flex flex-col md:flex-row sm:flex-row max-sm:flex-row justify-between items-center mt-4 mb-2 mx-2 md:ml-0 md:h-[40px] md:mt-[80px] md:mb-[10px] sm:w-[100%] max-sm:w-[95%]">
      <div className="relative w-full md:w-1/2 mb-4 md:mb-0">
        <input
          type="text"
          placeholder="Search Here"
          value={searchTerm}
          onChange={handleInputChange}
          className="w-full text-base font-poppins py-2 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8 pl-10 bg-gray-100 md:w-full sm:w-[88%] min-sm:w-[88%] outline-none "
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
          <div className="text-base text-gray-500 font-poppins">
            <button onClick={handlePublic} className='flex items-center space-x-1 text-blue-600'>
              <PublicIcon  />
            </button>
          </div>

          <div className="text-base text-gray-500 font-poppins">
            <button onClick={handleLike} className="flex items-center space-x-1 text-blue-600">
              <LikedIcons  />
            </button>
          </div>
        </div>
      )}

      {variant === 'default' && null}
    </div>
  );
};

export default SearchWithSortBy;
