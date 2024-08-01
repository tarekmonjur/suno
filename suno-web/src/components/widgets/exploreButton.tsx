import React from 'react';

export const ExploreButton = (props) => {
    return (
        <div>
            <button className='border rounded-md bg-slate-300 hover:bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] hover:text-slate-200 text-center px-3.5 py-1.5 gap-2.5'>{props.name}</button>
        </div>
    );
};

