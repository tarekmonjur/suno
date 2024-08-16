'use client';
import React from 'react';
import { Tick } from '../common';
import { IUnsafeObject } from '@/shared/types';

interface IPricingCardProps {
  product: IUnsafeObject<any>;
}

const PricingCard: React.FC<IPricingCardProps> = ({ product }) => {
  /**
   * RENDER PRICE BEFINITE LIST
   * @param list
   * @returns
   */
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

  return (
    <div>
      <div className="flex h-[auto] flex-col rounded-lg border bg-white pb-5 shadow md:w-[93%] lg:w-[93%] xl:w-[93%]">
        <button className="h-20 w-full rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-center text-2xl font-semibold text-white">
          {product.name}
        </button>

        <div className="flex items-baseline gap-2 p-6">
          <h1 className="text-6xl font-medium">
            $<span>{product?.price}</span>
          </h1>
          <p className="text-lg font-normal">
            {product?.isFree ? 'Free' : '/Monthly'}
          </p>
        </div>

        <ul className="mb-8 space-y-4 px-6 text-left">
          {renderPriceBenefits()}
        </ul>

        <div className="flex items-center justify-center">
          <button
            className="h-[50px] w-[87%] rounded-lg bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] text-center text-xl font-medium text-white"
            onClick={() => {}}
          >
            {product?.isFree ? 'Active' : 'Subscribe'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingCard;
