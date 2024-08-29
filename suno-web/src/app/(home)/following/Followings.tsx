'use client';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import FollowingsCard from '@/components/followings/Card';
import { MainContainerWrapper, ScrollWrapper } from '@/components/wrapper';
import { useGetFollowingsQuery } from '@/store';

const Followings = () => {
  const { data, isLoading } = useGetFollowingsQuery({});
  return (
    <MainContainerWrapper>
      <SearchWithSortby variant={'sort'} />

      {!isLoading ? (
        <ScrollWrapper variant="following">
          {data?.map((item: any) => (
            <FollowingsCard key={item?.uid} data={item} />
          ))}
        </ScrollWrapper>
      ) : (
        <SkeletonLoading variant="multiple" />
      )}
    </MainContainerWrapper>
  );
};

export default Followings;
