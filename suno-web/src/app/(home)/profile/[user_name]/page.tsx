import React from 'react';
import PublicProfile from './PublicProfile';

const PublicProfilePage: React.FC<{ params: { user_name: string } }> = ({
  params,
}: {
  params: { user_name: string };
}) => {
  return (
    <>
      <div className="mt-[90px] h-[calc(100vh-90px)] w-full bg-[#F5F5F5] pb-[30px]">
        <PublicProfile params={params} />
      </div>
    </>
  );
};

export default PublicProfilePage;
