import React from 'react'

export default function AuthCard() {
  return (
    <div
          className="md:w-1/2 p-8
          lg:min-h-[600px]
          md:max-h-[602px] md:max-w-[490px]
          md:flex 
          
          
          bg-gradient-to-r from-[#E2335E] via-purple-500 to-[#3E41F1] text-white
         rounded-lg
          
         "
        >
          <div className="flex flex-col h-full sm:h-2/3 mi-h-[400px]">
            <div className="sm:h-2/3  
            lg:min-h-[400px]
            md:min-h-[115%]
            sm:min-h-[400px]
           flex justify-end items-center flex-col
           sm:justify-center
           sm:relative sm:top-5
           ">
              <img src="logo.png" alt="" />
              <p className="mt-5 text-3xl md:text-5xl font-medium font-[Poppins]">
                Logo Name
              </p>
            </div>

            <div className="h-1/3 min-h-[35%] hidden sm:flex items-end">
              <p
                className="max-h-20 text-sm text-center  font-[200]
]"
              >
                Discover, stream, and create music. Join our community, explore
                new tracks, and download our app for seamless, on-the-go
                enjoyment!
              </p>
            </div>
          </div>
        </div>
  )
}
