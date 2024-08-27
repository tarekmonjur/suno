'use client';

import {
  ProfileAvatarIcon,
  SubsFollowingsIcon,
} from '@/components/common/Icons';
import Link from 'next/link';
import ConfirmationModal from '../widgets/ConfirmationModal';
import { useState } from 'react';
import { userSelector, useUpdateFollowMutation } from '@/store';
import { useSelector } from 'react-redux';

interface IFollowingsCardProps {
  uid?: string;
  photoUrl?: string;
  displayName?: string;
  description?: string;
  follower_count?: number;
}

const FollowingsCard = ({
  data,
}: {
  data: IFollowingsCardProps;
}): React.ReactElement => {
  const authUser = useSelector(userSelector);
  const [updateFollow, updateFollowResult] = useUpdateFollowMutation();
  const [openUnfollowConfirmModal, setOpenUnfolowConfirmModal] =
    useState<boolean>(false);

  // REMOVE FOLLOWING..
  const handleRemoveFollower = (): void => {
    // Remove follower logic here
    if (authUser?.uid && data?.uid) {
      updateFollow({
        follower_id: authUser?.uid,
        following_id: data?.uid,
        follow: false,
      });
    }
    setOpenUnfolowConfirmModal(false);
  };

  return (
    <div className="flex justify-center">
      <ConfirmationModal
        title="Remove Follower"
        description="Are you sure you want to Unfollow"
        confirmBtnText="Yes, Unfollow"
        isOpen={openUnfollowConfirmModal}
        onClose={() => setOpenUnfolowConfirmModal(false)}
        onConfirm={handleRemoveFollower}
        itemName={`${data?.displayName ?? ''}`}
        isLoading={updateFollowResult?.isLoading}
      />

      <div className="w-full overflow-hidden rounded-lg">
        <div className="relative text-center">
          {/* Background Image */}
          <Link href={'/profile'}>
            <img
              src={`${data.photoUrl ?? '/assets/img/card-bg-img-headphone.jpeg'}`}
              alt={`${data?.displayName} ?? 'hello'`}
              className="2xl:[320px] h-[280px] w-full object-cover lg:h-[300px]"
            />
          </Link>
          <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center bg-black bg-opacity-50">
            <div className="text-center">
              <div className="flex justify-between">
                <div className="absolute left-[5%] top-[5%] grid h-9 w-9 items-center justify-center rounded border-2 border-white bg-gray-100">
                  <button
                    className="text-center text-black"
                    onClick={() => setOpenUnfolowConfirmModal(true)}
                  >
                    <SubsFollowingsIcon />
                  </button>
                </div>

                <div className="absolute right-[5%] top-[8%]">
                  {/* <OptionsIcon /> */}
                </div>
              </div>
            </div>

            {/* Profile icon */}
            <div className="relative flex items-center justify-center text-center">
              <img
                src={`${data.photoUrl ?? '/assets/img/profile.jpeg'}`}
                className="h-16 w-16 rounded-lg border border-white md:h-10 md:w-10 xl:h-12 xl:w-12 2xl:h-20 2xl:w-20"
                alt={`${data?.displayName} ?? 'hello'`}
              />
              <div className="absolute">
                {!data?.photoUrl ? <ProfileAvatarIcon /> : null}
              </div>
            </div>
            {/* Expert and other texts */}
            <p className="mt-2">
              <span className="expert-text-gradient font-poppins mr-2 mt-2 h-[18px] w-[57px] rounded border-none px-2 py-[3px] text-xs font-medium text-white">
                Expert
              </span>
              <span className="expert-text-gradient font-poppins mt-2 h-[18px] w-[57px] rounded border-none px-2 py-[3px] text-xs font-medium text-white">
                {data.follower_count ?? 0}
              </span>
            </p>
            <Link href={`/profile/${data?.uid}`}>
              <h3 className="font-poppins text-2xl font-medium text-white md:text-base xl:text-lg 2xl:text-2xl">
                {data.displayName}
              </h3>
            </Link>
            <p className="font-poppins max-w-[90%] font-normal text-slate-200 md:text-xs xl:text-xs 2xl:text-sm">
              {data.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FollowingsCard;
