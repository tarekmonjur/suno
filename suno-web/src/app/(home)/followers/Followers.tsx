'use client';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import FollowersCard from '@/components/followers/Card';
import { MainContainerWrapper, ScrollWrapper } from '@/components/wrapper';
import { useGetFollowersQuery } from '@/store';

const Followings = () => {
  const { data, isLoading } = useGetFollowersQuery({});
  return (
    <MainContainerWrapper>
      <SearchWithSortby variant={'sort'} />

      {!isLoading ? (
        <ScrollWrapper variant="following">
          {data?.map((item: any) => (
            <FollowersCard key={item?.uid} data={item} />
          ))}
        </ScrollWrapper>
      ) : (
        <SkeletonLoading variant="multiple" />
      )}
    </MainContainerWrapper>
  );
};

export default Followings;
