'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  AvatarIcon,
  OptionsIcon,
  ClockIcon,
  PlaySongIcon,
  LikeIcon,
  SimplePlayIcon,
  Camera,
} from '@/components/common/Icons';
import { IPlaylist } from '@/shared/types';
import Options from '@/components/widgets/Options';

const DetailsBanner: React.FC<any> = ({
  data,
  setData,
  handleSubmit,
}: {
  data: IPlaylist;
  setData: React.SetStateAction<any>;
  handleSubmit: (e: React.FormEvent<HTMLFormElement | Element>) => void;
}) => {
  const [showOptions, setShowOptions] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<any>(null);
  const [imagePreveiw, setImagePreview] = useState<string | null>(null);

  // File / Image Change Handle Funcitons..
  const handleProfileFileChange = (event: any) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setImagePreview(URL.createObjectURL(selectedFile));
      setData({ ...data, image_url: selectedFile });
    }
  };
  const handleClickCameraToChangeImage = () => {
    fileInputRef.current.click();
  };

  // #region Handle Select Option
  const handleClickOptions = (event: React.MouseEvent, option: string) => {
    event.preventDefault();

    switch (option?.toUpperCase()) {
      case 'EDIT':
        setIsEditing(true);
        break;

      case 'ADD-SONG':
        // if (data?.id) {
        //   router.push(`/songs?playlist_id=${item.id}`);
        // }
        alert('hello');
        break;

      case 'MAKE-PUBLIC':
        alert(option);
        break;

      default:
        break;
    }
    setShowOptions(false);
  };

  // #region Handle Text Edit
  const handleTextChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const newData: IPlaylist = {
      ...data,
      [event.target.name]: event.target.value,
    };
    setData(newData);
  };

  // Press Enter to Save State..
  const handleKeyPress = (
    event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (event.key === 'Enter') {
      setIsEditing(false);
      handleSubmit(event);
    }
  };

  // #region Cancel Submit
  const handleCancelEdit = (_event: React.MouseEvent<HTMLButtonElement>) => {
    setImagePreview(data?.image_url || null);
    setIsEditing(false);
  };

  // Image Source Render..
  const imageSrcRender = () => {
    if (imagePreveiw !== null) {
      return imagePreveiw;
    }
    if (data?.image_url !== '') {
      return data.image_url;
    }
    return '/assets/img/musicLyrics.jpeg';
  };

  return (
    <div className="flex h-64 w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 text-white xs:h-fit xs:justify-normal sm:h-fit sm:justify-normal md:flex-row md:px-3 lg:px-8">
      <div className="hero-content flex flex-col items-center gap-5 pt-12 xs:gap-0 xs:pt-4 sm:gap-0 sm:pt-4 md:flex-row">
        <div className="mt-5 xs:mt-2 sm:mt-2">
          <div className="relative">
            <img
              src={imageSrcRender()}
              className="h-[150px] w-[140px] rounded bg-white bg-cover object-cover xs:h-24 xs:w-24 sm:h-24 sm:w-24 md:h-24 md:w-24 lg:h-[150px] lg:w-[140px]"
              alt="no nothing"
            />

            {!isEditing ? (
              <div className="relative bottom-8 flex items-center justify-center gap-2 rounded bg-[#00000026] pb-2 pt-1 text-sm">
                <ClockIcon />
                <span>{'03:09'}</span>
              </div>
            ) : (
              <>
                <div
                  className="absolute bottom-0 flex h-1/2 w-full items-center justify-center bg-gray-800 bg-opacity-60"
                  style={{ borderRadius: '50% / 0 0 100% 100%' }}
                >
                  <button onClick={handleClickCameraToChangeImage}>
                    <Camera size={24} />
                  </button>
                </div>

                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  accept="image/*"
                  onChange={handleProfileFileChange}
                />
              </>
            )}
          </div>
        </div>

        <div className="text-side py-6 text-center xs:mt-[-20px] xs:flex xs:flex-col xs:items-center xs:py-0 sm:mt-[-20px] sm:flex sm:flex-col sm:items-center sm:py-0 md:py-12 md:text-left">
          <div className="ml-4 flex flex-row gap-4 xs:flex-col xs:items-center xs:gap-2 sm:flex-col sm:items-center sm:gap-0 md:ml-0 md:flex-row md:items-center md:gap-0 xl:gap-4">
            {!isEditing ? (
              <h2 className="md:leading-13 text-4xl font-semibold leading-tight xs:text-lg sm:text-xl md:text-lg lg:text-2xl xl:text-4xl">
                {data?.name}
              </h2>
            ) : (
              <input
                className="md:leading-13 border-white-100 rounded border border-inherit bg-transparent pl-1 font-semibold leading-tight xs:text-lg sm:text-lg md:text-lg lg:text-4xl"
                placeholder="Type your name"
                type="text"
                name="name"
                value={data?.name}
                onChange={handleTextChange}
                onKeyDown={handleKeyPress}
              />
            )}
            <div className="ml-2 mt-1 flex items-center gap-4 xs:gap-2 md:gap-2 xl:gap-4">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.7828 2.91431C7.23747 2.92069 5.38093 3.00773 4.19446 4.1942C2.91406 5.4746 2.91406 7.53537 2.91406 11.6569C2.91406 15.7785 2.91406 17.8392 4.19446 19.1196C5.47486 20.4 7.53564 20.4 11.6572 20.4C15.7787 20.4 17.8395 20.4 19.1199 19.1196C20.3063 17.9332 20.3934 16.0766 20.3998 12.5313"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M20.3993 5.85292L19.4284 5.85046C15.7986 5.84128 13.9836 5.83668 12.7078 6.75378C12.2837 7.05855 11.9117 7.42969 11.6059 7.85292C10.6855 9.12649 10.6855 10.9414 10.6855 14.5712M20.3993 5.85292C20.4059 5.69493 20.3494 5.536 20.2299 5.39444C19.4866 4.51387 17.5546 2.91406 17.5546 2.91406M20.3993 5.85292C20.3934 5.99457 20.3369 6.13547 20.2297 6.26239C19.4863 7.14279 17.5546 8.74263 17.5546 8.74263"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

              {!isEditing ? (
                <button onClick={() => setShowOptions(!showOptions)}>
                  <OptionsIcon />
                </button>
              ) : (
                <>
                  <button
                    className="btn rounded border border-custom-purple bg-blue-600 px-2"
                    onClick={(event) => {
                      setIsEditing(false);
                      handleSubmit(event);
                    }}
                  >
                    Save
                  </button>

                  <button
                    className="btn rounded border border-custom-pink bg-red-600 px-2"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </button>
                </>
              )}

              {showOptions ? (
                <Options
                  showOptions={showOptions}
                  setShowOptions={setShowOptions}
                  options={['Edit', 'Add Song', 'Make Public']}
                  className="translate-x-1/5 left-1/2 top-[11rem]"
                  handleClickOptions={handleClickOptions}
                />
              ) : null}
            </div>
          </div>

          {!isEditing ? (
            <p className="mt-1 w-[350px] text-lg font-light text-neutral-200 xs:text-sm sm:text-sm md:w-44 md:text-sm lg:w-72 xl:w-80 xl:text-lg">
              {data?.description}
            </p>
          ) : (
            <textarea
              className="border-white-100 mr-2.5 mt-1 w-[350px] rounded border border-inherit bg-transparent pl-1 font-light xs:w-[240px] xs:text-xs sm:text-sm md:w-[250px] md:text-justify md:text-sm lg:w-[330px] lg:text-start lg:text-lg xl:w-[350px]"
              value={data?.description}
              name="description"
              placeholder="Type your description"
              onChange={handleTextChange}
              onKeyDown={handleKeyPress}
            />
          )}

          <div className="mt-2 flex items-center gap-1 text-base xl:text-lg">
            <AvatarIcon size={22} />
            <span>{data?.author_name}</span>
          </div>
        </div>
      </div>

      <div className="gap-y-15 mt-5 grid justify-items-end xs:mt-2 xs:flex xs:flex-col-reverse xs:items-center xs:gap-2 xs:pb-4 sm:mt-2 sm:flex sm:flex-col-reverse sm:items-center sm:gap-0 sm:gap-y-0 sm:pb-4 md:gap-y-8 lg:gap-y-6 xl:gap-y-4">
        <button className="relative top-9 mr-20 flex items-center justify-center xs:invisible sm:invisible md:invisible md:mr-0 lg:visible lg:top-16">
          <PlaySongIcon size={80} />
        </button>
        <button className="relative top-9 mr-20 flex items-center justify-center xs:visible xs:top-0 xs:mr-0 sm:visible sm:top-0 sm:mr-0 sm:mt-3 md:visible md:top-16 md:mr-0 lg:invisible">
          <PlaySongIcon size={60} />
        </button>

        <div className="mt-20 flex items-center xs:mt-0 xs:flex-col xs:gap-2 sm:mt-0 sm:flex-col sm:gap-2 md:mb-14 md:mr-0 md:flex-col md:items-start md:gap-2 lg:items-center xl:flex-row xl:gap-5">
          <p className="xs:text-xs md:text-xs xl:text-sm">
            {/* February 24, 2024 at 10:59 AM */}
            {data?.createdAt}
          </p>

          <div className="flex xs:gap-2 sm:gap-2 md:gap-2 xl:gap-5">
            <div className="flex items-center justify-center gap-1">
              <SimplePlayIcon />
              <span className="text-sm">{data?.play_count}</span>
            </div>

            <div className="flex items-center justify-center gap-1">
              <LikeIcon size={20} color="white" />
              <span className="text-sm">{data?.like_count}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsBanner;
