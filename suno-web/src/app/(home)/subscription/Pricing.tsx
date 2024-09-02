'use client';

import React, { useEffect, useState } from 'react';
import { SettingsSideBar } from '@/components/common/sidebar';
import {
  MainContainerWrapper,
  MainWrapper,
  ScrollWrapper,
} from '@/components/wrapper';
import PricingCard from '@/components/widgets/PricingCard';
import {
  useGetSubscriptionProductsQuery,
  useGetUserSubscriptionQuery,
} from '@/store';
import SkeletonLoader from '@/components/common/SkeletonLoading';

const Pricing = () => {
  const [currentProduct, setCurrentProduct] = useState<any>({});
  const { data, isLoading } = useGetSubscriptionProductsQuery();
  const { data: profile } = useGetUserSubscriptionQuery();

  useEffect(() => {
    if (profile?.subscription && data?.data) {
      const currentProduct = data?.data.find(
        (p) => p.id === profile?.subscription?.productId,
      );
      setCurrentProduct(currentProduct);
    }
  }, [data, profile]);

  return (
    <div>
      <MainWrapper>
        <SettingsSideBar />

        <MainContainerWrapper>
          <ScrollWrapper variant="subscription">
            <div className="mb-4 flex flex-col xs:place-items-center sm:place-items-center md:place-items-center lg:place-items-center xl:mb-0 xl:place-items-end">
              <button className="h-10 w-24 rounded bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-center text-base font-normal text-white">
                Monthly
              </button>
            </div>

            <div className="text-center">
              <h1 className="text-4xl font-semibold xs:text-2xl">
                Manage Subscription
              </h1>
              <p className="mt-2 text-lg font-normal xs:text-sm sm:text-base">
                {`Choose the perfect plan that suits your musical journey. Whether
                you're a listener or a creator, We have something for everyone.`}
              </p>
            </div>

            <div className="my-4 grid place-content-center xs:gap-y-8 sm:gap-y-8 md:gap-y-8 lg:grid-cols-2 lg:gap-y-8 xl:grid-cols-3">
              {isLoading ? (
                <>
                  <SkeletonLoader variant="subscription" />
                  <SkeletonLoader variant="subscription" />
                  <SkeletonLoader variant="subscription" />
                </>
              ) : (
                (data?.data || []).map((product, index) => (
                  <PricingCard
                    key={index}
                    product={product}
                    profile={profile}
                    currentProduct={currentProduct}
                  />
                ))
              )}
            </div>
          </ScrollWrapper>
        </MainContainerWrapper>
      </MainWrapper>
    </div>
  );
};

export default Pricing;
