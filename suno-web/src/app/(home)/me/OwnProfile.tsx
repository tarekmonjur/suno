'use client';
import React, { useState, useEffect } from 'react';
import { SettingsSideBar } from '@/components/common/sidebar';
import { SortByIcon } from '@/components/common/Icons';
import { MainWrapper, MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';
import OwnProfileBanner from '@/components/profile/OwnProfileBanner';
import { useGetProfileQuery, useUpdateProfileFormMutation } from '@/store';

const OwnProfile: React.FC = () => {
  const { data, refetch, isLoading } = useGetProfileQuery();
  // Profile Data..
  const [profileData, setProfileData] = useState({
    displayName: '',
    description: '',
    profileImage: '/assets/img/person.png',
  });

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  // #region Fetch Data to State..
  useEffect(() => {
    if (data) {
      setProfileData(data as any);
    }
  }, [data]);

  return (
    <>
      <MainWrapper>
        <SettingsSideBar />

        <MainContainerWrapper withBanner>
          <OwnProfileBanner data={profileData} setData={setProfileData} />
          {/* content */}
          <div
            className="scroll-vertical overflow-y-auto md:ml-[2rem]"
            style={{ maxHeight: `calc(100vh - 90px - 260px - 90px)` }}
          >
            <div className="ml-[2rem] w-[95%] xs:ml-[0.5rem] sm:ml-[0.5rem] md:ml-[0.5rem]">
              <div className="mb-3 mt-8 flex justify-between">
                <h3 className="text-3xl font-medium">Songs</h3>
                <div className="font-poppins flex items-center space-x-2 text-base text-gray-500">
                  <span>
                    <SortByIcon />
                  </span>
                  <span>Sort By</span>
                  <select className="rounded-lg border border-gray-300 p-2">
                    <option>Latest</option>
                    <option>Most Popular</option>
                    <option>Favourites</option>
                    <option>Name (A-Z)</option>
                  </select>
                </div>
              </div>

              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
              <SongCard variant="profile" />
            </div>
          </div>
        </MainContainerWrapper>
      </MainWrapper>
    </>
  );
};

export default OwnProfile;
