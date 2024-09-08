'use client';

import React, { useState } from 'react';
import { Tick } from '@/components/common';
import {
  ESubscriptionStatus,
  IUnsafeObject,
  IUserProfile,
} from '@/shared/types';
import ConfirmationModal from '@/components/widgets/ConfirmationModal';
import {
  useCancelSubscriptionMutation,
  useCreateSubscriptionMutation,
  useUpdateSubscriptionMutation,
} from '@/store';

interface IPricingCardProps {
  product: IUnsafeObject<any>;
  profile: IUserProfile | undefined;
  currentProduct: IUnsafeObject<any>;
}

export default function PricingCard({
  product,
  profile,
  currentProduct,
}: IPricingCardProps) {
  const [createSubscription, createSubscriptionResult] =
    useCreateSubscriptionMutation();
  const [updateSubscription, updateSubscriptionResult] =
    useUpdateSubscriptionMutation();
  const [cancelSubscription, cancelSubscriptionResult] =
    useCancelSubscriptionMutation();
  const [openModal, setOpenModal] = useState(false);
  const status = profile?.subscription?.status;
  const isCurrent = profile?.subscription?.productId === product?.id;
  let buttonName = 'Subscribe';
  let actionTitle = 'Manage Subscription';
  let actionButton = 'Subscribe';
  let actionMessage = 'Are you want to manager your subscription?';
  let warningMessage: any;
  let infoMessage: any;
  let dangerMessage: any;

  if (isCurrent) {
    if (product?.free) {
      buttonName = 'Active Subscription';
      warningMessage = () =>
        'Your are using free subscription. Please upgrade your subscription for better experience.';
    } else {
      if (status === ESubscriptionStatus.ACTIVE) {
        if (
          profile?.subscription?.cancelAt ||
          profile?.subscription?.cancelAtPeriodEnd
        ) {
          buttonName = 'Resume Subscription';
          actionButton = 'Resume';
          actionTitle = 'Resume this Subscription';
          actionMessage =
            'Are you sure you want to resume the cancel subscription?';
          warningMessage = () => (
            <>
              Currently using subscription will be cancel at period end. Started
              at{' '}
              <b>
                {new Date(
                  profile?.subscription?.startDate ?? '',
                ).toDateString()}
              </b>{' '}
              and will ended at{' '}
              <b>
                {new Date(profile?.subscription?.endDate ?? '').toDateString()}
              </b>
            </>
          );
        } else {
          buttonName = 'Cancel Subscription';
          actionButton = 'Cancel';
          actionTitle = 'Cancel this Subscription';
          actionMessage =
            'Are you sure you want to cancel the active subscription?';
          infoMessage = () => (
            <>
              Currently using subscription. Started at{' '}
              <b>
                {new Date(
                  profile?.subscription?.startDate ?? '',
                ).toDateString()}
              </b>{' '}
              and will ended at{' '}
              <b>
                {new Date(profile?.subscription?.endDate ?? '').toDateString()}
              </b>
            </>
          );
        }
      }
      if (status === ESubscriptionStatus.INACTIVE) {
        buttonName = 'Update Subscription';
        actionButton = 'Resume';
        actionTitle = 'Active this Subscription';
        actionMessage = 'Are you sure you want to active the subscription?';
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
        actionButton = 'Resume';
        actionTitle = 'Update this Subscription';
        actionMessage = 'Are you sure you want to update the subscription?';
        const compareTime =
          Date.now() - new Date(profile?.subscription?.endDate ?? '').getTime();
        const nextDays = Math.floor(compareTime / 1000 / (3600 * 24));
        warningMessage = () => (
          <>
            {`Your subscription has been expired. It's will be inactive `}
            <b>after next ${nextDays} days.</b>
          </>
        );
      }
      if (status === ESubscriptionStatus.CANCELED) {
        buttonName = 'Resume Subscription';
        actionButton = 'Resume';
        actionTitle = 'Resume this Subscription';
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
      actionButton = 'Downgrade';
      actionTitle = 'Downgrade Your Subscription';
      actionMessage =
        'Are you sure you want to downgrade the current subscription?';
    } else {
      if (currentProduct?.price?.unit_amount > product?.price?.unit_amount) {
        buttonName = currentProduct?.free
          ? 'Subscribe'
          : 'Downgrade Subscription';
        actionButton = currentProduct?.free ? 'Subscribe' : 'Downgrade';
        actionTitle = currentProduct?.free
          ? `Subscribe to ${product?.name}`
          : 'Downgrade Your Subscription';
        actionMessage = currentProduct?.free
          ? 'Are you sure you want to subscribe this plan?'
          : 'Are you sure you want to downgrade the subscription?';
      } else {
        buttonName = currentProduct?.free
          ? 'Subscribe'
          : 'Upgrade Subscription';
        actionButton = currentProduct?.free ? 'Subscribe' : 'Upgrade';
        actionTitle = currentProduct?.free
          ? `Subscribe to ${product?.name}`
          : 'Upgrade Your Subscription';
        actionMessage = currentProduct?.free
          ? 'Are you sure you want to subscribe this plan?'
          : 'Are you sure you want to upgrade the current subscription?';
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

  const handleSubscription = async (
    product: IUnsafeObject<any>,
    action: string,
  ) => {
    console.log(currentProduct);
    action = action.toLocaleLowerCase();
    if (['subscribe'].includes(action)) {
      const result = await createSubscription({
        product_id: product?.id,
      });
      setOpenModal(false);
      window.open(result?.data?.url, '_self');
    }

    if (['resume', 'upgrade', 'downgrade'].includes(action)) {
      const payload = {
        product_id: product?.id,
      } as IUnsafeObject;
      if (action === 'resume') {
        payload.resume = true;
      }
      const result = await updateSubscription(payload);
      setOpenModal(false);
      if (result?.data?.url) {
        window.open(result?.data?.url, '_self');
      }
    }

    if (['cancel'].includes(action)) {
      await cancelSubscription({
        product_id: product?.id,
      });
      setOpenModal(false);
    }
  };

  return (
    <div>
      <ConfirmationModal
        title={actionTitle}
        description={actionMessage}
        confirmBtnText={actionButton}
        cancelBtnText={'Close'}
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onConfirm={() => {
          handleSubscription(product, actionButton);
        }}
        isLoading={
          createSubscriptionResult?.isLoading ||
          cancelSubscriptionResult?.isLoading ||
          updateSubscriptionResult?.isLoading
        }
        classNameConfirmBtn="bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4]"
      />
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
            onClick={() => setOpenModal(true)}
          >
            {buttonName}
          </button>
        </div>
      </div>
    </div>
  );
}
