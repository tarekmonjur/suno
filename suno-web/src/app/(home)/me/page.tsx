import React from 'react';
import OwnProfile from './OwnProfile';
import { MainWrapper } from '@/components/wrapper';
import { SettingsSideBar } from '@/components/common/sidebar';

const OwnProfilePage: React.FC = () => {
  return (
    <>
      <MainWrapper>
        <SettingsSideBar />
        <OwnProfile />
      </MainWrapper>
    </>
  );
};

export default OwnProfilePage;
