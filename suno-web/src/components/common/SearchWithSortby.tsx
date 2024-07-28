'use client';

import { useState, ChangeEvent } from 'react';
import {
  SearchIcon,
  SearchCrossIcon,
  SortByIcon,
} from '@/components/ui/icons';
import { GlobeIcon, LikeIcon } from '@/components/common';

type ISearchWithFiltersProps = {
  variant: 'sort' | 'public-like' | 'default';
};

const SearchWithSortBy: React.FC<ISearchWithFiltersProps> = ({ variant }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-center mb-4 mx-4 md:ml-0 md:h-[40px]">
      <div className="relative w-full md:w-1/2 mb-4 md:mb-0">
        <input
          type="text"
          placeholder="Search Here"
          value={searchTerm}
          onChange={handleInputChange}
          className="w-full text-base font-poppins py-2 border border-gray-300 rounded-lg focus:outline-none pr-8 pl-10 bg-gray-100"
        />
        <div className="absolute left-0 top-0 h-full flex items-center pl-3 pointer-events-none">
          <SearchIcon />
        </div>
        {searchTerm && (
          <div
            className="absolute right-4 top-0 h-full flex items-center cursor-pointer"
            onClick={handleClearSearch}
          >
            <SearchCrossIcon />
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
        <div className="flex items-center justify-start gap-4">
          <button className="flex items-center border-gray-300 border rounded-lg text-gray-500 p-2 gap-1">
            <GlobeIcon />
            Public
          </button>

          <button className="flex items-center border-gray-300 border rounded-lg text-gray-500 p-2 gap-1">
            <LikeIcon color='#868686' />
            Liked
          </button>
        </div>
      )}

      {variant === 'default' && null}
    </div>
  );
};

export default SearchWithSortBy;
