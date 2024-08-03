'use client';
import React, { useState } from 'react';
import { CiSearch } from 'react-icons/ci';
import { HiMiniXMark } from 'react-icons/hi2';

export default function SearchSongs({ className }: { className?: string }) {
  const [search, setSearch] = useState('');
  const handleClearSearch = () => {
    if (search) {
      setSearch('');
    }
  };
  const handleInputOnChange = (e: any) => {
    setSearch(e.target?.value);
  };

  return (
    <>
      <div
        className={`m:max-w-[100%] mb-3 flex h-[60px] max-h-[60px] w-full items-center justify-center rounded-xl border border-[#C4C4C4] bg-[#F5F5F5] xs:max-w-[90%] md:max-w-[80%] lg:max-w-[50%] xl:max-w-[55%] 2xl:max-w-[60%] ${className}`}
      >
        <div className="z-40 mx-4 flex h-full max-h-6 w-full items-center gap-2">
          <CiSearch className="min-h-[24px] min-w-[24px]" color="black" />
          <input
            type="text"
            placeholder="Search for your favourite music(eg: A relaxing Song)"
            className="w-full bg-transparent text-[#4D4D4D] outline-none placeholder:text-[#4D4D4D]"
            value={search}
            onChange={handleInputOnChange}
          />
          <button className="block outline-none" onClick={handleClearSearch}>
            <HiMiniXMark className="min-h-[24px] min-w-[24px]" color="black" />
          </button>
        </div>
      </div>
    </>
  );
}
