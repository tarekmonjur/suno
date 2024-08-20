import React from 'react';
import PublicProfile from './PublicProfile';
import { MainWrapper } from '@/components/wrapper';

const PublicProfilePage: React.FC<{ params: { user_name: string } }> = ({
  params,
}: {
  params: { user_name: string };
}) => {
  return (
    <>
      <MainWrapper>
        <PublicProfile params={params} />
      </MainWrapper>
    </>
  );
};

export default PublicProfilePage;
