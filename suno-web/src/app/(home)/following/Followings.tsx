'use client';
import { useEffect, useState } from 'react';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import FollowingsCard from '@/components/followings/Card';
import { MainContainerWrapper, ScrollWrapper } from '@/components/wrapper';
import { useGetFollowingsQuery } from '@/store';

const Followings = () => {
  const { data, isLoading } = useGetFollowingsQuery({});
  const [followings, setFollowings] = useState([]);

  // Filtered playlist data based on the search term
  // #region Search Filter
  // Handle Search and filter
  const handleSearchFilter = (filter: any) => {
    const result = data?.filter((item: any) =>
      item.displayName
        .toLowerCase()
        .includes((filter?.search ?? '').toLowerCase()),
    );
    setFollowings(result ?? ([] as any));
  };

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
    setFollowings(data ?? ([] as any));
  }, [data]);

  return (
    <MainContainerWrapper>
      <SearchWithSortby variant="default" onFilter={handleSearchFilter} />

      {isClient && !isLoading ? (
        <ScrollWrapper variant="following">
          {followings?.map((item: any) => (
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
