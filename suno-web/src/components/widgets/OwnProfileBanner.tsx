import React from 'react';
import {
    AvatarIcon,
    SimplePlayIcon,
    LikeIcon,
    EditIconTwo,
    Camera,
} from '@/components/common/Icons';

const OwnProfileBanner: React.FC = () => {
    return (
        <div className="w-full h-64 px-8 xs:py-2 sm:py-3 flex flex-col md:flex-row justify-between items-center  bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover text-white">
            <div className="hero-content flex flex-col items-center gap-5 xs:gap-1 sm:gap-0 xl:gap-5 pt-12 xs:pt-1 sm:pt-1 md:flex-row">
                <div className="flex flex-wrap">
                    <div className="grid justify-center items-center gap-2">

                        <div className="flex items-center justify-center rounded-full relative">
                            <div className="relative">
                                <img
                                    src="/assets/img/person.png"
                                    className="object-cover lg:h-24 lg:w-24 xl:h-32 xl:w-32 xs:w-16 xs:h-16 sm:w-16 sm:h-16 md:w-24 md:h-24 rounded-full bg-white bg-cover"
                                    alt="no nothing"
                                />
                                
                                <div className="flex items-center justify-center w-full h-1/2 bg-gray-800 bg-opacity-60 absolute bottom-0" style={{ borderRadius: '50% / 0 0 100% 100%' }}>
                                <Camera size={24}/>
                                </div>
                            </div>
                        </div>


                        <button className="md:w-20 md:h-6 rounded text-black bg-white text-center text-base xs:text-xs sm:text-sm md:text-sm md:ml-2 xl:ml-5 font-medium xl:text-base">
                            Beginner
                        </button>
                    </div>
                </div>
                <div className="py-6 xs:py-0 sm:py-0 sm:pt-1 md:py-12 text-side text-center md:text-left">
                    <div className="ml-4 md:ml-0 flex flex-row md:flex-row md:items-center sm:justify-center xs:justify-center">
                        <h2 className="font-semibold xs:text-lg sm:text-lg md:text-lg lg:text-4xl leading-tight md:leading-13">
                            Daniel Gregor Laure
                        </h2>
                        <div className="mt-1 ml-2 md:mt-0 lg:mt-0">
                            <EditIconTwo />
                        </div>
                    </div>
                    <div className="ml-4 md:ml-0 flex flex-row md:flex-row md:items-center sm:justify-center xs:justify-center">
                        <p className="w-[350px] xs:w-[240px] md:w-[250px] lg:w-[330px] xl:w-[350px] lg:text-lg xs:text-xs sm:text-sm md:text-sm font-light mt-1 md:text-justify lg:text-start">
                            A music enthusiast and songwriter blending rock and electronic
                            genres
                        </p>
                        <div className="mt-[-25px] xs:mt-0 sm:mt-1 md:mt-[-38px] lg:mt-[-23px] ml-[-27px] xs:ml-[-8px] sm:ml-1 md:ml-2 lg:ml-[-7px]">
                            <EditIconTwo />
                        </div>
                    </div>

                </div>
            </div>

            <div className="mt-5 xs:mt-0 sm:mt-0 md:mt-20 lg:mt-20 md:ml-[-214px]">
                <div className="flex gap-2 md:gap-6 lg:gap-8 mt-20 xs:mt-4 sm:mt-0">
                    <div className="flex justify-center items-center gap-1">
                        <AvatarIcon size={16} />
                        <span className="text-sm">230897</span>
                    </div>

                    <div className="flex justify-center items-center gap-1">
                        <SimplePlayIcon />
                        <span className="text-sm">919054</span>
                    </div>

                    <div className="flex justify-center items-center gap-1">
                        <LikeIcon size={20} color={'white'} />
                        <span className="text-sm">23282</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OwnProfileBanner;