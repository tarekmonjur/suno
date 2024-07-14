import * as React from "react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carouselTwo"

export function RadioCarousel() {
  return (
    <Carousel className="w-full bg-red-300 justify-center">
      <CarouselContent className="">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="w-full">
            <div className="flex flex-col gap-4 bg-cyan-300">
            <RadioCard/>
            <RadioCard/>
            <RadioCard/>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}

function RadioCard(){
    return (
        <div className="flex w-[90%] bg-red-300">
            <div className="">
                <img src="card-1.png" className="w-[40px] h-[40px]" alt="" />
            </div>
            <div className="">
                <h1 className="inline">
                    hello world
                </h1>
                <span>
                    <button className="inline">hello</button>
                </span>
            </div>

        </div>
    )
}


function OnlyForDesktop(){
    return (
        <div className="p-6 max-w-[680px] lg:max-h-[120px] h-full rounded bg-white flex justify-between flex-col md:flex-row w-full">
            <section className="flex gap-4">
            <div className='bg-gradient-to-r from-gray-500 to-gray-500 relative md:max-w-[120px] lg:max-h-[88px] h-[177px] sm:h-full w-full rounded'>
                <img src={"card-1.png"} className="object-cover mix-blend-overlay
                lg:max-w-[120px] lg:max-h-[88px] h-full w-full rounded" alt="" />
                <span className="absolute bottom-2 left-[24%] bg-red-300 flex items-center gap-1">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_751_841)">
                        <path d="M8.00016 14.6667C11.6821 14.6667 14.6668 11.682 14.6668 8.00007C14.6668 4.31817 11.6821 1.3334 8.00016 1.3334C4.31826 1.3334 1.3335 4.31817 1.3335 8.00007C1.3335 11.682 4.31826 14.6667 8.00016 14.6667Z" stroke="white" stroke-width="1.5"/>
                        <path d="M8 5.33339V8.00006L9.33333 9.33339" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_751_841">
                        <rect width="16" height="16" fill="white"/>
                        </clipPath>
                        </defs>
                    </svg>
                    <p>
                        03:09
                    </p>
                </span>
            </div>
            <div className="flex flex-col">
                <span className="flex bg-red-500 justify-between">
                    <h2 className="text-[#232323] text-[22px]">
                    Whispers in the Wind
                    </h2>
                    <div className="flex gap-3">
                    <button className="lg:flex items-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 12.5001C2 11.3955 2.89543 10.5001 4 10.5001C5.65685 10.5001 7 11.8432 7 13.5001L7 17.5001C7 19.157 5.65685 20.5001 4 20.5001C2.89543 20.5001 2 19.6047 2 18.5001L2 12.5001Z" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M15.4787 7.80632L15.2124 8.6664C14.9942 9.37117 14.8851 9.72355 14.969 10.0019C15.0369 10.227 15.1859 10.4211 15.389 10.5488C15.64 10.7066 16.0197 10.7066 16.7791 10.7066L17.1831 10.7066C19.7532 10.7066 21.0382 10.7066 21.6452 11.4674C21.7145 11.5543 21.7762 11.6468 21.8296 11.7438C22.2965 12.5922 21.7657 13.7352 20.704 16.0212C19.7297 18.119 19.2425 19.1679 18.338 19.7853C18.2505 19.845 18.1605 19.9014 18.0683 19.9542C17.116 20.5001 15.9362 20.5001 13.5764 20.5001L13.0646 20.5001C10.2057 20.5001 8.77628 20.5001 7.88814 19.6396C7 18.779 7 17.394 7 14.624L7 13.6504C7 12.1947 7 11.4669 7.25834 10.8007C7.51668 10.1345 8.01135 9.5867 9.00069 8.49118L13.0921 3.96062C13.1947 3.847 13.246 3.79018 13.2913 3.75081C13.7135 3.38334 14.3652 3.4247 14.7344 3.84241C14.774 3.88716 14.8172 3.94997 14.9036 4.0756C15.0388 4.27211 15.1064 4.37037 15.1654 4.46771C15.6928 5.33919 15.8524 6.37442 15.6108 7.35721C15.5838 7.46698 15.5488 7.58016 15.4787 7.80632Z" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>

                    </button>

                    <button className="lg:flex items-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.1002 3.00006C7.45057 3.00663 5.53942 3.09623 4.31806 4.3176C3 5.63565 3 7.75704 3 11.9998C3 16.2426 3 18.364 4.31806 19.682C5.63611 21.0001 7.7575 21.0001 12.0003 21.0001C16.243 21.0001 18.3644 21.0001 19.6825 19.682C20.9038 18.4607 20.9934 16.5495 21 12.8999" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M20.9995 6.02511L20 6.02258C16.2634 6.01313 14.3951 6.0084 13.0817 6.95247C12.6452 7.2662 12.2622 7.64826 11.9474 8.08394C11 9.39497 11 11.2633 11 14.9999M20.9995 6.02511C21.0062 5.86248 20.9481 5.69887 20.8251 5.55315C20.0599 4.64668 18.0711 2.99982 18.0711 2.99982M20.9995 6.02511C20.9934 6.17093 20.9352 6.31597 20.8249 6.44663C20.0596 7.35292 18.0711 8.99982 18.0711 8.99982" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>

                    </button>
                    </div>
                </span>
                <p className="text-[#868686] text-sm">
                bossa nova, uk drill, electric piano, male singer
                </p>

                <span className="flex">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_760_651)">
                    <path d="M4.38505 10.3212C3.44187 10.8828 0.968909 12.0295 2.47511 13.4645C3.21088 14.1655 4.03033 14.6668 5.06058 14.6668H10.9394C11.9697 14.6668 12.7891 14.1655 13.5249 13.4645C15.0311 12.0295 12.5581 10.8828 11.6149 10.3212C9.4032 9.00419 6.5968 9.00419 4.38505 10.3212Z" stroke="#232323" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M11 4.33344C11 5.99029 9.65687 7.33344 8 7.33344C6.34315 7.33344 5 5.99029 5 4.33344C5 2.67658 6.34315 1.33344 8 1.33344C9.65687 1.33344 11 2.67658 11 4.33344Z" stroke="#232323" stroke-width="1.5"/>
                    </g>
                    <defs>
                    <clipPath id="clip0_760_651">
                    <rect width="16" height="16" fill="white"/>
                    </clipPath>
                    </defs>
                    </svg>
                    <p className="text-[#232323] font-normal text-sm">VibeMaster Mike</p>
                </span>
            </div>
            </section>
            <div className="flex justify-between items-center relative bg-pink-300">
                <button className="bg-gradient-to-r max-w-10 max-h-10 w-10 h-10
                from-[#24AFD4] via-[#3E41F1] to-[#E2335E] rounded-full
                flex justify-center items-center
                ">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18.8906 12.8461C18.5371 14.1891 16.8667 15.1381 13.5257 17.0362C10.296 18.871 8.6812 19.7885 7.37983 19.4197C6.8418 19.2672 6.35159 18.9777 5.95624 18.5788C5 17.614 5 15.7427 5 12.0001C5 8.25746 5 6.38616 5.95624 5.42138C6.35159 5.02251 6.8418 4.73294 7.37983 4.58048C8.6812 4.21171 10.296 5.12913 13.5257 6.96399C16.8667 8.86203 18.5371 9.81106 18.8906 11.1541C19.0365 11.7085 19.0365 12.2917 18.8906 12.8461Z" stroke="white" stroke-width="2" stroke-linejoin="round"/>
                    </svg>

                </button>

                <button className="absolute bottom-0 sm:bottom-[100%] sm:top-0 right-0">
                    <svg width="24" height="5" viewBox="0 0 24 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="2.6087" cy="2.5" rx="2.6087" ry="2.5" fill="black"/>
                    <ellipse cx="11.9998" cy="2.5" rx="2.6087" ry="2.5" fill="black"/>
                    <ellipse cx="21.3914" cy="2.5" rx="2.6087" ry="2.5" fill="black"/>
                    </svg>

                </button>
            </div>
        </div>
    )
}