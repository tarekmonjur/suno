import React from 'react';
import { CdOne, PlayerIcon, RectangleIcon, RoundRectangleIcon } from '@/components/common';
import { ExploreButton } from '@/components/widgets/exploreButton';
import { MainContainerWrapper } from '@/components/wrapper';

const Explore = () => {
    return (
        <div>
            <MainContainerWrapper>
                <div className='flex flex-col items-center w-full relative mt-20 mb-10'>
                    <div className='flex relative'>
                        <div className='absolute right-3/4 h-1/2'>
                            <PlayerIcon />
                        </div>
                        <div className="w-full h-1/2">
                        <div className='rotating'>
                        <CdOne />
                        </div>
                            <div className='absolute top-[69%] w-[96%] h-[34%] bg-white'></div>
                        </div>
                    </div>
                    <div className='flex w-1/2 absolute top-[20.5rem] left-[5.5rem]'>
                        <div className='relative'>
                            <RectangleIcon />
                            <p className='text-4xl font-semibold text-center absolute top-[36%] left-[23%] text-white'>Pick Your Style or Hit Random</p>
                        </div>
                        <div className='flex gap-[39.25rem] absolute top-0'>
                            <RoundRectangleIcon />
                            <RoundRectangleIcon />
                        </div>
                    </div>
                </div>

                {/* button part */}
                <div className='flex flex-col gap-3 items-center justify-center w-full absolute md:mt-[-28%] lg:mt-[-21%] xl:mt-[-17%] 2xl:mt-[-13%] 4xl:mt-[-11%]  xl:ml-[-3%] lg:ml-[-16%] md:ml-[-21%]'>
                <div className='flex flex-row gap-3 items-center w-full'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                <div className='flex flex-row gap-3 items-center w-full'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                <div className='flex flex-row gap-3 items-center w-full'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                <div className='flex flex-row gap-3 items-center w-full'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                <div className='flex flex-row gap-3 items-center w-full'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                <div className='flex flex-row gap-3 items-center w-full'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                <div className='flex flex-row gap-3 items-center w-full'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                <div className='flex flex-row gap-3 items-center w-full'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                <div className='flex flex-row gap-3 items-center w-full'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                <div className='flex flex-row gap-3 items-center w-full'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                <div className='flex flex-row gap-3 items-center w-full mb-10'>
                    <ExploreButton name="Pop" />
                    <ExploreButton name="Rock" />
                    <ExploreButton name="Hip Hop" />
                    <ExploreButton name="Jazz" />
                    <ExploreButton name="Classical" />
                    <ExploreButton name="Electronic" />
                    <ExploreButton name="R&B/Soul" />
                    <ExploreButton name="Country" />
                    <ExploreButton name="Reggae" />
                    <ExploreButton name="Blues" />
                    <ExploreButton name="Metal" />
                    <ExploreButton name="Punk" />
                    <ExploreButton name="Pop" />
                </div>
                </div>
           </MainContainerWrapper>
        </div>
    );
};

export default Explore;