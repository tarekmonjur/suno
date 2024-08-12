'use client';
import React from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const SkeletonLoader = ({ variant }: { variant?: string }) => {
  switch (variant?.toUpperCase()) {
    case 'MULTIPLE':
      return (
        <div className="h-[auto] gap-1 overflow-hidden sm:grid md:flex">
          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <div className="skeleton-container">
              <Skeleton height={30} width="100%" />
              <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
              <Skeleton height={200} width="100%" style={{ marginTop: 20 }} />
            </div>
          </SkeletonTheme>

          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <div className="skeleton-container">
              <Skeleton height={30} width="100%" />
              <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
              <Skeleton height={200} width="100%" style={{ marginTop: 20 }} />
            </div>
          </SkeletonTheme>

          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <div className="skeleton-container">
              <Skeleton height={30} width="100%" />
              <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
              <Skeleton height={200} width="100%" style={{ marginTop: 20 }} />
            </div>
          </SkeletonTheme>

          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <div className="skeleton-container">
              <Skeleton height={30} width="100%" />
              <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
              <Skeleton height={200} width="100%" style={{ marginTop: 20 }} />
            </div>
          </SkeletonTheme>
        </div>
      );
    case 'SINGLE-CARD':
      return (
        <div className="gap-1 overflow-hidden sm:grid md:flex">
          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <div className="skeleton-container">
              <Skeleton height={20} width="100%" />
              <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
              <Skeleton height={100} width="100%" style={{ marginTop: 20 }} />
            </div>
          </SkeletonTheme>
        </div>
      );
    case 'FEATURE':
      const className =
        'max-h-full w-[380px] rounded-xl bg-gradient-to-b sm:w-[230px] md:w-[250px] lg:w-[32%] xl:w-[32%] 2xl:w-[460px] sh box-border min-h-[326px]';
      return (
        <>
          <div className={className}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={100} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
          <div className={className}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={100} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
          <div className={className}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={100} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
        </>
      );
    default:
      return (
        <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
          <div className="skeleton-container">
            <Skeleton height={200} width="100%" style={{ marginTop: 20 }} />
            <Skeleton height={30} width="100%" />
            <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
            <Skeleton height={100} width="100%" style={{ marginTop: 30 }} />
            <Skeleton height={100} width="100%" style={{ marginTop: 30 }} />
          </div>
        </SkeletonTheme>
      );
  }
};

export default SkeletonLoader;
