'use client';
import React, { useState, useEffect } from 'react';
import { MainContainerWrapper } from '@/components/wrapper';
import SongCard from '@/components/song/songs';
import OwnProfileBanner from '@/components/profile/OwnProfileBanner';
import {
  useGetProfileQuery,
  useUpdateProfileFormMutation,
  currentTrackSelector,
} from '@/store';
import SkeletonLoading from '@/components/common/SkeletonLoading';
import EmptyProfile from '@/components/profile/EmptyProfile';
import ProfileFilters from '@/components/profile/ProfileFilters';
import { useSelector } from 'react-redux';

const OwnProfile: React.FC = () => {
  const { data, isLoading } = useGetProfileQuery();
  const [updateProfile, updatedProfileResult] = useUpdateProfileFormMutation();
  const currentTrack = useSelector(currentTrackSelector);
  // Profile Data..
  const [profileData, setProfileData] = useState({
    displayName: '',
    description: '',
    photoUrl: '',
    songs: [],
  });
  const [profileSongs, setProfileSongs] = useState<any[]>([]);

  // #region Submit Update FormData..
  const updateSubmit = (event: React.FormEvent<HTMLFormElement | Element>) => {
    event.preventDefault();

    const formData = new FormData();
    if (profileData?.displayName && profileData?.displayName?.trim() !== '') {
      formData.append('displayName', profileData?.displayName);
    }
    if (profileData?.description && profileData?.description?.trim() !== '') {
      formData.append('description', profileData?.description);
    }
    if (profileData?.photoUrl && profileData?.photoUrl !== '') {
      formData.append('file', profileData?.photoUrl);
    }

    updateProfile(formData);
  };

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  // #region Fetch Data to State..
  useEffect(() => {
    if (data) {
      setProfileData(data as any);
      setProfileSongs((data?.songs as unknown as any[]) ?? []);
    }
  }, [data]);

  if (isClient && isLoading) {
    return (
      <MainContainerWrapper withBanner>
        <SkeletonLoading />
      </MainContainerWrapper>
    );
  } else {
    return (
      <MainContainerWrapper withBanner>
        <OwnProfileBanner
          data={profileData}
          setData={setProfileData}
          onSubmit={updateSubmit}
          isLoading={updatedProfileResult?.isLoading}
        />

        {profileData?.songs && profileData?.songs.length ? (
          <div
            className="xl:scroll-vertical px-8 pb-4 xs:overflow-y-hidden xs:px-4 sm:px-4 md:m-auto md:overflow-y-auto"
            style={{
              maxHeight: `calc(100vh - 90px - ${currentTrack ? '260px' : '170px'} - 90px)`,
            }}
          >
            <div className="w-[95%] xs:ml-[0.5rem] sm:ml-[0.5rem] md:ml-[0.5rem]">
              <div className="mb-3 mt-8 flex justify-between">
                <h3 className="text-3xl font-medium">Songs</h3>
                <ProfileFilters data={profileSongs} setData={setProfileSongs} />
              </div>
              <div className="xs:w-[100%] sm:w-[100%]">
                {!isLoading ? (
                  profileSongs?.map((song, index) => (
                    <SongCard
                      key={index}
                      variant="profile"
                      data={song}
                      link="/song"
                      isEdit
                    />
                  ))
                ) : (
                  <SkeletonLoading variant="song" />
                )}
              </div>
            </div>
          </div>
        ) : (
          <EmptyProfile ownProfile />
        )}
      </MainContainerWrapper>
    );
  }
};

export default OwnProfile;
