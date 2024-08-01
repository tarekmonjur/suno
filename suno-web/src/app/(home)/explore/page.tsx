import { CdOne, PlayerIcon, RectangleIcon, RoundRectangleIcon } from '@/components/common';
import { MainContainerWrapper, MainWrapper } from '@/components/wrapper';
import React from 'react';

const Explore = () => {
    return (
        <div>
            <MainWrapper>
                <MainContainerWrapper>
                    <div>
                        <PlayerIcon />
                        <CdOne />
                        <RectangleIcon />
                        <RoundRectangleIcon />
                        <RoundRectangleIcon />
                    </div>
                </MainContainerWrapper>
            </MainWrapper>
        </div>
    );
};

export default Explore;