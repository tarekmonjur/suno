'use client';
import React from 'react';
import { SettingsSideBar } from '@/components/common/sidebar';
import {
  MainContainerWrapper,
  MainWrapper,
  ScrollWrapper,
} from '@/components/wrapper';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import PricingCard from '@/components/widgets/PricingCard';

const Pricing = () => {
  const freeBenifits = [
    '50 credits renew daily',
    'Non-commercial terms',
    'No credit top ups',
    'Shared generation queue',
    'Normal Sound Quality',
  ];

  const premiumBenifits = [
    '100 credits renew daily',
    'Non-commercial terms',
    'No credit top ups',
    'Shared generation queue',
    'Normal Sound Quality',
  ];

  const advandedBenifits = [
    '50 credits renew daily',
    'Non-commercial terms',
    'No credit top ups',
    'Shared generation queue',
    'Normal Sound Quality',
  ];

  // Handle OnClick Subscription Cards..
  const handleBasicActionPlan = () => {
    window.alert('Clicked Basic Plan');
  };
  const handlePremiumActionPlan = () => {
    window.alert('Clicked Premium Plan');
  };
  const handleAdvandedActionPlan = () => {
    window.alert('Clicked Advanced Plan');
  };

  return (
    <div>
      <MainWrapper>
        <SettingsSideBar />

        <MainContainerWrapper>
          <ScrollWrapper>
            <div className="flex flex-col xs:place-items-center sm:place-items-center md:place-items-center lg:place-items-center xl:place-items-end mb-4 xl:mb-0">
              <button className="w-24 h-10 text-white bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded font-normal text-base text-center">
                Monthly
              </button>
            </div>

            <div className="text-center">
              <h1 className="font-semibold text-4xl xs:text-2xl">
                Manage Subscription
              </h1>
              <p className="font-normal text-lg xs:text-sm sm:text-base mt-2">
                Choose the perfect plan that suits your musical journey. Whether
                you're a listener or a creator, We have something for everyone.
              </p>
            </div>

            <div className="grid xl:grid-cols-3 lg:grid-cols-2 lg:gap-y-8 md:gap-y-8 xs:gap-y-8 sm:gap-y-8 place-content-center my-4">
              <PricingCard
                title="Basic Plan"
                price={0}
                priceBenifits={freeBenifits}
                isFree
                onClick={handleBasicActionPlan}
              />
              <PricingCard
                title="Premium Plan"
                price={50}
                priceBenifits={premiumBenifits}
                onClick={handlePremiumActionPlan}
              />
              <PricingCard
                title="Advanced Plan"
                price={100}
                priceBenifits={advandedBenifits}
                onClick={handleAdvandedActionPlan}
              />
            </div>
          </ScrollWrapper>
        </MainContainerWrapper>
        <BottomMusicPlayer />
      </MainWrapper>
    </div>
  );
};

export default Pricing;
