import React from 'react'

export default function AuthCard() {
  return (
    <div
          className="md:w-1/2 p-8
          min-h-[600px]
          md:max-h-[602px] md:max-w-[490px]
          md:flex 
          lg:flex-col items-center 
          lg:justify-between
          bg-gradient-to-r from-[#E2335E] via-purple-500 to-[#3E41F1] text-white
         rounded-lg
          
         "
        >
          <div className="flex flex-col justify-between h-full">
            <div className="h-[70%] flex justify-end items-center flex-col">
              <svg
                width="146"
                height="125"
                viewBox="0 0 146 125"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M44.3194 114.827C31.651 129.133 10.1956 129.076 4.20367 110.009C3.03054 106.276 2.09257 102.438 1.40271 98.5212C-1.41401 82.5294 0.0316297 65.954 5.55683 50.8902C11.082 35.8268 20.4386 22.9518 32.4434 13.8933C44.4483 4.83491 58.5622 -6.98432e-07 73.0002 0C87.4381 6.98432e-07 101.552 4.83491 113.557 13.8933C125.562 22.9518 134.918 35.8268 140.443 50.8907C145.968 65.954 147.414 82.5294 144.597 98.5212C143.908 102.438 142.97 106.276 141.796 110.009C135.804 129.076 114.349 129.133 101.681 114.827L82.125 92.743C80.2567 90.6331 80.4497 87.1535 80.9652 84.2272C81.2782 82.4484 81.1175 80.6044 80.5027 78.9286C79.888 77.2527 78.8474 75.8203 77.5119 74.8128C76.1764 73.8053 74.6063 73.2672 73.0002 73.2672C71.394 73.2672 69.8239 73.8053 68.4884 74.8128C67.1525 75.8203 66.1119 77.2527 65.4971 78.9286C64.8824 80.6044 64.7216 82.4484 65.0352 84.2272C65.5506 87.1535 65.7432 90.6331 63.8749 92.743L44.3194 114.827Z"
                  fill="white"
                />
              </svg>

              <p className="mt-5 text-5xl font-medium font-[Poppins]">
                Logo Name
              </p>
            </div>

            <div className="h-[30%]">
              <p
                className="max-h-20 px-1 text-sm text-center relative top-20 font-[200] font-[Poppins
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
