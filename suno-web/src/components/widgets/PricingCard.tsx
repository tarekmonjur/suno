'use client';
import React from 'react';
import { Tick } from '../common';

interface IPricingCardProps {
  title: string;
  price: number;
  priceBenifits: string[];
  isFree?: boolean;
  onClick?: () => void;
}

const PricingCard: React.FC<IPricingCardProps> = (props) => {
  /**
   * RENDER PRICE BEFINITE LIST
   * @param list
   * @returns
   */
  const renderPriceBenifits = (list: string[]) => {
    return list.map((item, index) => {
      return (
        <li key={index} className="flex items-center space-x-3">
          <Tick />
          <p className="font-normal text-lg">{item}</p>
        </li>
      );
    });
  };

  return (
    <div>
      <div className="flex flex-col lg:w-[93%] xl:w-[93%] md:w-[93%] h-[auto] pb-5 bg-white rounded-lg border shadow">
        <button className="w-full h-20 text-white bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded-lg text-center text-2xl font-semibold">
          {props.title}
        </button>

        <div className="flex items-baseline gap-2 p-6">
          <h1 className="text-6xl font-medium ">
            $<span>{props.price}</span>
          </h1>
          <p className="font-normal text-lg">
            {props.isFree ? 'Free' : '/Monthly'}
          </p>
        </div>

        <ul className="mb-8 space-y-4 text-left px-6">
          {renderPriceBenifits(props.priceBenifits)}
        </ul>

        <div className="flex items-center justify-center">
          <button
            className="w-[87%] h-[50px] text-white bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded-lg text-center text-xl font-medium"
            onClick={props.onClick}
          >
            {props.isFree ? 'Active' : 'Subscribe'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingCard;
