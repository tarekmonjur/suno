'use client';

import React, { useEffect } from 'react';
import { Tick } from '@/components/common';
import DeleteConfirmationModal from '@/components/widgets/DeleteModal';
import {
  ESubscriptionStatus,
  IUnsafeObject,
  IUserProfile,
} from '@/shared/types';

interface IPricingCardProps {
  product: IUnsafeObject<any>;
  profile: IUserProfile | undefined;
  currentPrice: number;
  addCurrentPrice: any;
}

export default function PricingCard({
  product,
  profile,
  currentPrice,
  addCurrentPrice,
}: IPricingCardProps) {
  const status = profile?.subscription?.status;
  const isCurrent = profile?.subscription?.productId === product?.id;
  let buttonName = 'Subscribe';
  let buttonAction = 'subscribe';
  let actionMessage = '';
  let warningMessage: any;
  let infoMessage: any;
  let dangerMessage: any;

  if (isCurrent) {
    if (product?.free) {
      buttonName = 'Active Subscription';
      warningMessage =
        'Your are using free subscription. Please upgrade your subscription for better experience.';
    } else {
      if (status === ESubscriptionStatus.ACTIVE) {
        buttonName = 'Cancel Subscription';
        buttonAction = 'cancel';
        actionMessage =
          'Are you sure you want to cancel the active subscription?';
        infoMessage = () => (
          <>
            Currently using subscription. Started at{' '}
            <b>
              {new Date(profile?.subscription?.startDate ?? '').toDateString()}
            </b>{' '}
            and will ended at{' '}
            <b>
              {new Date(profile?.subscription?.endDate ?? '').toDateString()}
            </b>
          </>
        );
      }
      if (status === ESubscriptionStatus.INACTIVE) {
        buttonName = 'Update Subscription';
        buttonAction = 'update';
        actionMessage = 'Are you sure you want to update the subscription?';
        dangerMessage = () => (
          <>
            Currently using subscription, Which is inactive now and ended at{' '}
            <b>
              {new Date(profile?.subscription?.endDate ?? '').toDateString()}
            </b>
          </>
        );
      }
      if (status === ESubscriptionStatus.EXPIRED) {
        buttonName = 'Update Subscription';
        buttonAction = 'update';
        actionMessage = 'Are you sure you want to update the subscription?';
        const compareTime =
          Date.now() - new Date(profile?.subscription?.endDate ?? '').getTime();
        const nextDays = Math.floor(compareTime / 1000 / (3600 * 24));
        warningMessage = () => (
          <>
            Your subscription has been expired. It's will be inactive{' '}
            <b>after next {nextDays} days.</b>
          </>
        );
      }
      if (status === ESubscriptionStatus.CANCELED) {
        buttonName = 'Resume Subscription';
        buttonAction = 'resume';
        actionMessage = 'Are you sure you want to resume the subscription?';
        dangerMessage = () => (
          <>
            Your subscription has been cancelled, Please resume the
            subscription.
          </>
        );
      }
    }
  } else {
    if (product?.free) {
      buttonName = 'Downgrade Subscription';
      buttonAction = 'down';
      actionMessage = 'Are you sure you want to downgrade the subscription?';
    } else {
      if (currentPrice > product?.price?.unit_amount) {
        buttonName = 'Downgrade Subscription';
        buttonAction = 'down';
        actionMessage = 'Are you sure you want to downgrade the subscription?';
      } else {
        buttonName = 'Upgrade Subscription';
        buttonAction = 'up';
        actionMessage = 'Are you sure you want to upgrade the subscription?';
      }
    }
  }

  const renderPriceBenefits = () => {
    const productFeature = (
      product?.marketing_features ? product?.marketing_features : []
    ) as IUnsafeObject[];

    return productFeature.map((item, index) => {
      return (
        <li key={index} className="flex items-center space-x-3">
          <Tick />
          <p className="text-lg font-normal">{item?.name as string}</p>
        </li>
      );
    });
  };

  const renderMessage = () => {
    if (infoMessage) {
      return (
        <div
          className="relative rounded border border-blue-300 bg-blue-50 px-3 py-2 text-sm text-blue-600"
          role="alert"
        >
          <span className="block sm:inline">{infoMessage()}</span>
        </div>
      );
    }
    if (warningMessage) {
      return (
        <div
          className="relative rounded border border-yellow-300 bg-yellow-50 px-3 py-2 text-sm text-yellow-600"
          role="alert"
        >
          <span className="block sm:inline">{warningMessage()}</span>
        </div>
      );
    }
    if (dangerMessage) {
      return (
        <div
          className="relative rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-600"
          role="alert"
        >
          <span className="block sm:inline">{dangerMessage()}</span>
        </div>
      );
    }
  };

  const handleSubscription = () => {};

  useEffect(() => {
    if (isCurrent) {
      addCurrentPrice(product?.price?.unit_amount || 0);
    }
  }, [currentPrice]);

  return (
    <div>
      {/* <DeleteConfirmationModal
        isOpen={true}
        onClose={() => false}
        onConfirm={() => false}
        itemName="Playlist"
        isLoading={true}
      /> */}
      <div className="relative flex min-h-[35rem] flex-col rounded-lg border bg-white pb-5 shadow md:w-[93%] lg:w-[93%] xl:w-[93%]">
        <button className="h-20 w-full rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-center text-2xl font-semibold text-white">
          {product.name}
        </button>

        <div className="p-2">{renderMessage()}</div>

        <div className="flex items-baseline gap-2 p-6 pt-0">
          <h1 className="text-6xl font-medium">
            $<span>{product?.price?.unit_amount / 100}</span>
          </h1>
          <p className="text-lg font-normal">
            {product?.free ? 'Free' : '/Monthly'}
          </p>
        </div>

        <ul className="mb-8 space-y-4 px-6 text-left">
          {renderPriceBenefits()}
        </ul>

        <div className="flex items-center justify-center">
          <button
            className="absolute bottom-5 h-[50px] w-[87%] rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-center text-xl font-medium text-white"
            onClick={handleSubscription}
          >
            {buttonName}
          </button>
        </div>
      </div>
    </div>
  );
}
