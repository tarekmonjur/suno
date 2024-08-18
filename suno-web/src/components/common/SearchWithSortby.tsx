'use client';
import { ChangeEvent, useState } from 'react';
import {
  SearchIcon,
  SearchCrossIcon,
  SortByIcon,
  GlobeIcon,
  LikeIcon,
} from '@/components/common/Icons';
import { BG_GRADIENT } from '@/shared/const';

export interface IFilters {
  search?: string;
  is_public?: boolean;
  is_like?: boolean;
}

type ISearchWithFiltersProps = {
  variant: 'sort' | 'public-like' | 'default';
  onFilter?: (filters: IFilters) => void;
  onSelect?: (selected: any) => void;
};

const SearchWithSortBy: React.FC<ISearchWithFiltersProps> = ({
  variant,
  onFilter,
  onSelect,
}) => {
  const [filter, setFilter] = useState<IFilters>({});

  // Handle Filter
  // #region Filter Handle
  const handleFilter = (filters: IFilters) => {
    const filterData = { ...filter, ...filters };
    setFilter(filterData);
    onFilter && onFilter(filterData);
  };

  // Handle Select Options
  // #region Select Options
  const handleSelect = (event: ChangeEvent<HTMLSelectElement>) => {
    const selected = event.target.value;
    onSelect && onSelect(selected);
  };

  return (
    <div className="mx-4 mb-4 flex flex-col items-center justify-between md:ml-0 md:h-[40px] md:flex-row">
      <div className="relative mb-4 w-full md:mb-0 md:w-1/2">
        <input
          type="text"
          placeholder="Search Here"
          value={filter?.search}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            handleFilter({ search: event.target.value });
          }}
          className="font-poppins w-full rounded-lg border border-gray-300 bg-gray-100 py-2 pl-10 pr-8 text-base focus:outline-none"
        />
        <div className="pointer-events-none absolute left-0 top-0 flex h-full items-center pl-3">
          <SearchIcon />
        </div>
        {filter?.search && (
          <div
            className="absolute right-4 top-0 flex h-full cursor-pointer items-center"
            onClick={() => handleFilter({ search: '' })}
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
          <select
            className="rounded-lg border border-gray-300 p-2"
            onChange={handleSelect}
          >
            <option value="latest">Latest</option>
            <option value="popular">Popular</option>
          </select>
        </div>
      )}

      {variant === 'public-like' && (
        <div className="flex items-center justify-start gap-4">
          <button
            onClick={() => handleFilter({ is_public: !filter?.is_public })}
            className={`${filter?.is_public ? `${BG_GRADIENT} text-white` : 'text-gray-500'} flex items-center gap-1 rounded-lg border border-gray-300 p-2`}
          >
            <GlobeIcon color={filter?.is_public ? '#ffffff' : '#868686'} />
            Public
          </button>

          <button
            onClick={() => handleFilter({ is_like: !filter?.is_like })}
            className={`${filter?.is_like ? `${BG_GRADIENT} text-white` : 'text-gray-500'} flex items-center gap-1 rounded-lg border border-gray-300 p-2 text-gray-500`}
          >
            <LikeIcon color={filter?.is_like ? '#ffffff' : '#868686'} />
            Liked
          </button>
        </div>
      )}

      {variant === 'default' && null}
    </div>
  );
};

export default SearchWithSortBy;
