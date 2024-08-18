import React from 'react';

export const ExploreButton = (props: any) => {
  return (
    <div
      className={`${props?.active && 'bg-gradient-to-r text-slate-200'} w-full min-w-20 rounded-md border bg-[#D3D3D3] from-[#E2335E] via-[#3E41F1] to-[#24AFD4] px-3.5 py-1.5 text-center hover:bg-gradient-to-r hover:text-slate-200`}
    >
      {props.name}
    </div>
  );
};
