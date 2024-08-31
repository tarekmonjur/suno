'use client';
import React, { useState, useRef } from 'react';
import {
  SimplePlayIcon,
  LikeIcon,
  EditIconTwo,
  Camera,
  AvatarIcon,
} from '@/components/common/Icons';
import { Loading } from '@/components/common';

interface IOwnProfileBanner {
  data: any;
  setData: any;
  onSubmit: (data: any) => void;
  isLoading?: boolean;
}

const OwnProfileBanner: React.FC<IOwnProfileBanner> = ({
  data,
  setData,
  onSubmit,
  isLoading,
}) => {
  const [isEditName, setEditName] = useState(false);
  const [isEditDescription, setEditDescription] = useState(false);
  const fileInputRef = useRef<any>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // useEffect(() => {
  //   if (avatarPreview && avatarPreview !== null && data?.photoUrl) {
  //     onSubmit(
  //       new Event('submit') as unknown as React.FormEvent<HTMLFormElement>,
  //     );
  //   }
  // }, [avatarPreview, data, onSubmit]);

  const handleProfileFileChange = (event: any) => {
    event.preventDefault();
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      onSubmit({
        ...data,
        photoUrl: selectedFile,
      });
      setAvatarPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleClickCameraToChangeImage = () => {
    fileInputRef.current.click();
  };

  // Image Source Render..
  const imageSrcRender = () => {
    if (avatarPreview !== null) {
      return avatarPreview;
    }
    if (data?.photoUrl) {
      return data.photoUrl;
    }
    return '/assets/img/person.png';
  };

  // Change Handle Function to State..
  const handleChangeName = (event: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, displayName: event.target.value });
  };

  const handleChangeDescription = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setData({ ...data, description: event.target.value });
  };

  // Press Enter to Save State..
  const handleKeyPressName = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      setEditName(false);
      onSubmit(data);
    }
  };

  const handleKeyPressDescription = (
    event: React.KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    if (event.key === 'Enter') {
      setEditDescription(false);
      onSubmit(data);
    }
  };

  return (
    <div className="flex h-64 w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 text-white xs:py-2 sm:py-3 md:flex-row">
      <div className="hero-content flex flex-col items-center gap-5 pt-12 xs:gap-1 xs:pt-1 sm:gap-0 sm:pt-1 md:flex-row xl:gap-5">
        <div className="flex flex-wrap">
          <div className="grid items-center justify-center gap-2">
            <div className="relative flex items-center justify-center rounded-full">
              <div className="relative">
                <img
                  src={imageSrcRender()}
                  className="rounded-full bg-white bg-cover object-cover xs:h-16 xs:w-16 sm:h-16 sm:w-16 md:h-24 md:w-24 lg:h-24 lg:w-24 xl:h-32 xl:w-32"
                  alt="Selected or default"
                />

                <div
                  className="absolute bottom-0 flex h-1/2 w-full items-center justify-center bg-gray-800 bg-opacity-60"
                  style={{ borderRadius: '50% / 0 0 100% 100%' }}
                >
                  <button onClick={handleClickCameraToChangeImage}>
                    {isLoading ? <Loading /> : <Camera size={24} />}
                  </button>
                </div>

                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  accept="image/*"
                  onChange={handleProfileFileChange}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="text-side py-6 text-center xs:py-0 sm:py-0 sm:pt-1 md:py-12 md:text-left">
          <div className="ml-4 flex flex-row xs:justify-center sm:justify-center md:ml-0 md:flex-row md:items-center">
            {isEditName ? (
              <>
                <input
                  className="md:leading-13 border-white-100 rounded border border-inherit bg-transparent pl-1 font-semibold leading-tight xs:text-lg sm:text-lg md:text-lg lg:text-4xl"
                  placeholder="Type your name"
                  type="text"
                  value={data?.displayName}
                  onChange={handleChangeName}
                  onKeyDown={handleKeyPressName}
                  onBlur={(event) => {
                    event.preventDefault();
                    setEditName(false);
                    onSubmit(data);
                  }}
                />
                <button
                  className="ml-2 bg-white px-2 text-gray-900"
                  onClick={(event) => {
                    event.preventDefault();
                    setEditName(false);
                    onSubmit(data);
                  }}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <h2 className="md:leading-13 font-semibold leading-tight xs:text-lg sm:text-lg md:text-lg lg:text-4xl">
                  {data?.displayName}
                  <button
                    className="ml-2"
                    onClick={() => setEditName(!isEditName)}
                  >
                    <EditIconTwo />
                  </button>
                </h2>
              </>
            )}
          </div>
          <div className="ml-4 mt-5 flex flex-row xs:justify-center sm:justify-center md:ml-0 md:flex-row md:items-center">
            {isEditDescription ? (
              <>
                <textarea
                  className="border-white-100 mr-2.5 mt-1 w-[350px] rounded border border-inherit bg-transparent pl-1 font-light xs:w-[240px] xs:text-xs sm:text-sm md:w-[250px] md:text-justify md:text-sm lg:w-[330px] lg:text-start lg:text-lg xl:w-[350px]"
                  value={data?.description}
                  placeholder="Type your description"
                  onChange={handleChangeDescription}
                  onBlur={(event) => {
                    event.preventDefault();
                    setEditDescription(false);
                    onSubmit(data);
                  }}
                  onKeyDown={handleKeyPressDescription}
                />
                <button
                  className="h-[30px] bg-white px-2 py-0 text-gray-900"
                  onClick={(event) => {
                    event.preventDefault();
                    setEditDescription(false);
                    onSubmit(data);
                  }}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <p className="mt-1 w-[350px] font-light xs:w-[240px] xs:text-xs sm:text-sm md:w-[250px] md:text-justify md:text-sm lg:w-[330px] lg:text-start lg:text-lg xl:w-[350px]">
                  {data?.description || 'No description'}
                  <button
                    className="ml-2"
                    onClick={() => setEditDescription(!isEditDescription)}
                  >
                    <EditIconTwo />
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 xs:mt-0 sm:mt-0 md:ml-[-214px] md:mt-20 lg:mt-20">
        <div className="mt-20 flex gap-2 xs:mt-4 sm:mt-0 md:gap-6 lg:gap-8">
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
  );
};

export default OwnProfileBanner;
