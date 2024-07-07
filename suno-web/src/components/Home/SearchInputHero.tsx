'use client'
import React, {useEffect, useState} from 'react'
import { CiSearch } from 'react-icons/ci'
import { HiMiniXMark } from 'react-icons/hi2'

export default function SearchInputHero() {
    const [universalSearchData, setUniversalSearchData] = useState<Array<any>>([""])
    const [search, setSearch] = useState("")
    const handleClearSearch = () => {
           if (search) {
            setSearch("")
           }
    }
    const handleInputOnChange = (e:any) => {
        setSearch(e.target?.value)
    }

    
  return (
    <>
    <div id='hero-input-div' 
            className='max-w-[700px] max-h-[60px] w-full flex justify-center items-center rounded-xl h-[60px] bg-[#F5F5F5] border border-[#C4C4C4]
            sm:mt-[35px]
            '>
          <div className='flex items-center max-w-[664px] max-h-6 w-full h-full mx-4 gap-2 z-50'>
            <CiSearch className='min-w-[24px] min-h-[24px]' color="black"/>
            <input type="text"
                  placeholder='Search for your favourite music(eg: A relaxing Song)'
                  className='placeholder:text-[#4D4D4D] w-full bg-transparent outline-none text-[#4D4D4D]'
                  value={search}
                  onChange={handleInputOnChange}
            /> 
            <button className='block outline-none' onClick={handleClearSearch}>
            <HiMiniXMark className='min-w-[24px] min-h-[24px]' color='black'/>
            </button>
          </div>
        </div>
        {/*
        show the search data you get from api the state is universalSearchData

        {universalSearchData && 
          <div className='bg-red-200 absolute'>
            {}
          </div>} */}
    </>
  )
}
