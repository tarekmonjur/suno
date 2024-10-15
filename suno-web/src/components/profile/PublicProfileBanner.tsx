'use client';
import React, { useEffect, useState } from 'react';
import {
  SimplePlayIcon,
  LikeIcon,
  AddFollowerIcon,
  SubsFollowingsIcon,
  AvatarIcon,
} from '@/components/common/Icons';
import {
  useGetFollowingsQuery,
  useUpdateFollowMutation,
  userSelector,
  useFirebaseAuthUser,
} from '@/store';
import { useSelector } from 'react-redux';
import { ToastWarningMessage } from '../wrapper';
import { Loading } from '../common';

interface IPublicProfileBanner {
  data: any;
  setData?: any;
}

const PublicProfileBanner: React.FC<IPublicProfileBanner> = ({ data }) => {
  const [updateFollow, updateFollowResult] = useUpdateFollowMutation();
  const { data: followingsDta, refetch } = useGetFollowingsQuery({});
  const authUser = useSelector(userSelector);
  const { isLoggedIn } = useFirebaseAuthUser();

  const handleFollowUnfollow = async () => {
    if (!authUser?.uid || isLoggedIn === false) {
      ToastWarningMessage({
        title: 'Login First',
        message: 'You have to login in your account.',
      });
      return;
    }

    try {
      const followings = [...(followingsDta ?? [])];
      const idIndex = followings.findIndex((item) => item.uid === data?.uid);
      if (idIndex > -1) {
        await updateFollow({
          follower_id: authUser?.uid,
          following_id: data?.uid,
          follow: false,
        });
        refetch();
      } else {
        await updateFollow({
          follower_id: authUser?.uid,
          following_id: data?.uid,
          follow: true,
        });
        refetch();
      }

      // const likes = [...(song?.likes ?? [])];
      // const idIndex = likes.findIndex((id) => id === (authUser?.uid || ''));
      // if (idIndex > -1) {
      //   likes.splice(idIndex, 1);
      // } else {
      //   likes.push(authUser?.uid ?? '');
      // }
    } catch (error) {
      console.error('Error updating follow:', error);
    }
  };

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, [data]);

  return (
    <div className="flex w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 text-white xs:justify-normal sm:justify-normal md:h-64 md:flex-row md:pl-[10%] md:pr-[10%] 4xl:px-[20%]">
      <div className="hero-content flex flex-col items-center gap-5 pt-12 xs:gap-0 xs:pt-4 sm:gap-0 sm:pt-4 md:flex-row md:pt-0">
        <div className="relative">
          <img
            src={data?.photoUrl}
            className="rounded-full bg-white bg-cover object-cover xs:h-16 xs:w-16 sm:h-16 sm:w-16 md:h-24 md:w-24 lg:h-24 lg:w-24 xl:h-32 xl:w-32"
            alt="Selected or default"
          />
        </div>

        <div className="text-side py-6 text-center xs:mt-[-20px] xs:flex xs:flex-col xs:items-center xs:py-6 sm:mt-[-20px] sm:flex sm:flex-col sm:items-center sm:py-12 md:py-12 md:text-left">
          <div className="flex flex-row gap-4 xs:flex-col xs:items-center xs:gap-2 sm:flex-col sm:items-center sm:gap-0 md:ml-0 md:flex-row md:items-center md:gap-0 xl:gap-4">
            <h2 className="text-4xl font-semibold leading-tight xs:text-lg sm:text-xl md:text-xl lg:text-2xl xl:text-4xl">
              {data?.displayName}
            </h2>
          </div>
          <p className="mt-1 w-[350px] text-lg font-light text-neutral-200 xs:text-sm sm:text-sm md:text-sm lg:w-[450px] xl:w-[550px] xl:text-lg">
            {data?.description}
          </p>
        </div>
      </div>

      <div className="gap-y-15 mt-5 grid justify-items-end xs:mt-2 xs:flex xs:flex-col-reverse xs:items-center xs:gap-2 xs:pb-4 sm:mt-2 sm:flex sm:flex-col-reverse sm:items-center sm:gap-0 sm:gap-y-0 sm:pb-4 md:gap-y-8 lg:gap-y-6 xl:gap-y-4">
        {isClient && authUser?.uid !== data?.uid ? (
          <button
            className="relative mr-20 rounded-lg border-2 border-[white] bg-[#F0F0F0] px-2 py-2 text-black xs:invisible xs:absolute sm:invisible sm:absolute md:visible md:mr-0 lg:visible"
            onClick={handleFollowUnfollow}
            disabled={updateFollowResult?.isLoading}
          >
            {isLoggedIn &&
            followingsDta?.findIndex((item: any) => item?.uid === data?.uid) >
              -1 ? (
              updateFollowResult?.isLoading ? (
                <Loading type="btn" size={6} />
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <SubsFollowingsIcon size={24} />
                  <span>{'Unfollow'}</span>
                </span>
              )
            ) : updateFollowResult?.isLoading ? (
              <Loading type="btn" size={6} />
            ) : (
              <span className="flex items-center justify-center gap-2">
                <AddFollowerIcon size={24} />
                <span>
                  {!updateFollowResult?.isLoading ? 'Follow' : 'Following...'}
                </span>
              </span>
            )}
          </button>
        ) : (
          <button></button>
        )}

        <div className="mt-20 flex items-center xs:mt-0 xs:flex-col xs:gap-2 sm:mt-0 sm:flex-col sm:gap-2 md:mr-0 md:mt-16 md:flex-col md:items-start md:gap-2 lg:items-center xl:flex-row xl:gap-5">
          <div className="flex xs:gap-2 sm:gap-2 md:gap-2 xl:gap-5">
            <div className="flex items-center justify-center gap-1">
              <AvatarIcon size={16} />
              <span className="text-sm">{data?.follower_count}</span>
            </div>

            {data?.play_count ? (
              <div className="flex items-center justify-center gap-1">
                <SimplePlayIcon />
                <span className="text-sm">{data?.play_count ?? 0}</span>
              </div>
            ) : null}

            {data?.like_count ? (
              <div className="flex items-center justify-center gap-1">
                <LikeIcon size={20} color={'white'} />
                <span className="text-sm">{data?.like_count ?? 0}</span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
export default PublicProfileBanner;
