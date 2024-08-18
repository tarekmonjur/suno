'use client';
import React from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const SkeletonLoader = ({ variant }: { variant?: string }) => {
  let cssClassName;

  switch (variant?.toUpperCase()) {
    case 'MULTIPLE':
      return (
        <>
          {Array.from([1, 2, 3]).map((index) => (
            <div
              key={index}
              className="h-[auto] gap-1 overflow-hidden sm:grid md:flex"
            >
              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <div className="skeleton-container">
                  <Skeleton height={30} width="100%" />
                  <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
                  <Skeleton
                    height={200}
                    width="100%"
                    style={{ marginTop: 10 }}
                  />
                </div>
              </SkeletonTheme>

              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <div className="skeleton-container">
                  <Skeleton height={30} width="100%" />
                  <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
                  <Skeleton
                    height={200}
                    width="100%"
                    style={{ marginTop: 10 }}
                  />
                </div>
              </SkeletonTheme>

              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <div className="skeleton-container">
                  <Skeleton height={30} width="100%" />
                  <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
                  <Skeleton
                    height={200}
                    width="100%"
                    style={{ marginTop: 10 }}
                  />
                </div>
              </SkeletonTheme>

              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <div className="skeleton-container">
                  <Skeleton height={30} width="100%" />
                  <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
                  <Skeleton
                    height={200}
                    width="100%"
                    style={{ marginTop: 10 }}
                  />
                </div>
              </SkeletonTheme>
            </div>
          ))}
        </>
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
    case 'RADIO':
      return (
        <div className="w-[900px] p-5 xs:w-[380px] xs:p-2 sm:w-[480px] md:w-[750px] lg:w-[600px] xl:w-[750px] 2xl:w-[950px]">
          <div className="flex w-full flex-row gap-4 pb-3 xs:gap-2">
            <div className="w-[10%]">
              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <Skeleton height={90} width="100%" style={{ marginTop: 10 }} />
              </SkeletonTheme>
            </div>
            <div className="w-[80%]">
              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <Skeleton height={50} width="100%" style={{ marginTop: 10 }} />
                <Skeleton height={30} width="100%" style={{ marginTop: 10 }} />
              </SkeletonTheme>
            </div>
            <div className="w-[10%]">
              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <Skeleton height={90} width="100%" style={{ marginTop: 10 }} />
              </SkeletonTheme>
            </div>
          </div>
          <div className="flex flex-col">
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={100} width="100%" style={{ marginTop: 20 }} />
              <Skeleton height={100} width="100%" style={{ marginTop: 20 }} />
              <Skeleton height={100} width="100%" style={{ marginTop: 20 }} />
              <Skeleton height={100} width="100%" style={{ marginTop: 20 }} />
            </SkeletonTheme>
          </div>
        </div>
      );
    case 'PLAYLIST':
      return (
        <div className="w-full">
          <div className="flex w-full flex-row gap-4 pb-3 xs:gap-2">
            <div className="w-[20%]">
              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <Skeleton
                  height="92vh"
                  width="100%"
                  style={{ marginTop: 10 }}
                />
              </SkeletonTheme>
            </div>
            <div className="w-[80%]">
              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <Skeleton height={60} width="100%" style={{ marginTop: 60 }} />
              </SkeletonTheme>
              {Array.from([1, 2]).map((index) => (
                <div
                  key={index}
                  className="h-[auto] gap-1 overflow-hidden sm:grid md:flex"
                >
                  <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                    <div className="skeleton-container">
                      <Skeleton height={30} width="100%" />
                      <Skeleton
                        height={20}
                        width="80%"
                        style={{ marginTop: 10 }}
                      />
                      <Skeleton
                        height={200}
                        width="100%"
                        style={{ marginTop: 10 }}
                      />
                    </div>
                  </SkeletonTheme>

                  <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                    <div className="skeleton-container">
                      <Skeleton height={30} width="100%" />
                      <Skeleton
                        height={20}
                        width="80%"
                        style={{ marginTop: 10 }}
                      />
                      <Skeleton
                        height={200}
                        width="100%"
                        style={{ marginTop: 10 }}
                      />
                    </div>
                  </SkeletonTheme>

                  <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                    <div className="skeleton-container">
                      <Skeleton height={30} width="100%" />
                      <Skeleton
                        height={20}
                        width="80%"
                        style={{ marginTop: 10 }}
                      />
                      <Skeleton
                        height={200}
                        width="100%"
                        style={{ marginTop: 10 }}
                      />
                    </div>
                  </SkeletonTheme>

                  <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                    <div className="skeleton-container">
                      <Skeleton height={30} width="100%" />
                      <Skeleton
                        height={20}
                        width="80%"
                        style={{ marginTop: 10 }}
                      />
                      <Skeleton
                        height={200}
                        width="100%"
                        style={{ marginTop: 10 }}
                      />
                    </div>
                  </SkeletonTheme>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case 'PLAYLIST-DETAILS':
      return (
        <div className="w-full">
          <div className="flex w-full flex-row gap-4 pb-3 xs:gap-2">
            <div className="w-[20%]">
              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <Skeleton
                  height="92vh"
                  width="100%"
                  style={{ marginTop: 10 }}
                />
              </SkeletonTheme>
            </div>
            <div className="w-[80%]">
              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <div className="skeleton-container">
                  <Skeleton
                    height={200}
                    width="100%"
                    style={{ marginTop: 20 }}
                  />
                  <Skeleton height={30} width="100%" />
                  <Skeleton height={20} width="80%" style={{ marginTop: 10 }} />
                  <Skeleton
                    height={100}
                    width="100%"
                    style={{ marginTop: 30 }}
                  />
                  <Skeleton
                    height={100}
                    width="100%"
                    style={{ marginTop: 30 }}
                  />
                  <Skeleton
                    height={100}
                    width="100%"
                    style={{ marginTop: 30 }}
                  />
                </div>
              </SkeletonTheme>
            </div>
          </div>
        </div>
      );
    case 'SONGS':
      return (
        <div className="w-full">
          <div className="flex w-full flex-row gap-4 pb-3 xs:gap-2">
            <div className="w-[20%]">
              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <Skeleton
                  height="86vh"
                  width="100%"
                  style={{ marginTop: 10 }}
                />
              </SkeletonTheme>
            </div>
            <div className="w-[80%]">
              <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
                <Skeleton height={60} width="100%" style={{ marginTop: 60 }} />
                <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
                <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
                <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
                <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
              </SkeletonTheme>
            </div>
          </div>
        </div>
      );
    case 'SONG':
      return (
        <div className="w-full">
          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
            <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
            <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
            <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
            <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
          </SkeletonTheme>
        </div>
      );
    case 'SEARCH':
      return (
        <div className="mt-10 w-full">
          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <Skeleton height={60} width="100%" style={{ marginTop: 15 }} />
            <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
            <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
            <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
            <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
          </SkeletonTheme>
        </div>
      );
    case 'SINGLE-SONG':
      return (
        <div className="w-full">
          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <Skeleton height={130} width="100%" style={{ marginTop: 15 }} />
          </SkeletonTheme>
        </div>
      );
    case 'TOP-PLAYLIST':
      cssClassName =
        'xs:w-[99.7%] sm:w-[49.7%] md:w-[48.8%] lg:w-[32.3%] xl:w-[23.8%] 2xl:w-[23.96%]';
      return (
        <>
          <div className={cssClassName}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={80} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
          <div className={cssClassName}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={80} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
          <div className={cssClassName}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={80} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
          <div className={cssClassName}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={80} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
          <div className={cssClassName}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={80} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
        </>
      );
    case 'FEATURE':
      cssClassName =
        'max-h-full w-[380px] rounded-xl bg-gradient-to-b sm:w-[230px] md:w-[250px] lg:w-[32%] xl:w-[32%] 2xl:w-[460px] sh box-border min-h-[326px]';
      return (
        <>
          <div className={cssClassName}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={100} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
          <div className={cssClassName}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={100} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
          <div className={cssClassName}>
            <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
              <Skeleton height={100} width="100%" />
              <Skeleton height={15} width="90%" style={{ marginTop: 5 }} />
              <Skeleton height={150} width="100%" style={{ marginTop: 5 }} />
            </SkeletonTheme>
          </div>
        </>
      );
    case 'ARTIST':
      return (
        <div className="h-[150px] w-[150px] p-2 xs:h-[99%] xs:w-[98%] sm:h-[95%] sm:w-[95%] md:h-[180px] md:w-[180px] lg:h-[97%] lg:w-[95%]">
          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <Skeleton
              height={200}
              width="100%"
              style={{ borderRadius: '50%' }}
            />
          </SkeletonTheme>
        </div>
      );
    case 'CATEGORY':
      return (
        <div className="h-ful w-full">
          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <Skeleton height={100} width="100%" />
          </SkeletonTheme>
        </div>
      );
    case 'EXPLORE-CATEGORY':
      return (
        <div className="w-52 px-3.5 py-1.5">
          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <Skeleton height={50} width="100%" />
          </SkeletonTheme>
        </div>
      );
    case 'SUBSCRIPTION':
      return (
        <div className="flex h-[auto] flex-col rounded-lg md:w-[93%] lg:w-[93%] xl:w-[93%]">
          <SkeletonTheme baseColor="#E1E1E1" highlightColor="#F2F2F2">
            <Skeleton height={80} width="100%" />
            <Skeleton height={300} width="100%" style={{ marginTop: 10 }} />
            <Skeleton height={50} width="100%" style={{ marginTop: 10 }} />
          </SkeletonTheme>
        </div>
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
            <Skeleton height={100} width="100%" style={{ marginTop: 30 }} />
          </div>
        </SkeletonTheme>
      );
  }
};

export default SkeletonLoader;
