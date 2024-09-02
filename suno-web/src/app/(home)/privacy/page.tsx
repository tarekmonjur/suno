import React from 'react';
import Privacy from './Privacy';
import { MainWrapper } from '@/components/wrapper';
import { SettingsSideBar } from '@/components/common/sidebar';

const PrivacyPage: React.FC = () => {
  return (
    <>
      <MainWrapper>
        <SettingsSideBar />
        <Privacy />
      </MainWrapper>
    </>
  );
};

export default PrivacyPage;
