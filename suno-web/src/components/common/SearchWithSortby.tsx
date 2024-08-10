'use client';
import { ChangeEvent } from 'react';
import {
  SearchIcon,
  SearchCrossIcon,
  SortByIcon,
  GlobeIcon,
  LikeIcon,
} from '@/components/common/Icons';

type ISearchWithFiltersProps = {
  variant: 'sort' | 'public-like' | 'default';
  searchTerm: string;
  setSearchTerm: (term: string) => void;
};

const SearchWithSortby: React.FC<ISearchWithFiltersProps> = ({
  variant,
  searchTerm,
  setSearchTerm,
}) => {
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="mx-4 mb-4 flex flex-col items-center justify-between md:ml-0 md:h-[40px] md:flex-row">
      <div className="relative mb-4 w-full md:mb-0 md:w-1/2">
        <input
          type="text"
          placeholder="Search Here"
          value={searchTerm}
          onChange={handleInputChange}
          className="font-poppins w-full rounded-lg border border-gray-300 bg-gray-100 py-2 pl-10 pr-8 text-base focus:outline-none"
        />
        <div className="pointer-events-none absolute left-0 top-0 flex h-full items-center pl-3">
          <SearchIcon />
        </div>
        {searchTerm && (
          <div
            className="absolute right-4 top-0 flex h-full cursor-pointer items-center"
            onClick={handleClearSearch}
          >
            <SearchCrossIcon />
          </div>
        )}
      </div>

      {variant === 'sort' && (
        <div className="font-poppins flex items-center space-x-2 text-base text-gray-500">
          <span>
            <SortByIcon />
          </span>
          <span>Sort By</span>
          <select className="rounded-lg border border-gray-300 p-2">
            <option>Latest</option>
            <option>Popular</option>
          </select>
        </div>
      )}

      {variant === 'public-like' && (
        <div className="flex items-center justify-start gap-4">
          <button className="flex items-center gap-1 rounded-lg border border-gray-300 p-2 text-gray-500">
            <GlobeIcon />
            Public
          </button>

          <button className="flex items-center gap-1 rounded-lg border border-gray-300 p-2 text-gray-500">
            <LikeIcon color="#868686" />
            Liked
          </button>
        </div>
      )}

      {variant === 'default' && null}
    </div>
  );
};

export default SearchWithSortby;
