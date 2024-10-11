'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  CrossXIcon,
  FacebookIcon,
  GradientCoinIcon,
  InfoIcon,
  InstagramIcon,
  TwitterIcon,
  UPloadIcon,
} from '@/components/common/Icons';
import TooltipWrapper from '@/components/ui/tooltip';
import { useSelector } from 'react-redux';
import {
  contextSelector,
  contextData,
  useAppDispatch,
  CREATE_SONG_TYPE,
  useGetUserSubscriptionQuery,
  addCurrentTrack,
  useUploadSongMutation,
  useGetStylesQuery,
} from '@/store';
import { Loading } from '../Loading';
import SongCard from '@/components/song';

interface ISideBarProps {}

export const CreateSideBar: React.FC<ISideBarProps> = ({}) => {
  const { data: styleData } = useGetStylesQuery({ source: true });
  const [styles, setStyles] = useState<string[]>([]);
  const [uploadSong, uploadSongResult] = useUploadSongMutation();
  const { data } = useGetUserSubscriptionQuery();
  const creteSong = useSelector(contextSelector).creteSong;
  const dispatch = useAppDispatch();
  const [maxHeight, seMaxHight] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [inputStyle, setInputStyle] = useState<string>('');

  const setRandomStyles = (styles: string[]) => {
    const range = Math.floor(Math.random() * styles?.length - 1);
    const stylesResult: string[] = [];
    let s = 1;

    while (s <= 10) {
      const popularRandomNumber = Math.floor(
        Math.random() * (styleData?.popular?.length - s),
      );
      const style1 = styleData?.popular[popularRandomNumber];
      if (style1 && !stylesResult.includes(style1)) {
        stylesResult.push(style1);
        s++;
      }

      const randomNumber = Math.floor(Math.random() * (range - s));
      const style2 = styles[randomNumber];
      if (style2 && !stylesResult.includes(style2)) {
        stylesResult.push(style2);
        s++;
      }
    }

    setStyles(stylesResult);
  };

  useEffect(() => {
    if (styleData?.styles) {
      setRandomStyles(styleData?.styles);
    }
  }, [styleData]);

  const addTag = (tag: string) => {
    let addTag = creteSong?.tags ? creteSong?.tags.split(',') : [];
    if (!addTag.includes(tag)) {
      addTag = [...addTag, tag];
      dispatch(
        contextData({
          type: CREATE_SONG_TYPE,
          payload: { ...creteSong, tags: addTag.join(',') },
        }),
      );
    }
  };

  const removeTag = (tag: string) => {
    let addTag = creteSong?.tags ? creteSong?.tags.split(',') : [];
    addTag = addTag.filter((t: any) => t !== tag);

    const tagStyles = Object.keys(
      styleData?.co_relation[addTag[addTag.length - 1]] ?? {},
    );
    tagStyles.length
      ? setStyles(tagStyles)
      : setRandomStyles(styleData?.styles);

    dispatch(
      contextData({
        type: CREATE_SONG_TYPE,
        payload: { ...creteSong, tags: addTag.join(',') },
      }),
    );
  };

  const addStyle = (tag: string) => {
    if (tag) {
      addTag(tag.trim());
    }
    if (styleData?.co_relation && styleData?.co_relation[tag.trim()]) {
      const findStyle = Object.keys(styleData?.co_relation[tag.trim()]);
      setStyles(findStyle);
    }
  };

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (['title', 'continue_at'].includes(event.target.name)) {
      dispatch(
        contextData({
          type: CREATE_SONG_TYPE,
          payload: { ...creteSong, [event.target.name]: event.target.value },
        }),
      );
    } else {
      const tag = (event.target.value ?? '').trim();
      if (tag && styleData?.co_relation[tag]) {
        const findStyle = Object.keys(styleData?.co_relation[tag]);
        setStyles(findStyle);
      } else {
        const addTags = creteSong?.tags ? creteSong?.tags.split(',') : [];
        const tagStyles = Object.keys(
          styleData?.co_relation[addTags.pop()] ?? {},
        );
        tagStyles.length
          ? setStyles(tagStyles)
          : setRandomStyles(styleData?.styles);
      }
      setInputStyle(event.target.value);
    }
  };

  const handleInputStyleKeyPress = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === 'Enter' && inputStyle.trim()) {
      addTag(inputStyle.trim());
      setInputStyle('');
      event.preventDefault(); // Prevents new line from being added in textarea
    }
  };

  const handleToggle = () => {
    dispatch(
      contextData({
        type: CREATE_SONG_TYPE,
        payload: { ...creteSong, custom: !creteSong?.custom },
      }),
    );
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      if (fileURL && file?.name) {
        uploadSong({
          title: file?.name,
          audio: file,
        });
      }
    }
  };

  const clearExtend = () => {
    dispatch(
      contextData({
        type: CREATE_SONG_TYPE,
        payload: {},
      }),
    );
  };

  const refreshStyle = () => {
    setRandomStyles(styleData?.styles);
  };

  useEffect(() => {
    const maxHeight =
      window.innerHeight > 800
        ? window.innerHeight
        : window.innerHeight - 90 - 30;
    seMaxHight(maxHeight);
    if (uploadSongResult?.isSuccess && uploadSongResult?.data?.success) {
      dispatch(addCurrentTrack(uploadSongResult?.data?.data));
      uploadSongResult.reset();
    }
  }, []);

  return (
    <div
      className="md:w-[350px] lg:w-[350px]"
      style={{
        maxHeight: maxHeight,
        overflowY: 'auto',
      }}
    >
      <div
        className={`max-sm:basis-full max-sm:w-full max-sm:mb-7 max-sm:flex-col lg:h-[calc(100vh-90px)]] relative flex bg-[#f0f0f0] p-4 pt-[70px] xs:flex-col xs:gap-8 xs:p-4 sm:h-[30%] sm:w-full sm:flex-col sm:gap-8 sm:p-4 md:h-[calc(100vh-80px)] md:flex-col md:gap-8 lg:flex-col lg:gap-8`}
      >
        <div className="flex flex-col gap-4">
          {/* Custom Section */}
          <div className="flex justify-between">
            <div className="flex items-center gap-2">
              <div
                onClick={handleToggle}
                className={`flex h-6 w-10 cursor-pointer items-center rounded-full border-2 border-black p-1 transition-colors duration-300 ${creteSong?.custom ? 'bg-white' : 'bg-gray-100'}`}
              >
                <span
                  className={`h-4 w-4 transform rounded-full shadow-md transition-transform duration-300 ${creteSong?.custom ? 'translate-x-3 bg-blue-500' : 'bg-black'}`}
                />
              </div>
              <span
                className={`${creteSong?.custom ? 'text-gray-900' : 'text-gray-500'} text-xl font-medium`}
              >
                Custom
              </span>
            </div>
            <div className="flex items-center text-gray-700">
              <GradientCoinIcon size={35} />
              <span className="text-xl font-medium">
                {data?.subscription?.songsRemain}
              </span>
            </div>
          </div>
          {/* Upload Section */}
          <div className="flex">
            {!uploadSongResult?.isLoading ? (
              <>
                <button
                  onClick={handleButtonClick}
                  className={`flex items-center gap-4 pl-2 text-xl font-medium text-gray-900`}
                >
                  <UPloadIcon />
                  Upload Audio
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="audio/*"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                />
              </>
            ) : (
              <>
                <Loading type="btn" />
                Audio Uploading
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col space-y-2">
          {/* Style Section */}
          <div className="">
            <span
              className={`text-md relative mb-2 flex items-center font-medium ${creteSong?.custom ? 'text-gray-900' : 'text-gray-500'} `}
            >
              Style
              <span className="ml-1">
                <TooltipWrapper
                  className="w-[300px]"
                  content="Describe the style of the music that you want, e.g: trap, pop, swing, ambient, vocaloid, guitar"
                >
                  <InfoIcon color={creteSong?.custom ? '#111827' : '#6b7280'} />
                </TooltipWrapper>
              </span>
              <button
                onClick={refreshStyle}
                className="absolute right-0 rounded-full bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] px-2 py-0.5 text-sm font-normal text-white"
              >
                Refresh
              </button>
            </span>
            <div
              className={`mb-2 w-full rounded-md bg-gray-50 p-2 pb-0 ${creteSong?.validation?.error?.tags && 'border-2 border-red-500'}`}
            >
              <input
                name="style"
                placeholder="Enter Style of Music...."
                value={inputStyle}
                onChange={handleInputChange}
                onKeyUp={handleInputStyleKeyPress}
                disabled={!creteSong?.custom}
                className="w-full resize-none rounded bg-gray-50 p-2 outline-none"
              ></input>
              <div className="flex flex-wrap gap-2">
                {(creteSong?.tags ? creteSong?.tags.split(',') : []).map(
                  (tag: any) => (
                    <div
                      key={tag}
                      onClick={() => removeTag(tag)}
                      className="flex cursor-pointer items-center justify-between gap-1 rounded bg-gray-200 px-2 py-1 text-sm"
                    >
                      <span>{tag}</span>
                      <span onClick={() => removeTag(tag)}>
                        <CrossXIcon size={12} color="darkred" />
                      </span>
                    </div>
                  ),
                )}
              </div>
              <div className="mt-2 flex h-12 w-full gap-1 overflow-x-auto overflow-y-hidden xs:h-10 sm:h-10">
                {(styles || []).map((tag: string, index: number) => (
                  <button
                    key={tag + index}
                    onClick={() => addStyle(tag.trim())}
                    className="flex h-7 w-full cursor-pointer items-center justify-between text-nowrap rounded-full bg-gray-200 px-2 text-center text-sm"
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <span className="text-xs text-red-500">
                {creteSong?.validation?.error?.tags?.[0]}
              </span>
            </div>
          </div>

          {/* Title Section */}
          <div className="flex flex-col">
            <span
              className={`text-md mb-2 flex items-center font-medium ${creteSong?.custom ? 'text-gray-900' : 'text-gray-500'} `}
            >
              Title
              <span className="ml-1 cursor-pointer">
                <TooltipWrapper
                  className="max-w-[300px]"
                  content="Give your song title for sharing"
                >
                  <InfoIcon color={creteSong?.custom ? '#111827' : '#6b7280'} />
                </TooltipWrapper>
              </span>
            </span>
            <div
              className={`w-full rounded bg-gray-50 p-2 ${creteSong?.validation?.error?.title && 'border-2 border-red-500'}`}
            >
              <textarea
                name="title"
                value={creteSong?.title}
                onChange={handleInputChange}
                placeholder="Give Your Song A Beautiful Title......."
                className="w-full resize-none bg-gray-50 outline-none"
                disabled={!creteSong?.custom}
              ></textarea>
              <span className="text-xs text-red-500">
                {creteSong?.validation?.error?.title?.[0]}
              </span>
            </div>
          </div>

          {/* Extend Section */}
          {creteSong?.extend && (
            <div className="flex flex-col">
              <div className="relative mb-2 flex gap-2">
                <span
                  className={`text-md flex items-center font-medium text-gray-900`}
                >
                  Extend From
                </span>
                <span>
                  <input
                    type="text"
                    className="w-20 rounded px-2 py-1 xs:w-28 sm:w-28"
                    name="continue_at"
                    value={
                      creteSong?.continue_at ||
                      creteSong?.extend?.metadata?.duration
                    }
                    onChange={handleInputChange}
                  />
                </span>
                <button
                  className="absolute right-1 rounded-full bg-gray-50 p-2"
                  onClick={clearExtend}
                >
                  <CrossXIcon size={12} color="darkred" />
                </button>
              </div>

              <div className={`w-full`}>
                <SongCard
                  variant="extend"
                  data={creteSong?.extend}
                  link="/songs"
                />
              </div>
            </div>
          )}
        </div>

        <div
          className={`${creteSong?.extend ? 'bottom-8' : 'bottom-16'} left-16 text-center md:absolute md:left-6 lg:left-8`}
        >
          <div
            className={`flex w-full flex-col items-center justify-center ${maxHeight > 800 ? 'gap-4' : 'gap-0'}`}
          >
            <span className="rounded-md bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] px-4 py-2 text-xl font-normal text-white">
              Credits Left: {data?.subscription?.creditsRemain}/
              {data?.subscription?.creditsLimit}
            </span>
            <div className="mt-4 flex justify-center space-x-4">
              <span>
                <FacebookIcon />
              </span>
              <span>
                <TwitterIcon />
              </span>
              <span>
                <InstagramIcon />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
