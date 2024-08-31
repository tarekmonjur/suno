'use client';

import React, { useState, useRef } from 'react';
import {
  AvatarIcon,
  OptionsIcon,
  ClockIcon,
  PlaySongIcon,
  LikeIcon,
  SimplePlayIcon,
  Camera,
  ShareIcon,
  Pause,
} from '@/components/common/Icons';
import { ISong, IUnsafeObject } from '@/shared/types';
import Options from '@/components/widgets/Options';
import { useRouter } from 'next/navigation';
import { Loading, Share } from '@/components/common';
import {
  addCurrentTrack,
  currentTrackSelector,
  isPlaySelector,
  playTrack,
  useAppDispatch,
  useUpdateSongFieldsMutation,
  useUpdateSongMutation,
} from '@/store';
import { useSelector } from 'react-redux';
import { formatTime } from '@/shared/utils/helpers.util';
import { formatDate } from '@/shared/utils/date.util';
import TooltipWrapper from '@/components/ui/tooltip';

export const SongDetailsBanner: React.FC<any> = ({
  data,
  isEdit,
}: {
  data: ISong;
  isEdit?: boolean;
}) => {
  const [updateSong, updateSongResult] = useUpdateSongMutation();
  const [updateSongField, updateSongFieldResult] =
    useUpdateSongFieldsMutation();
  const dispatch = useAppDispatch();
  const currentTrack = useSelector(currentTrackSelector);
  const isPlay = useSelector(isPlaySelector);
  const isPlaying = isPlay && currentTrack?.id == data?.id;

  const route = useRouter();
  const [formData, setFormData] = useState<IUnsafeObject>({
    title: data?.title,
    description: data?.metadata?.gpt_description_prompt,
  });
  const [showOptions, setShowOptions] = useState(false);
  const [isEditing, setIsEditing] = useState(isEdit ?? false);
  const fileInputRef = useRef<any>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleSubmit = (event?: React.FormEvent) => {
    event?.preventDefault();
    setIsEditing(false);
    updateSong({
      songId: data?.id,
      data: formData,
    });
  };

  // File / Image Change Handle Funcitons..
  const handleProfileFileChange = (event: any) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setImagePreview(URL.createObjectURL(selectedFile));
      setFormData({ ...formData, image: selectedFile });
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
        if (data?.id) {
          route.push(`/playlists`);
        }
        break;
      case 'MAKE-PUBLIC':
        updateSongField({
          songId: data?.id,
          data: {
            is_public: true,
          },
        });
        break;
      case 'MAKE-PRIVATE':
        updateSongField({
          songId: data?.id,
          data: {
            is_public: false,
          },
        });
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
    const newData = {
      ...formData,
      [event.target.name]: event.target.value,
    };
    setFormData(newData);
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
    if (imagePreview !== null) {
      return imagePreview;
    }
    if (data?.image_url) {
      return data.image_url;
    }
    return '/img/musicLyrics.jpeg';
  };

  const handlePlayPause = () => {
    dispatch(playTrack(!isPlay));
    if (currentTrack?.id !== data?.id) {
      dispatch(addCurrentTrack(data || {}));
    }
  };

  const songUrl = `/song/${data?.id}${data?.is_source ? `?source=true&title=${data?.title}` : ''}`;

  return (
    <div className="flex w-full flex-col items-center justify-between bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-8 text-white xs:h-fit xs:justify-normal sm:h-fit sm:justify-normal md:h-60 md:flex-row md:px-3 lg:h-64 lg:px-8">
      <div className="hero-content flex flex-col items-center gap-5 xs:w-full xs:gap-0 xs:pt-4 sm:w-full sm:gap-0 sm:pt-4 md:flex-row md:pt-0 lg:pt-10">
        <div
          className={`xs:mt-2 sm:mt-2 ${isEditing ? 'md:mt-8 lg:mt-0' : 'md:mt-16 lg:mt-8'}`}
        >
          <div className="relative">
            <img
              src={imageSrcRender()}
              className="h-[150px] w-[140px] rounded bg-white bg-cover object-cover xs:h-28 xs:w-28 sm:h-28 sm:w-28 lg:h-[150px] lg:w-[140px]"
              alt={data?.title}
            />

            {!isEditing ? (
              <div className="relative bottom-8 flex items-center justify-center gap-2 rounded bg-[#00000026] pb-2 pt-1 text-sm">
                <ClockIcon />
                <span>{formatTime(+data?.metadata?.duration)}</span>
              </div>
            ) : (
              <>
                <div className="absolute bottom-0 flex h-1/2 w-full items-center justify-center bg-gray-800 bg-opacity-60">
                  <button onClick={handleClickCameraToChangeImage}>
                    <Camera size={32} />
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

        <div
          className={`text-side text-center xs:mt-[-20px] xs:flex xs:w-full xs:flex-col xs:items-center xs:pb-6 xs:pt-0 sm:mt-[-20px] sm:flex sm:w-full sm:flex-col sm:items-center sm:pb-6 sm:pt-0 md:mt-8 md:text-left lg:mt-0`}
        >
          <div className="ml-4 flex flex-row gap-4 xs:w-full xs:flex-col xs:items-center xs:gap-2 sm:w-full sm:flex-col sm:items-center sm:gap-0 md:ml-0 md:flex-row md:items-center md:gap-0 xl:gap-4">
            {!isEditing ? (
              <h2 className="text-4xl font-semibold leading-tight xs:text-lg sm:text-xl md:text-lg lg:text-2xl xl:text-4xl">
                {data?.title}
              </h2>
            ) : (
              <input
                className="border-white-100 w-auto rounded border border-inherit bg-transparent pl-1 font-normal leading-tight xs:mt-8 xs:w-full xs:text-lg sm:mt-8 sm:w-full sm:text-lg md:w-[16rem] md:text-lg lg:w-[30rem] lg:text-xl"
                placeholder="Song title"
                type="text"
                name="title"
                value={formData?.title as string}
                onChange={handleTextChange}
                onKeyDown={handleKeyPress}
              />
            )}
            <div className="relative ml-2 mt-1 flex items-center gap-4 xs:gap-2 md:gap-2 xl:gap-4">
              {!isEditing && data?.is_public && (
                <TooltipWrapper
                  content={
                    <Share
                      url={songUrl}
                      title={data?.title}
                      description={data?.metadata?.gpt_description_prompt}
                    />
                  }
                >
                  <ShareIcon />
                </TooltipWrapper>
              )}

              {!isEditing && (
                <button onClick={() => setShowOptions(() => !showOptions)}>
                  {updateSongResult?.isLoading ||
                  updateSongFieldResult?.isLoading ? (
                    <Loading />
                  ) : (
                    <OptionsIcon />
                  )}
                </button>
              )}

              {showOptions ? (
                <Options
                  showOptions={showOptions}
                  setShowOptions={setShowOptions}
                  options={[
                    'Edit',
                    'Add to Playlist',
                    `Make ${data?.is_public ? 'Private' : 'Public'}`,
                  ]}
                  className="translate-x-1/5 absolute left-1/2 top-[2rem] !w-40"
                  handleClickOptions={handleClickOptions}
                />
              ) : null}
            </div>
          </div>

          {!isEditing ? (
            <p className="mt-1 text-lg font-light text-neutral-200 xs:text-sm sm:text-sm md:text-sm xl:text-lg">
              {data?.metadata?.gpt_description_prompt}
            </p>
          ) : (
            <textarea
              className="border-white-100 xs:text-md sm:text-md ml-4 w-auto rounded border border-inherit bg-transparent pl-1 font-normal leading-tight xs:w-full sm:w-full md:ml-0 md:mt-2 md:w-[16rem] md:text-lg lg:w-[30rem]"
              placeholder="Song description"
              name="description"
              value={formData?.description as string}
              onChange={handleTextChange}
              onKeyDown={handleKeyPress}
            />
          )}

          {isEditing && (
            <div className="flex gap-4 py-2">
              <button
                className="btn rounded border border-custom-purple bg-blue-600 px-2"
                onClick={handleSubmit}
              >
                Save
              </button>

              <button
                className="btn rounded border border-custom-pink bg-red-600 px-2"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
            </div>
          )}

          {!isEditing && (
            <div className="mt-2 flex items-center gap-1 text-base xl:text-lg">
              <AvatarIcon size={30} />
              <span>{data?.author?.display_name}</span>
            </div>
          )}
        </div>
      </div>

      <div className="gap-y-15 mt-5 grid justify-items-end xs:mt-2 xs:flex xs:flex-col-reverse xs:items-center xs:gap-2 xs:pb-4 sm:mt-2 sm:flex sm:flex-col-reverse sm:items-center sm:gap-0 sm:gap-y-0 sm:pb-4 md:gap-y-8 lg:gap-y-6 xl:gap-y-4">
        <button
          className="relative mr-20 flex items-center justify-center xs:invisible xs:absolute sm:invisible sm:absolute md:visible md:mr-0 lg:visible"
          onClick={handlePlayPause}
        >
          {!isPlaying ? (
            <PlaySongIcon size={80} />
          ) : (
            <Pause color="#ee6180" size={80} />
          )}
        </button>
        <button
          className="relative mr-20 flex items-center justify-center xs:visible xs:top-0 xs:mr-0 sm:visible sm:top-0 sm:mr-0 sm:mt-3 md:invisible md:absolute md:top-16 md:mr-0 lg:invisible lg:absolute"
          onClick={handlePlayPause}
        >
          {!isPlaying ? (
            <PlaySongIcon size={60} />
          ) : (
            <Pause color="#ee6180" size={60} />
          )}
        </button>

        <div className="mt-20 flex items-center xs:mt-0 xs:flex-col xs:gap-2 sm:mt-0 sm:flex-col sm:gap-2 md:mr-0 md:mt-4 md:flex-col md:items-start md:gap-2 lg:mt-16 lg:items-center xl:flex-row xl:gap-5">
          <p className="xs:text-xs md:text-xs xl:text-sm">
            {formatDate(data?.created_at as string)}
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
