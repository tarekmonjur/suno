'use client';

interface IIcon {
  gradient?: boolean;
  size?: number | undefined;
  color?: string;
}

export const HomeIcon = ({
  gradient = false,
  size = 28,
  color = '#232323',
}: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 17C14.2005 17.6224 13.1503 18 12 18C10.8498 18 9.79953 17.6224 9 17"
        stroke={gradient ? 'url(#paint0_linear_624_597)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M2.35139 13.2135C1.99837 10.9162 1.82186 9.76763 2.25617 8.74938C2.69047 7.73112 3.65403 7.03443 5.58114 5.64106L7.02099 4.6C9.41829 2.86667 10.617 2 12 2C13.3831 2 14.5817 2.86667 16.979 4.6L18.4189 5.64106C20.346 7.03443 21.3096 7.73112 21.7439 8.74938C22.1782 9.76763 22.0017 10.9162 21.6486 13.2135L21.3476 15.1724C20.8472 18.4289 20.5969 20.0572 19.429 21.0286C18.2611 22 16.5537 22 13.1388 22H10.8612C7.44634 22 5.73891 22 4.571 21.0286C3.40309 20.0572 3.15287 18.4289 2.65243 15.1724L2.35139 13.2135Z"
        stroke={gradient ? 'url(#paint1_linear_624_597)' : color}
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      {gradient && (
        <defs>
          <linearGradient
            id="paint0_linear_624_597"
            x1="14.7269"
            y1="17.3298"
            x2="9.40192"
            y2="17.3298"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_624_597"
            x1="21.0898"
            y1="8.59506"
            x2="3.33975"
            y2="8.59506"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
        </defs>
      )}
    </svg>
  );
};

export const CreateIcon = ({
  gradient = false,
  size = 30,
  color = '#232323',
}: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.08938 14.999C5.71097 14.1484 5.5 13.2021 5.5 12.2049C5.5 8.50135 8.41015 5.49902 12 5.49902C15.5899 5.49902 18.5 8.50135 18.5 12.2049C18.5 13.2021 18.289 14.1484 17.9106 14.999"
        stroke={gradient ? 'url(#paint0_linear_1312_1371)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M12 1.99902V2.99902"
        stroke={gradient ? 'url(#paint1_linear_1312_1371)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M22 11.999H21"
        stroke={gradient ? 'url(#paint2_linear_1312_1371)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M3 11.999H2"
        stroke={gradient ? 'url(#paint3_linear_1312_1371)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M19.0704 4.92773L18.3633 5.63484"
        stroke={gradient ? 'url(#paint4_linear_1312_1371)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M5.6368 5.63582L4.92969 4.92871"
        stroke={gradient ? 'url(#paint5_linear_1312_1371)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14.5165 19.3055C15.5269 18.9786 15.9321 18.0538 16.0461 17.1236C16.0801 16.8458 15.8515 16.6152 15.5715 16.6152L8.47637 16.6154C8.18677 16.6155 7.95419 16.8612 7.98877 17.1488C8.10042 18.0771 8.38222 18.7553 9.45297 19.3055M14.5165 19.3055C14.5165 19.3055 9.62923 19.3055 9.45297 19.3055M14.5165 19.3055C14.395 21.2505 13.8333 22.0207 12.0063 21.9991C10.0521 22.0352 9.60255 21.0831 9.45297 19.3055"
        stroke={gradient ? 'url(#paint6_linear_1312_1371)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      {gradient && (
        <defs>
          <linearGradient
            id="paint0_linear_1312_1371"
            x1="17.9083"
            y1="8.63167"
            x2="6.37084"
            y2="8.63167"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_1312_1371"
            x1="12.9545"
            y1="2.32878"
            x2="12.067"
            y2="2.32878"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint2_linear_1312_1371"
            x1="21.9545"
            y1="12.3288"
            x2="21.067"
            y2="12.3288"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint3_linear_1312_1371"
            x1="2.95449"
            y1="12.3288"
            x2="2.06699"
            y2="12.3288"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint4_linear_1312_1371"
            x1="19.0382"
            y1="5.16091"
            x2="18.4106"
            y2="5.16091"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint5_linear_1312_1371"
            x1="5.60461"
            y1="5.16188"
            x2="4.97706"
            y2="5.16188"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint6_linear_1312_1371"
            x1="15.6825"
            y1="18.3909"
            x2="8.52555"
            y2="18.3909"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
        </defs>
      )}
    </svg>
  );
};

export const LibraryIcon = ({
  gradient = false,
  size = 28,
  color = '#232323',
}: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 3H20"
        stroke={gradient ? `url(#paint0_linear_1312_1468` : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M2 10H15"
        stroke={gradient ? 'url(#paint1_linear_1312_1468)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M2 17H9"
        stroke={gradient ? 'url(#paint2_linear_1312_1468)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M18.25 19C18.25 20.6569 16.8509 22 15.125 22C13.3991 22 12 20.6569 12 19C12 17.3431 13.3991 16 15.125 16C16.8509 16 18.25 17.3431 18.25 19ZM18.25 19V10C18.6667 10.6 19 13.12 22 13.6"
        stroke={gradient ? 'url(#paint3_linear_1312_1468)' : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      {gradient && (
        <defs>
          <linearGradient
            id="paint0_linear_1312_1468"
            x1="19.1808"
            y1="3.32975"
            x2="3.20578"
            y2="3.32975"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_1312_1468"
            x1="14.4083"
            y1="10.3298"
            x2="2.87084"
            y2="10.3298"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint2_linear_1312_1468"
            x1="8.68141"
            y1="17.3298"
            x2="2.46891"
            y2="17.3298"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint3_linear_1312_1468"
            x1="21.5449"
            y1="13.957"
            x2="12.6699"
            y2="13.957"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
        </defs>
      )}
    </svg>
  );
};

export const ExploreIcon = ({
  gradient = false,
  size = 30,
  color = '#232323',
}: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.4014 8.29796L15.3213 7.32465C16.2075 7.02924 16.6507 6.88153 16.8846 7.11544C17.1185 7.34935 16.9708 7.79247 16.6753 8.67871L15.702 11.5986C15.1986 13.1088 14.9469 13.8639 14.4054 14.4054C13.8639 14.9469 13.1088 15.1986 11.5986 15.702L8.67871 16.6753C7.79247 16.9708 7.34935 17.1185 7.11544 16.8846C6.88153 16.6507 7.02924 16.2075 7.32465 15.3213L8.29796 12.4014C8.80136 10.8912 9.05306 10.1361 9.59457 9.59457C10.1361 9.05306 10.8912 8.80136 12.4014 8.29796Z"
        stroke={gradient ? `url(#paint0_linear_1312_1390)` : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M11.9996 12L11.9932 12.0064"
        stroke={gradient ? `url(#paint1_linear_1312_1390)` : color}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z"
        stroke={gradient ? `url(#paint2_linear_1312_1390)` : color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      {gradient && (
        <defs>
          <linearGradient
            id="paint0_linear_1312_1390"
            x1="16.5449"
            y1="10.2975"
            x2="7.66988"
            y2="10.2975"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_1312_1390"
            x1="11.9993"
            y1="12.0021"
            x2="11.9936"
            y2="12.0021"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
          <linearGradient
            id="paint2_linear_1312_1390"
            x1="20.6353"
            y1="8.76531"
            x2="3.77276"
            y2="8.76531"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#24AFD5" />
            <stop offset="0.510417" stop-color="#3E41F1" />
            <stop offset="1" stop-color="#E2335E" />
          </linearGradient>
        </defs>
      )}
    </svg>
  );
};

export const TriangleIcon = () => {
  return (
    <svg
      width="15"
      height="8"
      viewBox="0 0 15 8"
      fill="url(#paint0_linear_1312_1493)"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.5 0L0 8H15L7.5 0Z"
        fill="url(#paint0_linear_1312_1493)"
        stroke-width="1.5"
      />
      <defs>
        <linearGradient
          id="paint0_linear_1312_1493"
          x1="14.3173"
          y1="2.63802"
          x2="1.00481"
          y2="2.63802"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

// region PROFILE ICON
export const ProfileIcon = ({ color = '#141B34', size = 30 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.78256 11.8843C2.68218 12.5293 -0.20294 13.8463 1.55429 15.4942C2.41269 16.2992 3.36871 16.875 4.57067 16.875H11.4293C12.6313 16.875 13.5873 16.2992 14.4457 15.4942C16.2029 13.8463 13.3178 12.5293 12.2174 11.8843C9.63704 10.3719 6.36293 10.3719 3.78256 11.8843Z"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M11.5 4.625C11.5 6.558 9.93296 8.125 8 8.125C6.067 8.125 4.5 6.558 4.5 4.625C4.5 2.692 6.067 1.125 8 1.125C9.93296 1.125 11.5 2.692 11.5 4.625Z"
        stroke={color}
        stroke-width="1.5"
      />
    </svg>
  );
};

export const NotificationIcon = ({ color = '#141B34', size = 30 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.29864 9.57585C4.23741 10.7392 4.3078 11.9775 3.26844 12.757C2.7847 13.1199 2.5 13.6892 2.5 14.2939C2.5 15.1257 3.1515 15.8334 4 15.8334H16C16.8485 15.8334 17.5 15.1257 17.5 14.2939C17.5 13.6892 17.2153 13.1199 16.7316 12.757C15.6922 11.9775 15.7626 10.7392 15.7013 9.57585C15.5418 6.54355 13.0365 4.16669 10 4.16669C6.96347 4.16669 4.45823 6.54354 4.29864 9.57585Z"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M8.75 2.60419C8.75 3.29455 9.30967 4.16669 10 4.16669C10.6903 4.16669 11.25 3.29455 11.25 2.60419C11.25 1.91383 10.6903 1.66669 10 1.66669C9.30967 1.66669 8.75 1.91383 8.75 2.60419Z"
        stroke="#141B34"
        stroke-width="1.5"
      />
      <path
        d="M12.5 15.8333C12.5 17.2141 11.3807 18.3333 10 18.3333C8.61925 18.3333 7.5 17.2141 7.5 15.8333"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export const PrivacyIcon = ({ color = '#141B34', size = 30 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9.99818 1.66669C7.4917 1.66669 5.86649 3.34918 3.94443 3.96244C3.16292 4.2118 2.77215 4.33647 2.61401 4.51223C2.45587 4.68799 2.40956 4.94481 2.31694 5.45846C1.32587 10.955 3.49209 16.0367 8.65826 18.0146C9.21334 18.2271 9.49084 18.3334 10.0009 18.3334C10.5109 18.3334 10.7885 18.2271 11.3435 18.0146C16.5093 16.0366 18.6735 10.955 17.6822 5.45846C17.5895 4.94472 17.5432 4.68785 17.385 4.5121C17.2268 4.33634 16.8361 4.21173 16.0546 3.96251C14.1318 3.34931 12.5048 1.66669 9.99818 1.66669Z"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M8.61392 8.64911C7.71396 8.64911 7.26396 9.29911 7.16396 9.69911C7.06396 10.0991 7.06396 11.5491 7.12396 12.1491C7.32396 12.8991 7.82396 13.2091 8.31396 13.3091C8.76392 13.3491 10.6639 13.3341 11.2139 13.3341C12.0139 13.3491 12.6139 13.0491 12.8639 12.1491C12.9139 11.8491 12.9639 10.1991 12.8389 9.69911C12.5739 8.89911 11.9139 8.64911 11.4139 8.64911H8.61392Z"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M8.54199 8.29876C8.54199 8.24876 8.54883 7.96091 8.54999 7.59876C8.55108 7.26786 8.52199 6.94876 8.67999 6.65676C9.27199 5.47876 10.972 5.59876 11.392 6.79876C11.4647 6.99633 11.4692 7.30953 11.467 7.59876C11.4642 7.96834 11.472 8.29876 11.472 8.29876"
        stroke="#141B34"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </svg>
  );
};

export const SubscriptionIcon = ({ color = '#141B34', size = 30 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18.3337 10C18.3337 14.6024 14.6027 18.3334 10.0003 18.3334C5.39795 18.3334 1.66699 14.6024 1.66699 10C1.66699 5.39765 5.39795 1.66669 10.0003 1.66669C14.6027 1.66669 18.3337 5.39765 18.3337 10Z"
        stroke={color}
        stroke-width="1.5"
      />
      <path
        d="M12.2588 8.38585C12.1762 7.7503 11.4465 6.72345 10.1343 6.72343C8.60966 6.7234 7.96812 7.56782 7.83795 7.99003C7.63486 8.55477 7.67548 9.71585 9.46257 9.84244C11.6965 10.0008 12.5914 10.2644 12.4776 11.6316C12.3637 12.9987 11.1184 13.2941 10.1343 13.2624C9.15016 13.2308 7.54002 12.7787 7.47754 11.5627M9.97816 5.83331V6.72645M9.97816 13.2542V14.1666"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </svg>
  );
};

// region SIGNOUT ICON
export const SignOutIcon = ({ color = '#141B34', size = 30 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      fill={color}
      viewBox="0 0 1024 1024"
    >
      <path d="M868 732h-70.3c-4.8 0-9.3 2.1-12.3 5.8-7 8.5-14.5 16.7-22.4 24.5a353.84 353.84 0 0 1-112.7 75.9A352.8 352.8 0 0 1 512.4 866c-47.9 0-94.3-9.4-137.9-27.8a353.84 353.84 0 0 1-112.7-75.9 353.28 353.28 0 0 1-76-112.5C167.3 606.2 158 559.9 158 512s9.4-94.2 27.8-137.8c17.8-42.1 43.4-80 76-112.5s70.5-58.1 112.7-75.9c43.6-18.4 90-27.8 137.9-27.8 47.9 0 94.3 9.3 137.9 27.8 42.2 17.8 80.1 43.4 112.7 75.9 7.9 7.9 15.3 16.1 22.4 24.5 3 3.7 7.6 5.8 12.3 5.8H868c6.3 0 10.2-7 6.7-12.3C798 160.5 663.8 81.6 511.3 82 271.7 82.6 79.6 277.1 82 516.4 84.4 751.9 276.2 942 512.4 942c152.1 0 285.7-78.8 362.3-197.7 3.4-5.3-.4-12.3-6.7-12.3zm88.9-226.3L815 393.7c-5.3-4.2-13-.4-13 6.3v76H488c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h314v76c0 6.7 7.8 10.5 13 6.3l141.9-112a8 8 0 0 0 0-12.6z" />
    </svg>
  );
};

export const BarIcon = ({ color = '#141B34', size = 30 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 25 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="25" height="4" rx="1" fill={color} />
      <rect y="9" width="25" height="4" rx="1" fill={color} />
      <rect y="18" width="25" height="4" rx="1" fill={color} />
    </svg>
  );
};

export const CrossIcon = ({ color = '#141B34', size = 30 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.7494 15L9.75 9M9.75064 15L15.75 9"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M22.75 12C22.75 6.47715 18.2728 2 12.75 2C7.22715 2 2.75 6.47715 2.75 12C2.75 17.5228 7.22715 22 12.75 22C18.2728 22 22.75 17.5228 22.75 12Z"
        stroke={color}
        stroke-width="1.5"
      />
    </svg>
  );
};

export const PlayRoundIcon = ({ color = 'white', size = 30 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 29 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14.4998 26.5834C21.1733 26.5834 26.5832 21.1735 26.5832 14.5C26.5832 7.82658 21.1733 2.41669 14.4998 2.41669C7.8264 2.41669 2.4165 7.82658 2.4165 14.5C2.4165 21.1735 7.8264 26.5834 14.4998 26.5834Z"
        stroke={color}
        stroke-width="2"
      />
      <path
        d="M18.6723 14.977C18.4893 15.7343 17.6242 16.2695 15.8941 17.3398C14.2216 18.3744 13.3854 18.8918 12.7114 18.6838C12.4327 18.5978 12.179 18.4346 11.9742 18.2096C11.479 17.6656 11.479 16.6103 11.479 14.5C11.479 12.3896 11.479 11.3344 11.9742 10.7903C12.179 10.5654 12.4327 10.4021 12.7114 10.3162C13.3854 10.1082 14.2216 10.6255 15.8941 11.6602C17.6242 12.7305 18.4893 13.2657 18.6723 14.0229C18.7479 14.3355 18.7479 14.6644 18.6723 14.977Z"
        stroke={color}
        stroke-width="2"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export const PlayIcon = ({ color = 'white', size = 24 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18.8906 12.8461C18.5371 14.1891 16.8667 15.1381 13.5257 17.0362C10.296 18.871 8.6812 19.7885 7.37983 19.4197C6.8418 19.2672 6.35159 18.9777 5.95624 18.5788C5 17.614 5 15.7427 5 12.0001C5 8.25746 5 6.38616 5.95624 5.42138C6.35159 5.02251 6.8418 4.73294 7.37983 4.58048C8.6812 4.21171 10.296 5.12913 13.5257 6.96399C16.8667 8.86203 18.5371 9.81106 18.8906 11.1541C19.0365 11.7085 19.0365 12.2917 18.8906 12.8461Z"
        stroke={color}
        stroke-width="2"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export const OptionIcon = ({ color = 'white', size = 24 }: IIcon) => {
  return (
    <svg
      width={size}
      height="5"
      viewBox="0 0 24 5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="2.6087" cy="2.5" rx="2.6087" ry="2.5" fill={color} />
      <ellipse cx="11.9998" cy="2.5" rx="2.6087" ry="2.5" fill={color} />
      <ellipse cx="21.3914" cy="2.5" rx="2.6087" ry="2.5" fill={color} />
    </svg>
  );
};

export const LikeIcon = ({ color = '#232323', size = 24 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 12.5001C2 11.3955 2.89543 10.5001 4 10.5001C5.65685 10.5001 7 11.8432 7 13.5001L7 17.5001C7 19.157 5.65685 20.5001 4 20.5001C2.89543 20.5001 2 19.6047 2 18.5001L2 12.5001Z"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M15.4787 7.80632L15.2124 8.6664C14.9942 9.37117 14.8851 9.72355 14.969 10.0019C15.0369 10.227 15.1859 10.4211 15.389 10.5488C15.64 10.7066 16.0197 10.7066 16.7791 10.7066L17.1831 10.7066C19.7532 10.7066 21.0382 10.7066 21.6452 11.4674C21.7145 11.5543 21.7762 11.6468 21.8296 11.7438C22.2965 12.5922 21.7657 13.7352 20.704 16.0212C19.7297 18.119 19.2425 19.1679 18.338 19.7853C18.2505 19.845 18.1605 19.9014 18.0683 19.9542C17.116 20.5001 15.9362 20.5001 13.5764 20.5001L13.0646 20.5001C10.2057 20.5001 8.77628 20.5001 7.88814 19.6396C7 18.779 7 17.394 7 14.624L7 13.6504C7 12.1947 7 11.4669 7.25834 10.8007C7.51668 10.1345 8.01135 9.5867 9.00069 8.49118L13.0921 3.96062C13.1947 3.847 13.246 3.79018 13.2913 3.75081C13.7135 3.38334 14.3652 3.4247 14.7344 3.84241C14.774 3.88716 14.8172 3.94997 14.9036 4.0756C15.0388 4.27211 15.1064 4.37037 15.1654 4.46771C15.6928 5.33919 15.8524 6.37442 15.6108 7.35721C15.5838 7.46698 15.5488 7.58016 15.4787 7.80632Z"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export const SharedIcon = ({ color = '#232323', size = 24 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.1002 3.00006C7.45057 3.00663 5.53942 3.09623 4.31806 4.3176C3 5.63565 3 7.75704 3 11.9998C3 16.2426 3 18.364 4.31806 19.682C5.63611 21.0001 7.7575 21.0001 12.0003 21.0001C16.243 21.0001 18.3644 21.0001 19.6825 19.682C20.9038 18.4607 20.9934 16.5495 21 12.8999"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M20.9995 6.02511L20 6.02258C16.2634 6.01313 14.3951 6.0084 13.0817 6.95247C12.6452 7.2662 12.2622 7.64826 11.9474 8.08394C11 9.39497 11 11.2633 11 14.9999M20.9995 6.02511C21.0062 5.86248 20.9481 5.69887 20.8251 5.55315C20.0599 4.64668 18.0711 2.99982 18.0711 2.99982M20.9995 6.02511C20.9934 6.17093 20.9352 6.31597 20.8249 6.44663C20.0596 7.35292 18.0711 8.99982 18.0711 8.99982"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export const ClockIcon = ({ color = 'white', size = 16 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_775_930)">
        <path
          d="M7.99967 14.6666C11.6816 14.6666 14.6663 11.6818 14.6663 7.99992C14.6663 4.31802 11.6816 1.33325 7.99967 1.33325C4.31778 1.33325 1.33301 4.31802 1.33301 7.99992C1.33301 11.6818 4.31778 14.6666 7.99967 14.6666Z"
          stroke={color}
          stroke-width="1.5"
        />
        <path
          d="M8 5.33325V7.99992L9.33333 9.33325"
          stroke={color}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_775_930">
          <rect width={size} height={size} fill={color} />
        </clipPath>
      </defs>
    </svg>
  );
};

export const PlaySongIcon = ({ color, size = 40 }: IIcon) => {
  'use client';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="20" cy="20" r="20" fill="white" />
      <path
        d="M26.8906 20.846C26.5371 22.189 24.8667 23.138 21.5257 25.0361C18.296 26.8709 16.6812 27.7884 15.3798 27.4196C14.8418 27.2671 14.3516 26.9776 13.9562 26.5787C13 25.6139 13 23.7426 13 20C13 16.2574 13 14.3861 13.9562 13.4213C14.3516 13.0225 14.8418 12.7329 15.3798 12.5804C16.6812 12.2117 18.296 13.1291 21.5257 14.9639C24.8667 16.862 26.5371 17.811 26.8906 19.154C27.0365 19.7084 27.0365 20.2916 26.8906 20.846Z"
        stroke={color ?? 'url(#paint0_linear_775_864)'}
        stroke-width="2"
        stroke-linejoin="round"
      />
      <defs>
        <linearGradient
          id={color ?? 'paint0_linear_775_864'}
          x1="16.4079"
          y1="27.5"
          x2="16.4079"
          y2="12.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#E2335E" />
          <stop offset="1" stop-color="#FF99B2" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const GlobeIcon = ({ color = '#868686', size = 24 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
        stroke={color}
        stroke-width="1.5"
      />
      <path
        d="M8 12C8 18 12 22 12 22C12 22 16 18 16 12C16 6 12 2 12 2C12 2 8 6 8 12Z"
        stroke={color}
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <path
        d="M21 15H3"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M21 9H3"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

/** 
 // #region MUTE ICON
 * @param param0
 * @returns
 */
export const MuteIcon = () => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22 22L2 2"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 10C17.6296 10.7667 18 11.7054 18 12.7195C18 13.1635 17.929 13.593 17.7963 14"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 8C21.2508 9.22951 22 10.7952 22 12.5C22 13.9164 21.4829 15.2367 20.5906 16.348"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 14C14 17.1452 14 19.5313 13.074 19.9227C12.1481 20.3141 11.0583 19.2021 8.8787 16.9781C7.7499 15.8264 7.106 15.5713 5.5 15.5713C4.3879 15.5713 3.02749 15.7187 2.33706 14.6643C2 14.1496 2 13.4331 2 12C2 10.5669 2 9.85038 2.33706 9.33566C3.02749 8.28131 4.3879 8.42869 5.5 8.42869C6.60725 8.42869 7.3569 8.43869 7.96 7.96M14 9.5C14 6.3548 14.026 4.46866 13.1 4.0773C12.3292 3.75147 11.5323 4.46765 10 6"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** 
 // #region UNMUTE ICON
 * @param param0
 * @returns
 */
export const UnMutedIcon = () => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17 10C17.6296 10.7667 18 11.7054 18 12.7195C18 13.1635 17.929 13.593 17.7963 14"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M20 8C21.2508 9.22951 22 10.7952 22 12.5C22 13.9164 21.4829 15.2367 20.5906 16.348"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14 14C14 17.1452 14 19.5313 13.074 19.9227C12.1481 20.3141 11.0583 19.2021 8.8787 16.9781C7.7499 15.8264 7.106 15.5713 5.5 15.5713C4.3879 15.5713 3.02749 15.7187 2.33706 14.6643C2 14.1496 2 13.4331 2 12C2 10.5669 2 9.85038 2.33706 9.33566C3.02749 8.28131 4.3879 8.42869 5.5 8.42869C6.60725 8.42869 7.3569 8.43869 7.96 7.96M14 9.5C14 6.3548 14.026 4.46866 13.1 4.0773C12.3292 3.75147 11.5323 4.46765 10 6"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

/** 
 // #region LIKED ICON TOGGLE
 * @param param0
 * @returns
 */
export const LikedIconToggle = ({ size = 30, isLiked = false }: any) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isLiked ? 'white' : 'none'}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 12.5C2 11.3954 2.89543 10.5 4 10.5C5.65685 10.5 7 11.8431 7 13.5V17.5C7 19.1569 5.65685 20.5 4 20.5C2.89543 20.5 2 19.6046 2 18.5V12.5Z"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M15.4787 7.80626L15.2124 8.66634C14.9942 9.37111 14.8851 9.72349 14.969 10.0018C15.0369 10.2269 15.1859 10.421 15.389 10.5487C15.64 10.7065 16.0197 10.7065 16.7791 10.7065H17.1831C19.7532 10.7065 21.0382 10.7065 21.6452 11.4673C21.7145 11.5542 21.7762 11.6467 21.8296 11.7437C22.2965 12.5921 21.7657 13.7351 20.704 16.0211C19.7297 18.1189 19.2425 19.1678 18.338 19.7852C18.2505 19.8449 18.1605 19.9013 18.0683 19.9541C17.116 20.5 15.9362 20.5 13.5764 20.5H13.0646C10.2057 20.5 8.77628 20.5 7.88814 19.6395C7 18.7789 7 17.3939 7 14.6239V13.6503C7 12.1946 7 11.4668 7.25834 10.8006C7.51668 10.1344 8.01135 9.58664 9.00069 8.49112L13.0921 3.96056C13.1947 3.84694 13.246 3.79012 13.2913 3.75075C13.7135 3.38328 14.3652 3.42464 14.7344 3.84235C14.774 3.8871 14.8172 3.94991 14.9036 4.07554C15.0388 4.27205 15.1064 4.37031 15.1654 4.46765C15.6928 5.33913 15.8524 6.37436 15.6108 7.35715C15.5838 7.46692 15.5488 7.5801 15.4787 7.80626Z"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

/** 
 // #region SHARE ICON TOGGLE 
 * @param param0
 * @returns
 */
export const ShareIconToggle = ({ isShared = false }) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={isShared ? 'white' : 'none'}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.1002 3C7.45057 3.00657 5.53942 3.09617 4.31806 4.31754C3 5.63559 3 7.75698 3 11.9997C3 16.2425 3 18.3639 4.31806 19.6819C5.63611 21 7.7575 21 12.0003 21C16.243 21 18.3644 21 19.6825 19.6819C20.9038 18.4606 20.9934 16.5494 21 12.8998"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M20.9995 6.02505L20 6.02252C16.2634 6.01307 14.3951 6.00834 13.0817 6.95241C12.6452 7.26614 12.2622 7.6482 11.9474 8.08388C11 9.39491 11 11.2632 11 14.9998M20.9995 6.02505C21.0062 5.86242 20.9481 5.69881 20.8251 5.55309C20.0599 4.64662 18.0711 2.99976 18.0711 2.99976M20.9995 6.02505C20.9934 6.17087 20.9352 6.31591 20.8249 6.44657C20.0596 7.35286 18.0711 8.99976 18.0711 8.99976"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

/** 
 // #region SOCIAl MEDIA ICON 
 * @param param0
 * @returns
 */

export const SocialMediaIcon = () => {
  return (
    <svg
      width="160"
      height="40"
      viewBox="0 0 160 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_789_8643)">
        <path
          d="M150.625 0H129.375C124.197 0 120 4.19733 120 9.375V30.625C120 35.8027 124.197 40 129.375 40H150.625C155.803 40 160 35.8027 160 30.625V9.375C160 4.19733 155.803 0 150.625 0Z"
          fill="url(#paint0_radial_789_8643)"
        />
        <path
          d="M150.625 0H129.375C124.197 0 120 4.19733 120 9.375V30.625C120 35.8027 124.197 40 129.375 40H150.625C155.803 40 160 35.8027 160 30.625V9.375C160 4.19733 155.803 0 150.625 0Z"
          fill="url(#paint1_radial_789_8643)"
        />
        <path
          d="M140.001 4.375C135.758 4.375 135.225 4.39359 133.559 4.46938C131.895 4.54563 130.76 4.80891 129.766 5.19531C128.739 5.59438 127.867 6.12828 126.998 6.99703C126.129 7.86562 125.595 8.73734 125.195 9.76469C124.808 10.7584 124.544 11.8944 124.469 13.557C124.395 15.2238 124.375 15.7566 124.375 20.0002C124.375 24.2438 124.394 24.7747 124.469 26.4412C124.546 28.1047 124.809 29.2402 125.195 30.2336C125.595 31.2614 126.129 32.1331 126.997 33.0016C127.866 33.8708 128.737 34.4059 129.764 34.805C130.759 35.1914 131.894 35.4547 133.557 35.5309C135.224 35.6067 135.756 35.6253 140 35.6253C144.243 35.6253 144.774 35.6067 146.441 35.5309C148.104 35.4547 149.241 35.1914 150.235 34.805C151.263 34.4059 152.133 33.8708 153.001 33.0016C153.87 32.1331 154.404 31.2614 154.805 30.2341C155.189 29.2402 155.452 28.1044 155.531 26.4416C155.605 24.775 155.625 24.2438 155.625 20.0002C155.625 15.7566 155.605 15.2241 155.531 13.5573C155.452 11.8939 155.189 10.7586 154.805 9.76516C154.404 8.73734 153.87 7.86562 153.001 6.99703C152.132 6.12797 151.263 5.59406 150.234 5.19547C149.238 4.80891 148.102 4.54547 146.439 4.46938C144.772 4.39359 144.241 4.375 139.997 4.375H140.001ZM138.6 7.19078C139.016 7.19016 139.48 7.19078 140.001 7.19078C144.173 7.19078 144.668 7.20578 146.315 7.28063C147.839 7.35031 148.666 7.60484 149.216 7.81875C149.946 8.10188 150.465 8.44047 151.012 8.9875C151.559 9.53438 151.897 10.0552 152.181 10.7844C152.395 11.3344 152.65 12.1613 152.719 13.6847C152.794 15.3319 152.81 15.8266 152.81 19.9966C152.81 24.1666 152.794 24.6614 152.719 26.3084C152.65 27.8319 152.395 28.6587 152.181 29.2089C151.898 29.9381 151.559 30.4573 151.012 31.0039C150.465 31.5508 149.946 31.8892 149.216 32.1725C148.666 32.3873 147.839 32.6413 146.315 32.7109C144.668 32.7858 144.173 32.802 140.001 32.802C135.829 32.802 135.335 32.7858 133.688 32.7109C132.164 32.6406 131.337 32.3861 130.786 32.1722C130.057 31.8889 129.536 31.5505 128.989 31.0036C128.442 30.4567 128.104 29.9372 127.82 29.2077C127.606 28.6575 127.351 27.8306 127.282 26.3072C127.207 24.66 127.192 24.1653 127.192 19.9927C127.192 15.8202 127.207 15.328 127.282 13.6808C127.352 12.1573 127.606 11.3305 127.82 10.7797C128.103 10.0505 128.442 9.52969 128.989 8.98281C129.536 8.43594 130.057 8.09734 130.786 7.81359C131.337 7.59875 132.164 7.34484 133.688 7.27484C135.129 7.20969 135.688 7.19016 138.6 7.18687V7.19078ZM148.342 9.78516C147.307 9.78516 146.467 10.6242 146.467 11.6595C146.467 12.6947 147.307 13.5345 148.342 13.5345C149.377 13.5345 150.217 12.6947 150.217 11.6595C150.217 10.6244 149.377 9.78453 148.342 9.78453V9.78516ZM140.001 11.9759C135.57 11.9759 131.977 15.5688 131.977 20.0002C131.977 24.4316 135.57 28.0227 140.001 28.0227C144.433 28.0227 148.024 24.4316 148.024 20.0002C148.024 15.5689 144.433 11.9759 140.001 11.9759H140.001ZM140.001 14.7917C142.878 14.7917 145.21 17.1234 145.21 20.0002C145.21 22.8766 142.878 25.2086 140.001 25.2086C137.125 25.2086 134.793 22.8766 134.793 20.0002C134.793 17.1234 137.125 14.7917 140.001 14.7917Z"
          fill="white"
        />
      </g>
      <path
        d="M36.453 1.50928H3.5499C2.4229 1.50928 1.50928 2.4229 1.50928 3.5499V36.453C1.50928 37.58 2.4229 38.4937 3.5499 38.4937H36.453C37.58 38.4937 38.4937 37.58 38.4937 36.453V3.5499C38.4937 2.4229 37.58 1.50928 36.453 1.50928Z"
        fill="#3D5A98"
      />
      <path
        d="M27.0251 38.4907V24.1688H31.8313L32.5501 18.5875H27.0251V15.025C27.0251 13.4094 27.4751 12.3063 29.7907 12.3063H32.747V7.30628C31.3154 7.15736 29.8768 7.08642 28.4376 7.09378C24.1813 7.09378 21.2501 9.68753 21.2501 14.4719V18.5875H16.4438V24.1688H21.2501V38.4907H27.0251Z"
        fill="white"
      />
      <g clip-path="url(#clip1_789_8643)">
        <path
          d="M90.625 0H69.375C64.1973 0 60 4.19733 60 9.375V30.625C60 35.8027 64.1973 40 69.375 40H90.625C95.8027 40 100 35.8027 100 30.625V9.375C100 4.19733 95.8027 0 90.625 0Z"
          fill="white"
        />
        <path
          d="M90.625 0H69.375C64.1973 0 60 4.19733 60 9.375V30.625C60 35.8027 64.1973 40 69.375 40H90.625C95.8027 40 100 35.8027 100 30.625V9.375C100 4.19733 95.8027 0 90.625 0Z"
          fill="#1D9BF0"
        />
        <path
          d="M91.1831 14.283C91.2003 14.5309 91.2003 14.7789 91.2003 15.0292C91.2003 22.6537 85.3959 31.4472 74.7823 31.4472V31.4425C71.6469 31.447 68.5764 30.549 65.9375 28.8558C66.3934 28.9106 66.8516 28.938 67.3109 28.9391C69.9097 28.9411 72.4337 28.0695 74.4773 26.4642C73.2732 26.4415 72.1064 26.043 71.1398 25.3246C70.1733 24.6061 69.4554 23.6036 69.0866 22.4572C69.9511 22.6239 70.8423 22.5899 71.6916 22.3578C68.9997 21.8139 67.063 19.4487 67.063 16.7019V16.6287C67.8655 17.0757 68.7636 17.3234 69.6817 17.3509C67.1464 15.6564 66.3648 12.2834 67.8958 9.64624C69.3444 11.4289 71.1519 12.8869 73.2007 13.9255C75.2495 14.9641 77.4939 15.56 79.7881 15.6747C79.5594 14.6901 79.5932 13.6626 79.8861 12.6952C80.179 11.7277 80.7208 10.8541 81.4573 10.1617C83.7814 7.97702 87.4366 8.08906 89.6213 10.4119C90.9134 10.1567 92.1526 9.68302 93.2855 9.01109C92.8547 10.3471 91.9533 11.4812 90.7489 12.2023C91.8928 12.0676 93.0098 11.7614 94.0625 11.2941C93.2881 12.4537 92.3131 13.4658 91.1831 14.283Z"
          fill="white"
        />
      </g>
      <defs>
        <radialGradient
          id="paint0_radial_789_8643"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(130.625 43.0808) rotate(-90) scale(39.643 36.8711)"
        >
          <stop stop-color="#FFDD55" />
          <stop offset="0.1" stop-color="#FFDD55" />
          <stop offset="0.5" stop-color="#FF543E" />
          <stop offset="1" stop-color="#C837AB" />
        </radialGradient>
        <radialGradient
          id="paint1_radial_789_8643"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(113.3 2.88141) rotate(78.681) scale(17.7206 73.045)"
        >
          <stop stop-color="#3771C8" />
          <stop offset="0.128" stop-color="#3771C8" />
          <stop offset="1" stop-color="#6600FF" stop-opacity="0" />
        </radialGradient>
        <clipPath id="clip0_789_8643">
          <rect
            width="40"
            height="40"
            fill="white"
            transform="translate(120)"
          />
        </clipPath>
        <clipPath id="clip1_789_8643">
          <rect width="40" height="40" fill="white" transform="translate(60)" />
        </clipPath>
      </defs>
    </svg>
  );
};

/** 
 // #region Gradient Coin Icon 
 * @param param0
 * @returns
 */

export const GradientCoinIcon = ({ size = 30 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17.625 23.2499C19.6455 23.2499 21.3585 22.6807 22.5 21.7417V22.4999C22.5 24.2099 20.4045 25.4999 17.625 25.4999C14.8455 25.4999 12.75 24.2099 12.75 22.4999C12.75 22.2502 12.75 21.9944 12.75 21.7417C13.8915 22.6807 15.6045 23.2499 17.625 23.2499Z"
        fill="url(#paint0_linear_789_8706)"
      />
      <path
        d="M17.625 19.4999C19.6455 19.4999 21.3585 18.9307 22.5 17.9917V18.7499C22.5 20.4599 20.4045 21.7499 17.625 21.7499C14.8455 21.7499 12.75 20.4599 12.75 18.7499C12.75 18.5002 12.75 18.2444 12.75 17.9917C13.8915 18.9307 15.6045 19.4999 17.625 19.4999Z"
        fill="url(#paint1_linear_789_8706)"
      />
      <path
        d="M17.625 15.7499C19.6455 15.7499 21.3585 15.1807 22.5 14.2417V14.9999C22.5 16.7099 20.4045 17.9999 17.625 17.9999C14.8455 17.9999 12.75 16.7099 12.75 14.9999C12.75 14.7502 12.75 14.4944 12.75 14.2417C13.8915 15.1807 15.6045 15.7499 17.625 15.7499Z"
        fill="url(#paint2_linear_789_8706)"
      />
      <path
        d="M12.75 7.5C12.75 5.79 14.8455 4.5 17.625 4.5C20.4045 4.5 22.5 5.79 22.5 7.5C22.5 9.21 20.4045 10.5 17.625 10.5C14.8455 10.5 12.75 9.21 12.75 7.5Z"
        fill="url(#paint3_linear_789_8706)"
      />
      <path
        d="M17.625 11.9999C19.6455 11.9999 21.3585 11.4307 22.5 10.4917V11.2499C22.5 12.9599 20.4045 14.2499 17.625 14.2499C14.8455 14.2499 12.75 12.9599 12.75 11.2499C12.75 11.0002 12.75 10.7444 12.75 10.4917C13.8915 11.4307 15.6045 11.9999 17.625 11.9999Z"
        fill="url(#paint4_linear_789_8706)"
      />
      <path
        d="M6.375 23.2499C8.3955 23.2499 10.1085 22.6807 11.25 21.7417V22.4999C11.25 24.2099 9.1545 25.4999 6.375 25.4999C3.5955 25.4999 1.5 24.2099 1.5 22.4999C1.5 22.2502 1.5 21.9944 1.5 21.7417C2.6415 22.6807 4.3545 23.2499 6.375 23.2499Z"
        fill="url(#paint5_linear_789_8706)"
      />
      <path
        d="M11.25 15C11.25 16.71 9.1545 18 6.375 18C3.5955 18 1.5 16.71 1.5 15C1.5 13.29 3.5955 12 6.375 12C9.1545 12 11.25 13.29 11.25 15Z"
        fill="url(#paint6_linear_789_8706)"
      />
      <path
        d="M6.375 19.4999C8.3955 19.4999 10.1085 18.9307 11.25 17.9917V18.7499C11.25 20.4599 9.1545 21.7499 6.375 21.7499C3.5955 21.7499 1.5 20.4599 1.5 18.7499C1.5 18.5002 1.5 18.2444 1.5 17.9917C2.6415 18.9307 4.3545 19.4999 6.375 19.4999Z"
        fill="url(#paint7_linear_789_8706)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_789_8706"
          x1="22.0562"
          y1="22.981"
          x2="13.4031"
          y2="22.981"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_789_8706"
          x1="22.0562"
          y1="19.231"
          x2="13.4031"
          y2="19.231"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient
          id="paint2_linear_789_8706"
          x1="22.0562"
          y1="15.481"
          x2="13.4031"
          y2="15.481"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient
          id="paint3_linear_789_8706"
          x1="22.0562"
          y1="6.47852"
          x2="13.4031"
          y2="6.47852"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient
          id="paint4_linear_789_8706"
          x1="22.0562"
          y1="11.731"
          x2="13.4031"
          y2="11.731"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient
          id="paint5_linear_789_8706"
          x1="10.8062"
          y1="22.981"
          x2="2.15313"
          y2="22.981"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient
          id="paint6_linear_789_8706"
          x1="10.8062"
          y1="13.9785"
          x2="2.15313"
          y2="13.9785"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient
          id="paint7_linear_789_8706"
          x1="10.8062"
          y1="19.231"
          x2="2.15313"
          y2="19.231"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/** 
 // #region Upload Icon
 * @param param0
 * @returns
 */

export const UPloadIcon = () => {
  return (
    <svg
      width="24"
      height="30"
      viewBox="0 0 21 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0.875 23.5H20.125V20.75H0.875V23.5ZM0.875 9.75H6.375V18H14.625V9.75H20.125L10.5 0.125L0.875 9.75Z"
        fill="#232323"
      />
    </svg>
  );
};

/**
 * BIG PLAY ICON
 // #region Big Play Icon
 * @param param0 
 * @returns 
 */
export const BigPlayIcon = ({ size = 80 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx={40} cy={40} r={40} fill="white" />
      <path
        d="M53.7812 41.692C53.0742 44.378 49.7334 46.276 43.0514 50.0722C36.592 53.7418 33.3624 55.5768 30.7597 54.8392C29.6836 54.5342 28.7032 53.9552 27.9125 53.1574C26 51.2278 26 47.4852 26 40C26 32.5148 26 28.7722 27.9125 26.8426C28.7032 26.0449 29.6836 25.4658 30.7597 25.1608C33.3624 24.4233 36.592 26.2581 43.0514 29.9279C49.7334 33.7239 53.0742 35.622 53.7812 38.308C54.073 39.4168 54.073 40.5832 53.7812 41.692Z"
        stroke="url(#paint0_linear_789_8023)"
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient
          id="paint0_linear_789_8023"
          x1="32.8158"
          y1="55.0001"
          x2="32.8158"
          y2={25}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E2335E" />
          <stop offset={1} stopColor="#FF99B2" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/**
 * PUBLIC PEOPLES ICON
 // #region Public Peoples Icon
 * @param param0 
 * @returns 
 */
export const PublicPeoplesIcon = ({
  width = 20,
  height = 16,
  color = 'white',
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 20 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.75 15.5C8.75 15.5 7.5 15.5 7.5 14.25C7.5 13 8.75 9.25 13.75 9.25C18.75 9.25 20 13 20 14.25C20 15.5 18.75 15.5 18.75 15.5H8.75ZM13.75 8C14.7446 8 15.6984 7.60491 16.4017 6.90165C17.1049 6.19839 17.5 5.24456 17.5 4.25C17.5 3.25544 17.1049 2.30161 16.4017 1.59835C15.6984 0.895088 14.7446 0.5 13.75 0.5C12.7554 0.5 11.8016 0.895088 11.0983 1.59835C10.3951 2.30161 10 3.25544 10 4.25C10 5.24456 10.3951 6.19839 11.0983 6.90165C11.8016 7.60491 12.7554 8 13.75 8ZM6.52 15.5C6.33478 15.1097 6.24237 14.6819 6.25 14.25C6.25 12.5562 7.1 10.8125 8.67 9.6C7.88648 9.35805 7.06997 9.23996 6.25 9.25C1.25 9.25 0 13 0 14.25C0 15.5 1.25 15.5 1.25 15.5H6.52ZM5.625 8C6.4538 8 7.24866 7.67076 7.83471 7.08471C8.42076 6.49866 8.75 5.7038 8.75 4.875C8.75 4.0462 8.42076 3.25134 7.83471 2.66529C7.24866 2.07924 6.4538 1.75 5.625 1.75C4.7962 1.75 4.00134 2.07924 3.41529 2.66529C2.82924 3.25134 2.5 4.0462 2.5 4.875C2.5 5.7038 2.82924 6.49866 3.41529 7.08471C4.00134 7.67076 4.7962 8 5.625 8Z"
        fill={color}
      />
    </svg>
  );
};

/**
 * LIGHT ICON
 // #region Light Icon
 * @param param0 
 * @returns 
 */
export const LightIcon = ({ size = 24, color = 'white' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.08938 15.499C5.71097 14.6484 5.5 13.7021 5.5 12.7049C5.5 9.00135 8.41015 5.99902 12 5.99902C15.5899 5.99902 18.5 9.00135 18.5 12.7049C18.5 13.7021 18.289 14.6484 17.9106 15.499"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M12 2.49902V3.49902"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 12.499H21"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 12.499H2"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.0704 5.42773L18.3633 6.13484"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.6368 6.13582L4.92969 5.42871"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5165 19.8055C15.5269 19.4786 15.9321 18.5538 16.0461 17.6236C16.0801 17.3458 15.8515 17.1152 15.5715 17.1152L8.47637 17.1154C8.18677 17.1155 7.95419 17.3612 7.98877 17.6488C8.10042 18.5771 8.38222 19.2553 9.45297 19.8055M14.5165 19.8055C14.5165 19.8055 9.62923 19.8055 9.45297 19.8055M14.5165 19.8055C14.395 21.7505 13.8333 22.5207 12.0063 22.4991C10.0521 22.5352 9.60255 21.5831 9.45297 19.8055"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * SONGS ICON
 // #region Songs Icon
 * @returns 
 */
export const SongsIcon = ({ size = 24, color = 'white' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 3.5H20"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 10.5H15"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 17.5H9"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.25 19.5C18.25 21.1569 16.8509 22.5 15.125 22.5C13.3991 22.5 12 21.1569 12 19.5C12 17.8431 13.3991 16.5 15.125 16.5C16.8509 16.5 18.25 17.8431 18.25 19.5ZM18.25 19.5V10.5C18.6667 11.1 19 13.62 22 14.1"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 // #region FOLLOW ICON
 * @returns
 */
export const FollowIcon = ({ size = 24, color = '#232323' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.18007 15.2964C3.92249 16.0335 0.625212 17.5386 2.63348 19.422C3.6145 20.342 4.7071 21 6.08077 21H13.9192C15.2929 21 16.3855 20.342 17.3665 19.422C19.3748 17.5386 16.0775 16.0335 14.8199 15.2964C11.8709 13.5679 8.12906 13.5679 5.18007 15.2964Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 7C14 9.20914 12.2091 11 10 11C7.79086 11 6 9.20914 6 7C6 4.79086 7.79086 3 10 3C12.2091 3 14 4.79086 14 7Z"
        stroke={color}
        strokeWidth="1.5"
      />
      <path
        d="M19.5 4V9M22 6.5H17"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 // #region SIMPLE PLAY ICON
 * @param param0 
 * @returns 
 */
export const SimplePlayIcon = ({ size = 20, color = 'white' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.7425 10.705C15.4479 11.8242 14.0559 12.615 11.2717 14.1968C8.58032 15.7258 7.23466 16.4903 6.15018 16.183C5.70183 16.0559 5.29332 15.8147 4.96386 15.4822C4.16699 14.6782 4.16699 13.1188 4.16699 10C4.16699 6.88117 4.16699 5.32175 4.96386 4.51777C5.29332 4.18538 5.70183 3.94407 6.15018 3.81702C7.23466 3.50971 8.58032 4.27423 11.2717 5.80328C14.0559 7.38498 15.4479 8.17583 15.7425 9.295C15.8641 9.757 15.8641 10.243 15.7425 10.705Z"
        stroke={color}
        stroke-width="1.5"
        stroke-linejoin="round"
      />
    </svg>
  );
};

/**
// #region SEARCH ICON
 * @returns
 */
export const SearchIcon = ({ size = 24, color = '#4D4D4D' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17.5 17.5L22 22"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 11C20 6.02944 15.9706 2 11 2C6.02944 2 2 6.02944 2 11C2 15.9706 6.02944 20 11 20C15.9706 20 20 15.9706 20 11Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
// #region SEARCH CROSS ICON
 * @returns
 */
export const SearchCrossIcon = ({ size = 24, color = '#4D4D4D' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M19 5L5 19M5 5L19 19"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
// #region SORT-BY ICON
 * @returns
 */
export const SortByIcon = ({ size = 24, color = '#868686' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 21V18"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 21V15"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 6V3"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 9V3"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 18C6.06812 18 5.60218 18 5.23463 17.8478C4.74458 17.6448 4.35523 17.2554 4.15224 16.7654C4 16.3978 4 15.9319 4 15C4 14.0681 4 13.6022 4.15224 13.2346C4.35523 12.7446 4.74458 12.3552 5.23463 12.1522C5.60218 12 6.06812 12 7 12C7.93188 12 8.39782 12 8.76537 12.1522C9.25542 12.3552 9.64477 12.7446 9.84776 13.2346C10 13.6022 10 14.0681 10 15C10 15.9319 10 16.3978 9.84776 16.7654C9.64477 17.2554 9.25542 17.6448 8.76537 17.8478C8.39782 18 7.93188 18 7 18Z"
        stroke={color}
        strokeWidth="1.5"
      />
      <path
        d="M17 12C16.0681 12 15.6022 12 15.2346 11.8478C14.7446 11.6448 14.3552 11.2554 14.1522 10.7654C14 10.3978 14 9.93188 14 9C14 8.06812 14 7.60218 14.1522 7.23463C14.3552 6.74458 14.7446 6.35523 15.2346 6.15224C15.6022 6 16.0681 6 17 6C17.9319 6 18.3978 6 18.7654 6.15224C19.2554 6.35523 19.6448 6.74458 19.8478 7.23463C20 7.60218 20 8.06812 20 9C20 9.93188 20 10.3978 19.8478 10.7654C19.6448 11.2554 19.2554 11.6448 18.7654 11.8478C18.3978 12 17.9319 12 17 12Z"
        stroke={color}
        strokeWidth="1.5"
      />
    </svg>
  );
};

/**
 // #region PUBLIC ICON
 * @returns
 */
export const PublicIcon = () => {
  return (
    <svg
      width="94"
      height="42"
      viewBox="0 0 94 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_b_775_1002)">
        <rect x="1" y="1" width="92" height="40" rx="5" fill="#F5F5F5" />
        <rect
          x="0.5"
          y="0.5"
          width="93"
          height="41"
          rx="5.5"
          stroke="#C4C4C4"
        />
      </g>
      <path
        d="M45.688 19.112C45.688 20.04 45.368 20.8133 44.728 21.432C44.0987 22.04 43.1333 22.344 41.832 22.344H39.688V27H38.232V15.848H41.832C43.0907 15.848 44.0453 16.152 44.696 16.76C45.3573 17.368 45.688 18.152 45.688 19.112ZM41.832 21.144C42.6427 21.144 43.24 20.968 43.624 20.616C44.008 20.264 44.2 19.7627 44.2 19.112C44.2 17.736 43.4107 17.048 41.832 17.048H39.688V21.144H41.832ZM55.2736 18.232V27H53.8176V25.704C53.5403 26.152 53.151 26.504 52.6496 26.76C52.159 27.0053 51.615 27.128 51.0176 27.128C50.335 27.128 49.7216 26.9893 49.1776 26.712C48.6336 26.424 48.2016 25.9973 47.8816 25.432C47.5723 24.8667 47.4176 24.1787 47.4176 23.368V18.232H48.8576V23.176C48.8576 24.04 49.0763 24.7067 49.5136 25.176C49.951 25.6347 50.5483 25.864 51.3056 25.864C52.0843 25.864 52.6976 25.624 53.1456 25.144C53.5936 24.664 53.8176 23.9653 53.8176 23.048V18.232H55.2736ZM59.188 19.864C59.4867 19.3413 59.924 18.9147 60.5 18.584C61.076 18.2533 61.732 18.088 62.468 18.088C63.2573 18.088 63.9667 18.2747 64.596 18.648C65.2253 19.0213 65.7213 19.5493 66.084 20.232C66.4467 20.904 66.628 21.688 66.628 22.584C66.628 23.4693 66.4467 24.2587 66.084 24.952C65.7213 25.6453 65.22 26.184 64.58 26.568C63.9507 26.952 63.2467 27.144 62.468 27.144C61.7107 27.144 61.044 26.9787 60.468 26.648C59.9027 26.3173 59.476 25.896 59.188 25.384V27H57.732V15.16H59.188V19.864ZM65.14 22.584C65.14 21.9227 65.0067 21.3467 64.74 20.856C64.4733 20.3653 64.1107 19.992 63.652 19.736C63.204 19.48 62.708 19.352 62.164 19.352C61.6307 19.352 61.1347 19.4853 60.676 19.752C60.228 20.008 59.8653 20.3867 59.588 20.888C59.3213 21.3787 59.188 21.9493 59.188 22.6C59.188 23.2613 59.3213 23.8427 59.588 24.344C59.8653 24.8347 60.228 25.2133 60.676 25.48C61.1347 25.736 61.6307 25.864 62.164 25.864C62.708 25.864 63.204 25.736 63.652 25.48C64.1107 25.2133 64.4733 24.8347 64.74 24.344C65.0067 23.8427 65.14 23.256 65.14 22.584ZM70.0005 15.16V27H68.5445V15.16H70.0005ZM73.234 16.808C72.9567 16.808 72.722 16.712 72.53 16.52C72.338 16.328 72.242 16.0933 72.242 15.816C72.242 15.5387 72.338 15.304 72.53 15.112C72.722 14.92 72.9567 14.824 73.234 14.824C73.5007 14.824 73.7247 14.92 73.906 15.112C74.098 15.304 74.194 15.5387 74.194 15.816C74.194 16.0933 74.098 16.328 73.906 16.52C73.7247 16.712 73.5007 16.808 73.234 16.808ZM73.938 18.232V27H72.482V18.232H73.938ZM75.8755 22.6C75.8755 21.6933 76.0568 20.904 76.4195 20.232C76.7822 19.5493 77.2835 19.0213 77.9235 18.648C78.5742 18.2747 79.3155 18.088 80.1475 18.088C81.2248 18.088 82.1102 18.3493 82.8035 18.872C83.5075 19.3947 83.9715 20.12 84.1955 21.048H82.6275C82.4782 20.5147 82.1848 20.0933 81.7475 19.784C81.3208 19.4747 80.7875 19.32 80.1475 19.32C79.3155 19.32 78.6435 19.608 78.1315 20.184C77.6195 20.7493 77.3635 21.5547 77.3635 22.6C77.3635 23.656 77.6195 24.472 78.1315 25.048C78.6435 25.624 79.3155 25.912 80.1475 25.912C80.7875 25.912 81.3208 25.7627 81.7475 25.464C82.1742 25.1653 82.4675 24.7387 82.6275 24.184H84.1955C83.9608 25.08 83.4915 25.8 82.7875 26.344C82.0835 26.8773 81.2035 27.144 80.1475 27.144C79.3155 27.144 78.5742 26.9573 77.9235 26.584C77.2835 26.2107 76.7822 25.6827 76.4195 25C76.0568 24.3173 75.8755 23.5173 75.8755 22.6Z"
        fill="#868686"
      />
      <path
        d="M21 31C26.5228 31 31 26.5228 31 21C31 15.4772 26.5228 11 21 11C15.4772 11 11 15.4772 11 21C11 26.5228 15.4772 31 21 31Z"
        stroke="#868686"
        stroke-width="1.5"
      />
      <path
        d="M17 21C17 27 21 31 21 31C21 31 25 27 25 21C25 15 21 11 21 11C21 11 17 15 17 21Z"
        stroke="#868686"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <path
        d="M30 24H12"
        stroke="#868686"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M30 18H12"
        stroke="#868686"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <defs>
        <filter
          id="filter0_b_775_1002"
          x="-34"
          y="-34"
          width="162"
          height="110"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feGaussianBlur in="BackgroundImageFix" stdDeviation="17" />
          <feComposite
            in2="SourceAlpha"
            operator="in"
            result="effect1_backgroundBlur_775_1002"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_backgroundBlur_775_1002"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};

/**
 // #region LIKED ICON
 * @returns
 */
export const LikedIcons = () => {
  return (
    <svg
      width="86"
      height="42"
      viewBox="0 0 86 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_b_775_996)">
        <rect x="1" y="1" width="84" height="40" rx="5" fill="#F5F5F5" />
        <rect
          x="0.5"
          y="0.5"
          width="85"
          height="41"
          rx="5.5"
          stroke="#C4C4C4"
        />
      </g>
      <path
        d="M39.688 25.816H43.592V27H38.232V15.848H39.688V25.816ZM45.8903 16.808C45.6129 16.808 45.3783 16.712 45.1863 16.52C44.9943 16.328 44.8983 16.0933 44.8983 15.816C44.8983 15.5387 44.9943 15.304 45.1863 15.112C45.3783 14.92 45.6129 14.824 45.8903 14.824C46.1569 14.824 46.3809 14.92 46.5623 15.112C46.7543 15.304 46.8503 15.5387 46.8503 15.816C46.8503 16.0933 46.7543 16.328 46.5623 16.52C46.3809 16.712 46.1569 16.808 45.8903 16.808ZM46.5943 18.232V27H45.1383V18.232H46.5943ZM53.9718 27L50.5318 23.128V27H49.0758V15.16H50.5318V22.12L53.9078 18.232H55.9398L51.8118 22.6L55.9558 27H53.9718ZM65.3101 22.28C65.3101 22.5573 65.2941 22.8507 65.2621 23.16H58.2541C58.3075 24.024 58.6008 24.7013 59.1341 25.192C59.6781 25.672 60.3341 25.912 61.1021 25.912C61.7315 25.912 62.2541 25.768 62.6701 25.48C63.0968 25.1813 63.3955 24.7867 63.5661 24.296H65.1341C64.8995 25.1387 64.4301 25.8267 63.7261 26.36C63.0221 26.8827 62.1475 27.144 61.1021 27.144C60.2701 27.144 59.5235 26.9573 58.8621 26.584C58.2115 26.2107 57.6995 25.6827 57.3261 25C56.9528 24.3067 56.7661 23.5067 56.7661 22.6C56.7661 21.6933 56.9475 20.8987 57.3101 20.216C57.6728 19.5333 58.1795 19.0107 58.8301 18.648C59.4915 18.2747 60.2488 18.088 61.1021 18.088C61.9341 18.088 62.6701 18.2693 63.3101 18.632C63.9501 18.9947 64.4408 19.496 64.7821 20.136C65.1341 20.7653 65.3101 21.48 65.3101 22.28ZM63.8061 21.976C63.8061 21.4213 63.6835 20.9467 63.4381 20.552C63.1928 20.1467 62.8568 19.8427 62.4301 19.64C62.0141 19.4267 61.5501 19.32 61.0381 19.32C60.3021 19.32 59.6728 19.5547 59.1501 20.024C58.6381 20.4933 58.3448 21.144 58.2701 21.976H63.8061ZM66.688 22.584C66.688 21.688 66.8693 20.904 67.232 20.232C67.5947 19.5493 68.0907 19.0213 68.72 18.648C69.36 18.2747 70.0747 18.088 70.864 18.088C71.5467 18.088 72.1813 18.248 72.768 18.568C73.3547 18.8773 73.8027 19.288 74.112 19.8V15.16H75.584V27H74.112V25.352C73.824 25.8747 73.3973 26.3067 72.832 26.648C72.2667 26.9787 71.6053 27.144 70.848 27.144C70.0693 27.144 69.36 26.952 68.72 26.568C68.0907 26.184 67.5947 25.6453 67.232 24.952C66.8693 24.2587 66.688 23.4693 66.688 22.584ZM74.112 22.6C74.112 21.9387 73.9787 21.3627 73.712 20.872C73.4453 20.3813 73.0827 20.008 72.624 19.752C72.176 19.4853 71.68 19.352 71.136 19.352C70.592 19.352 70.096 19.48 69.648 19.736C69.2 19.992 68.8427 20.3653 68.576 20.856C68.3093 21.3467 68.176 21.9227 68.176 22.584C68.176 23.256 68.3093 23.8427 68.576 24.344C68.8427 24.8347 69.2 25.2133 69.648 25.48C70.096 25.736 70.592 25.864 71.136 25.864C71.68 25.864 72.176 25.736 72.624 25.48C73.0827 25.2133 73.4453 24.8347 73.712 24.344C73.9787 23.8427 74.112 23.2613 74.112 22.6Z"
        fill="#868686"
      />
      <path
        d="M11 21.5C11 20.3954 11.8954 19.5 13 19.5C14.6568 19.5 16 20.8431 16 22.5V26.5C16 28.1569 14.6568 29.5 13 29.5C11.8954 29.5 11 28.6046 11 27.5V21.5Z"
        stroke="#868686"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M24.4787 16.8063L24.2124 17.6663C23.9942 18.3711 23.8851 18.7235 23.969 19.0018C24.0369 19.2269 24.1859 19.421 24.389 19.5487C24.64 19.7065 25.0197 19.7065 25.7791 19.7065H26.1831C28.7532 19.7065 30.0382 19.7065 30.6452 20.4673C30.7145 20.5542 30.7762 20.6467 30.8296 20.7437C31.2965 21.5921 30.7657 22.7351 29.704 25.0211C28.7297 27.1189 28.2425 28.1678 27.338 28.7852C27.2505 28.8449 27.1605 28.9013 27.0683 28.9541C26.116 29.5 24.9362 29.5 22.5764 29.5H22.0646C19.2057 29.5 17.7763 29.5 16.8881 28.6395C16 27.7789 16 26.3939 16 23.6239V22.6503C16 21.1946 16 20.4668 16.2583 19.8006C16.5167 19.1344 17.0114 18.5866 18.0007 17.4911L22.0921 12.9606C22.1947 12.8469 22.246 12.7901 22.2913 12.7508C22.7135 12.3833 23.3652 12.4246 23.7344 12.8424C23.774 12.8871 23.8172 12.9499 23.9036 13.0755C24.0388 13.2721 24.1064 13.3703 24.1654 13.4677C24.6928 14.3391 24.8524 15.3744 24.6108 16.3572C24.5838 16.4669 24.5488 16.5801 24.4787 16.8063Z"
        stroke="#868686"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <defs>
        <filter
          id="filter0_b_775_996"
          x="-34"
          y="-34"
          width="154"
          height="110"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feGaussianBlur in="BackgroundImageFix" stdDeviation="17" />
          <feComposite
            in2="SourceAlpha"
            operator="in"
            result="effect1_backgroundBlur_775_996"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_backgroundBlur_775_996"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};

/**
 // #region SHARE ICON
 * @returns
 */
export const ShareIcon = ({ size = 30, color = '#fff', className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M11.2125 3.34204C7.66716 3.34842 5.81062 3.43546 4.62415 4.62194C3.34375 5.90233 3.34375 7.96311 3.34375 12.0846C3.34375 16.2062 3.34375 18.267 4.62415 19.5473C5.90454 20.8278 7.96532 20.8278 12.0869 20.8278C16.2084 20.8278 18.2692 20.8278 19.5496 19.5473C20.736 18.3609 20.8231 16.5043 20.8295 12.959"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.829 6.28065L19.8581 6.27819C16.2283 6.26901 14.4133 6.26442 13.1375 7.18151C12.7134 7.48628 12.3414 7.85743 12.0356 8.28066C11.1152 9.55423 11.1152 11.3691 11.1152 14.999M20.829 6.28065C20.8355 6.12267 20.7791 5.96373 20.6596 5.82217C19.9163 4.9416 17.9843 3.3418 17.9843 3.3418M20.829 6.28065C20.8231 6.4223 20.7666 6.5632 20.6594 6.69013C19.916 7.57052 17.9843 9.17037 17.9843 9.17037"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 // #region OPTIONS MENU ICON
 */
export const OptionsIcon = ({ width = 24, height = 6, color = '#fff' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse
        cx="2.90135"
        cy="2.74302"
        rx="2.53416"
        ry="2.42857"
        fill={color}
      />
      <ellipse
        cx="12.0273"
        cy="2.74302"
        rx="2.53416"
        ry="2.42857"
        fill={color}
      />
      <ellipse
        cx="21.1445"
        cy="2.74302"
        rx="2.53416"
        ry="2.42857"
        fill={color}
      />
    </svg>
  );
};

/**
 // #region PROFILE AVATAR ICON
 * @returns
 */
export const ProfileAvatarIcon = ({
  size = '100%',
  color = '#F0F0F0',
}: any) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 54 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g opacity="0.8">
        <path
          d="M14.8408 34.8072C11.6683 36.6962 3.35014 40.5534 8.41645 45.3802C10.8913 47.7379 13.6476 49.4242 17.113 49.4242H36.8873C40.3527 49.4242 43.1091 47.7379 45.5838 45.3802C50.6501 40.5534 42.3321 36.6962 39.1595 34.8072C31.72 30.3773 22.2803 30.3773 14.8408 34.8072Z"
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M37.091 14.6667C37.091 20.2397 32.5732 24.7576 27.0001 24.7576C21.427 24.7576 16.9092 20.2397 16.9092 14.6667C16.9092 9.09361 21.427 4.57576 27.0001 4.57576C32.5732 4.57576 37.091 9.09361 37.091 14.6667Z"
          stroke={color}
          strokeWidth={3}
        />
      </g>
    </svg>
  );
};

/**
 * AVATAR ICON
 // #region Avatar Icon
 * @param param0 
 * @returns 
 */
export const AvatarIcon = ({ size = 20, color = 'white' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.57757 15.619C5.1628 16.4671 1.45336 18.1987 3.71266 20.3657C4.81631 21.4241 6.04549 22.1812 7.59087 22.1812H16.4091C17.9545 22.1812 19.1837 21.4241 20.2873 20.3657C22.5466 18.1987 18.8372 16.4671 17.4224 15.619C14.1048 13.6303 9.89519 13.6303 6.57757 15.619Z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 6.57708C16.5 9.07904 14.4853 11.1073 12 11.1073C9.51472 11.1073 7.5 9.07904 7.5 6.57708C7.5 4.07512 9.51472 2.04688 12 2.04688C14.4853 2.04688 16.5 4.07512 16.5 6.57708Z"
        stroke={color}
        strokeWidth={2}
      />
    </svg>
  );
};

/**
 // #region ADD FOLLOWERS ICON
 * @returns
 */
export const AddFollowerIcon = ({ size = 24, color = '#232323' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.18007 15.2964C3.92249 16.0335 0.625212 17.5386 2.63348 19.422C3.6145 20.342 4.7071 21 6.08077 21H13.9192C15.2929 21 16.3855 20.342 17.3665 19.422C19.3748 17.5386 16.0775 16.0335 14.8199 15.2964C11.8709 13.5679 8.12906 13.5679 5.18007 15.2964Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 7C14 9.20914 12.2091 11 10 11C7.79086 11 6 9.20914 6 7C6 4.79086 7.79086 3 10 3C12.2091 3 14 4.79086 14 7Z"
        stroke={color}
        strokeWidth="1.5"
      />
      <path
        d="M19.5 4V9M22 6.5H17"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 // #region SUBSTRACT FOLLOWER ICON
 * @param param0
 * @returns
 */
export const SubsFollowingsIcon = ({ size = 24, color = '#232323' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.18007 15.2964C3.92249 16.0335 0.625212 17.5386 2.63348 19.422C3.6145 20.342 4.7071 21 6.08077 21H13.9192C15.2929 21 16.3855 20.342 17.3665 19.422C19.3748 17.5386 16.0775 16.0335 14.8199 15.2964C11.8709 13.5679 8.12906 13.5679 5.18007 15.2964Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 7C14 9.20914 12.2091 11 10 11C7.79086 11 6 9.20914 6 7C6 4.79086 7.79086 3 10 3C12.2091 3 14 4.79086 14 7Z"
        stroke={color}
        strokeWidth="1.5"
      />
      <path
        d="M22 6.5H17"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 // #region PLAYLIST ICON
 * @returns
 */
export const AddPlaylistIcon = ({ size = 69, color = '#fff' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 69 69"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.75 34.5C5.75 50.378 18.6218 63.25 34.5 63.25C50.378 63.25 63.25 50.378 63.25 34.5C63.25 18.6218 50.378 5.75 34.5 5.75"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M13.3646 14.6014C13.7623 14.1798 14.1723 13.7698 14.5938 13.3719M22.8486 7.847C23.3704 7.61242 23.9002 7.39243 24.4375 7.1875M7.1875 24.4375C7.39436 23.8949 7.61659 23.3599 7.85369 22.833"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34.5 23V46M46 34.5H23"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** 
 // #region SUBSTRACT FOLLOWER ICON
 * @param param0
 * @returns
 */
export const Play = ({ color = '#753DC1', size = 36 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="18" cy="18" r="18" fill="white" />
      <path
        d="M24.8906 18.846C24.5371 20.189 22.8667 21.138 19.5257 23.0361C16.296 24.8709 14.6812 25.7884 13.3798 25.4196C12.8418 25.2671 12.3516 24.9776 11.9562 24.5787C11 23.6139 11 21.7426 11 18C11 14.2574 11 12.3861 11.9562 11.4213C12.3516 11.0225 12.8418 10.7329 13.3798 10.5804C14.6812 10.2117 16.296 11.1291 19.5257 12.9639C22.8667 14.862 24.5371 15.811 24.8906 17.154C25.0365 17.7084 25.0365 18.2916 24.8906 18.846Z"
        stroke={color}
        stroke-width="2"
        stroke-linejoin="round"
      />
    </svg>
  );
};

/** 
 // #region PAUSE ICON
 * @param param0
 * @returns
 * */
export const Pause = ({ color = '#753DC1', size = 36 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="16" r="16" fill="white" />
      <path
        d="M8 11C8 9.58579 8 8.87868 8.43934 8.43934C8.87868 8 9.58579 8 11 8C12.4142 8 13.1213 8 13.5607 8.43934C14 8.87868 14 9.58579 14 11V21C14 22.4142 14 23.1213 13.5607 23.5607C13.1213 24 12.4142 24 11 24C9.58579 24 8.87868 24 8.43934 23.5607C8 23.1213 8 22.4142 8 21V11Z"
        stroke={color}
        stroke-width="1.5"
      />
      <path
        d="M18 11C18 9.58579 18 8.87868 18.4393 8.43934C18.8787 8 19.5858 8 21 8C22.4142 8 23.1213 8 23.5607 8.43934C24 8.87868 24 9.58579 24 11V21C24 22.4142 24 23.1213 23.5607 23.5607C23.1213 24 22.4142 24 21 24C19.5858 24 18.8787 24 18.4393 23.5607C18 23.1213 18 22.4142 18 21V11Z"
        stroke={color}
        stroke-width="1.5"
      />
    </svg>
  );
};

/** 
 // #region NEXT ICON
 * @param param0
 * @returns
 */
export const Next = () => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.9351 12.6258C15.6807 13.8374 14.327 14.7077 11.6198 16.4481C8.67528 18.3411 7.20303 19.2876 6.01052 18.9229C5.60662 18.7994 5.23463 18.5823 4.92227 18.2876C4 17.4178 4 15.6118 4 12C4 8.38816 4 6.58224 4.92227 5.71235C5.23463 5.41773 5.60662 5.20057 6.01052 5.07707C7.20304 4.71243 8.67528 5.6589 11.6198 7.55186C14.327 9.29233 15.6807 10.1626 15.9351 11.3742C16.0216 11.7865 16.0216 12.2135 15.9351 12.6258Z"
        stroke="white"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <path
        d="M20 5V19"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </svg>
  );
};

/** 
 // #region PREVIOUS ICON
 * @param param0
 * @returns
 */
export const Previous = () => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.06492 12.6258C8.31931 13.8374 9.67295 14.7077 12.3802 16.4481C15.3247 18.3411 16.797 19.2876 17.9895 18.9229C18.3934 18.7994 18.7654 18.5823 19.0777 18.2876C20 17.4178 20 15.6118 20 12C20 8.38816 20 6.58224 19.0777 5.71235C18.7654 5.41773 18.3934 5.20057 17.9895 5.07707C16.797 4.71243 15.3247 5.6589 12.3802 7.55186C9.67295 9.29233 8.31931 10.1626 8.06492 11.3742C7.97836 11.7865 7.97836 12.2135 8.06492 12.6258Z"
        stroke="white"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <path
        d="M4 4V20"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </svg>
  );
};

/** 
 // #region MUSIC SMALL ICON
 * @param param0
 * @returns
 */
export const MusicSmallICon = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.33301 4.75794V11.3334M7.33301 4.75794C8.59487 5.87807 9.71341 6.66955 10.6705 7.12128C11.1288 7.33755 11.544 7.37888 12.0129 7.17022C13.1831 6.64954 13.9997 5.47094 13.9997 4.10038C12.714 5.00616 11.1247 4.5145 9.78947 3.6704C8.69661 2.97954 8.15021 2.6341 7.90427 2.66918C7.71841 2.69568 7.61854 2.74955 7.49567 2.88956C7.33301 3.07486 7.33301 3.63588 7.33301 4.75794Z"
        stroke="white"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7.33333 11.3334C7.33333 12.8061 6.13943 14.0001 4.66667 14.0001C3.19391 14.0001 2 12.8061 2 11.3334C2 9.86068 3.19391 8.66675 4.66667 8.66675C6.13943 8.66675 7.33333 9.86068 7.33333 11.3334Z"
        stroke="white"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

/** 
 // #region REPEAT ICON
 * @param param0
 * @returns
 */
export const RepeatIcon = ({ isRepeating = false }) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={isRepeating ? 'white' : 'none'}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16.3884 3L17.3913 3.97574C17.8393 4.41165 18.0633 4.62961 17.9844 4.81481C17.9056 5 17.5888 5 16.9552 5H9.19422C5.22096 5 2 8.13401 2 12C2 13.4872 2.47668 14.8662 3.2895 16"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7.61156 21L6.60875 20.0243C6.16074 19.5883 5.93673 19.3704 6.01557 19.1852C6.09441 19 6.4112 19 7.04478 19H14.8058C18.779 19 22 15.866 22 12C22 10.5128 21.5233 9.13383 20.7105 8"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

/**
 // #region CREATE ICONS 
 * @param param0
 * @returns
 */
export const CreateMusicIcon = ({
  width = 33,
  height = 33,
  color = '#F0F0F0',
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 33 33"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.125 9.81308V23.375M15.125 9.81308C17.7276 12.1234 20.0346 13.7558 22.0087 14.6875C22.9538 15.1335 23.8102 15.2188 24.7772 14.7884C27.1908 13.7145 28.875 11.2837 28.875 8.45687C26.2233 10.325 22.9454 9.311 20.1915 7.57004C17.9374 6.14513 16.8105 5.43266 16.3032 5.50501C15.9199 5.55968 15.7139 5.67078 15.4605 5.95954C15.125 6.34172 15.125 7.49884 15.125 9.81308Z"
        stroke={color}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M15.125 23.375C15.125 26.4125 12.6626 28.875 9.625 28.875C6.58743 28.875 4.125 26.4125 4.125 23.375C4.125 20.3375 6.58743 17.875 9.625 17.875C12.6626 17.875 15.125 20.3375 15.125 23.375Z"
        stroke={color}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

/**
 // #region EDIT ICON
 * @param param0
 * @returns
 */
export const EditIcon = () => {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="20" cy="20" r="20" fill="white" />
      <path
        d="M23.6761 14.3187L24.8442 13.1506C25.4894 12.5055 26.5354 12.5055 27.1806 13.1506C27.8256 13.7957 27.8256 14.8417 27.1806 15.4869L26.0124 16.655M23.6761 14.3187L19.3146 18.6803C18.4435 19.5514 18.0079 19.9869 17.7114 20.5177C17.4148 21.0484 17.1164 22.3017 16.8311 23.5001C18.0295 23.2147 19.2827 22.9163 19.8135 22.6197C20.3442 22.3232 20.7797 21.8877 21.6508 21.0166L26.0124 16.655M23.6761 14.3187L26.0124 16.655"
        stroke="url(#paint0_linear_775_872)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M27.666 20.1667C27.666 23.7022 27.666 25.4701 26.5677 26.5684C25.4693 27.6667 23.7015 27.6667 20.166 27.6667C16.6305 27.6667 14.8627 27.6667 13.7644 26.5684C12.666 25.4701 12.666 23.7022 12.666 20.1667C12.666 16.6312 12.666 14.8634 13.7644 13.7651C14.8627 12.6667 16.6305 12.6667 20.166 12.6667"
        stroke="url(#paint1_linear_775_872)"
        stroke-width="2"
        stroke-linecap="round"
      />
      <defs>
        <linearGradient
          id="paint0_linear_775_872"
          x1="19.4681"
          y1="23.5001"
          x2="19.4681"
          y2="12.6667"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#E2335E" />
          <stop offset="1" stop-color="#FF99B2" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_775_872"
          x1="16.3173"
          y1="27.6667"
          x2="16.3173"
          y2="12.6667"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#E2335E" />
          <stop offset="1" stop-color="#FF99B2" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/**
 // region INFO ICON
 * @param param1
 */
export const InfoIcon = ({ size = 20, color = '#232323' }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.4165 9.91675H7.58317V6.41675H6.4165V9.91675ZM6.99984 5.25008C7.16512 5.25008 7.30375 5.19408 7.41575 5.08208C7.52775 4.97008 7.58356 4.83164 7.58317 4.66675C7.58278 4.50186 7.52678 4.36341 7.41517 4.25141C7.30356 4.13941 7.16512 4.08341 6.99984 4.08341C6.83456 4.08341 6.69612 4.13941 6.5845 4.25141C6.47289 4.36341 6.41689 4.50186 6.4165 4.66675C6.41612 4.83164 6.47212 4.97028 6.5845 5.08266C6.69689 5.19505 6.83534 5.25086 6.99984 5.25008ZM6.99984 12.8334C6.19289 12.8334 5.43456 12.6802 4.72484 12.3737C4.01512 12.0673 3.39775 11.6518 2.87275 11.1272C2.34775 10.6026 1.93223 9.98519 1.62617 9.27508C1.32012 8.56497 1.16689 7.80664 1.1665 7.00008C1.16612 6.19353 1.31934 5.43519 1.62617 4.72508C1.933 4.01497 2.34853 3.39761 2.87275 2.873C3.39698 2.34839 4.01434 1.93286 4.72484 1.62641C5.43534 1.31997 6.19367 1.16675 6.99984 1.16675C7.806 1.16675 8.56434 1.31997 9.27484 1.62641C9.98534 1.93286 10.6027 2.34839 11.1269 2.873C11.6511 3.39761 12.0669 4.01497 12.3741 4.72508C12.6813 5.43519 12.8343 6.19353 12.8332 7.00008C12.832 7.80664 12.6788 8.56497 12.3735 9.27508C12.0682 9.98519 11.6527 10.6026 11.1269 11.1272C10.6011 11.6518 9.98378 12.0675 9.27484 12.3743C8.56589 12.6812 7.80756 12.8342 6.99984 12.8334Z"
        fill={color}
      />
    </svg>
  );
};

/**
 // region CROSSX ICON
 * @param param1
 */
export const CrossXIcon = ({ size = 14, color = '#4D4D4D' }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 1L1 15M1 1L15 15"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 // region FACEBOOK ICON
 * @param param1
 */
export const FacebookIcon = ({ size = 40 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M36.453 1.50928H3.5499C2.4229 1.50928 1.50928 2.4229 1.50928 3.5499V36.453C1.50928 37.58 2.4229 38.4937 3.5499 38.4937H36.453C37.58 38.4937 38.4937 37.58 38.4937 36.453V3.5499C38.4937 2.4229 37.58 1.50928 36.453 1.50928Z"
        fill="#3D5A98"
      />
      <path
        d="M27.0251 38.4907V24.1688H31.8313L32.5501 18.5875H27.0251V15.025C27.0251 13.4094 27.4751 12.3063 29.7907 12.3063H32.747V7.30628C31.3154 7.15736 29.8768 7.08642 28.4376 7.09378C24.1813 7.09378 21.2501 9.68753 21.2501 14.4719V18.5875H16.4438V24.1688H21.2501V38.4907H27.0251Z"
        fill="white"
      />
    </svg>
  );
};

/**
 // region TWITTER ICON
 * @param param1
 */
export const TwitterIcon = ({ size = 40 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M30.625 0H9.375C4.19733 0 0 4.19733 0 9.375V30.625C0 35.8027 4.19733 40 9.375 40H30.625C35.8027 40 40 35.8027 40 30.625V9.375C40 4.19733 35.8027 0 30.625 0Z"
        fill="white"
      />
      <path
        d="M30.625 0H9.375C4.19733 0 0 4.19733 0 9.375V30.625C0 35.8027 4.19733 40 9.375 40H30.625C35.8027 40 40 35.8027 40 30.625V9.375C40 4.19733 35.8027 0 30.625 0Z"
        fill="#1D9BF0"
      />
      <path
        d="M31.1831 14.283C31.2003 14.5309 31.2003 14.7789 31.2003 15.0292C31.2003 22.6537 25.3959 31.4472 14.7823 31.4472V31.4425C11.6469 31.447 8.57641 30.549 5.9375 28.8558C6.39344 28.9106 6.85156 28.938 7.31094 28.9391C9.90968 28.9411 12.4337 28.0695 14.4773 26.4642C13.2732 26.4415 12.1064 26.043 11.1398 25.3246C10.1733 24.6061 9.4554 23.6036 9.08656 22.4572C9.95106 22.6239 10.8423 22.5899 11.6916 22.3578C8.99969 21.8139 7.06297 19.4487 7.06297 16.7019V16.6287C7.86546 17.0757 8.76356 17.3234 9.68172 17.3509C7.14641 15.6564 6.36484 12.2834 7.89578 9.64624C9.34442 11.4289 11.1519 12.8869 13.2007 13.9255C15.2495 14.9641 17.4939 15.56 19.7881 15.6747C19.5594 14.6901 19.5932 13.6626 19.8861 12.6952C20.179 11.7277 20.7208 10.8541 21.4573 10.1617C23.7814 7.97702 27.4366 8.08906 29.6213 10.4119C30.9134 10.1567 32.1526 9.68302 33.2855 9.01109C32.8547 10.3471 31.9533 11.4812 30.7489 12.2023C31.8928 12.0676 33.0098 11.7614 34.0625 11.2941C33.2881 12.4537 32.3131 13.4658 31.1831 14.283Z"
        fill="white"
      />
    </svg>
  );
};

/**
 // region INSTAGRAM ICON
 * @param param1
 */
export const InstagramIcon = ({ size = 40 }: IIcon) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M30.625 0H9.375C4.19733 0 0 4.19733 0 9.375V30.625C0 35.8027 4.19733 40 9.375 40H30.625C35.8027 40 40 35.8027 40 30.625V9.375C40 4.19733 35.8027 0 30.625 0Z"
        fill="url(#paint0_radial_789_8645)"
      />
      <path
        d="M30.625 0H9.375C4.19733 0 0 4.19733 0 9.375V30.625C0 35.8027 4.19733 40 9.375 40H30.625C35.8027 40 40 35.8027 40 30.625V9.375C40 4.19733 35.8027 0 30.625 0Z"
        fill="url(#paint1_radial_789_8645)"
      />
      <path
        d="M20.0014 4.375C15.758 4.375 15.2253 4.39359 13.5588 4.46938C11.8953 4.54563 10.7598 4.80891 9.76641 5.19531C8.73859 5.59438 7.86688 6.12828 6.99844 6.99703C6.12922 7.86562 5.59531 8.73734 5.195 9.76469C4.8075 10.7584 4.54391 11.8944 4.46906 13.557C4.39453 15.2238 4.375 15.7566 4.375 20.0002C4.375 24.2438 4.39375 24.7747 4.46938 26.4412C4.54594 28.1047 4.80922 29.2402 5.19531 30.2336C5.59469 31.2614 6.12859 32.1331 6.99734 33.0016C7.86563 33.8708 8.73734 34.4059 9.76438 34.805C10.7586 35.1914 11.8942 35.4547 13.5573 35.5309C15.2241 35.6067 15.7563 35.6253 19.9995 35.6253C24.2434 35.6253 24.7744 35.6067 26.4409 35.5309C28.1044 35.4547 29.2411 35.1914 30.2353 34.805C31.2627 34.4059 32.1331 33.8708 33.0012 33.0016C33.8705 32.1331 34.4042 31.2614 34.8047 30.2341C35.1887 29.2402 35.4525 28.1044 35.5306 26.4416C35.6055 24.775 35.625 24.2438 35.625 20.0002C35.625 15.7566 35.6055 15.2241 35.5306 13.5573C35.4525 11.8939 35.1887 10.7586 34.8047 9.76516C34.4042 8.73734 33.8705 7.86562 33.0012 6.99703C32.1322 6.12797 31.263 5.59406 30.2344 5.19547C29.2383 4.80891 28.1022 4.54547 26.4387 4.46938C24.772 4.39359 24.2414 4.375 19.9966 4.375H20.0014ZM18.5997 7.19078C19.0158 7.19016 19.48 7.19078 20.0014 7.19078C24.1734 7.19078 24.6678 7.20578 26.3153 7.28063C27.8387 7.35031 28.6656 7.60484 29.2164 7.81875C29.9456 8.10188 30.4655 8.44047 31.012 8.9875C31.5589 9.53438 31.8973 10.0552 32.1813 10.7844C32.3952 11.3344 32.65 12.1613 32.7194 13.6847C32.7942 15.3319 32.8105 15.8266 32.8105 19.9966C32.8105 24.1666 32.7942 24.6614 32.7194 26.3084C32.6497 27.8319 32.3952 28.6587 32.1813 29.2089C31.8981 29.9381 31.5589 30.4573 31.012 31.0039C30.4652 31.5508 29.9459 31.8892 29.2164 32.1725C28.6663 32.3873 27.8387 32.6413 26.3153 32.7109C24.6681 32.7858 24.1734 32.802 20.0014 32.802C15.8292 32.802 15.3347 32.7858 13.6877 32.7109C12.1642 32.6406 11.3373 32.3861 10.7861 32.1722C10.057 31.8889 9.53609 31.5505 8.98922 31.0036C8.44234 30.4567 8.10391 29.9372 7.82 29.2077C7.60609 28.6575 7.35125 27.8306 7.28188 26.3072C7.20703 24.66 7.19203 24.1653 7.19203 19.9927C7.19203 15.8202 7.20703 15.328 7.28188 13.6808C7.35156 12.1573 7.60609 11.3305 7.82 10.7797C8.10328 10.0505 8.44234 9.52969 8.98938 8.98281C9.53625 8.43594 10.057 8.09734 10.7862 7.81359C11.337 7.59875 12.1642 7.34484 13.6877 7.27484C15.1291 7.20969 15.6877 7.19016 18.5997 7.18687V7.19078ZM28.342 9.78516C27.3069 9.78516 26.467 10.6242 26.467 11.6595C26.467 12.6947 27.3069 13.5345 28.342 13.5345C29.3772 13.5345 30.217 12.6947 30.217 11.6595C30.217 10.6244 29.3772 9.78453 28.342 9.78453V9.78516ZM20.0014 11.9759C15.5702 11.9759 11.9773 15.5688 11.9773 20.0002C11.9773 24.4316 15.5702 28.0227 20.0014 28.0227C24.4328 28.0227 28.0244 24.4316 28.0244 20.0002C28.0244 15.5689 24.4325 11.9759 20.0011 11.9759H20.0014ZM20.0014 14.7917C22.8778 14.7917 25.2098 17.1234 25.2098 20.0002C25.2098 22.8766 22.8778 25.2086 20.0014 25.2086C17.1248 25.2086 14.7931 22.8766 14.7931 20.0002C14.7931 17.1234 17.1248 14.7917 20.0014 14.7917Z"
        fill="white"
      />
      <defs>
        <radialGradient
          id="paint0_radial_789_8645"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(10.625 43.0808) rotate(-90) scale(39.643 36.8711)"
        >
          <stop stop-color="#FFDD55" />
          <stop offset="0.1" stop-color="#FFDD55" />
          <stop offset="0.5" stop-color="#FF543E" />
          <stop offset="1" stop-color="#C837AB" />
        </radialGradient>
        <radialGradient
          id="paint1_radial_789_8645"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(-6.70016 2.88141) rotate(78.681) scale(17.7206 73.045)"
        >
          <stop stop-color="#3771C8" />
          <stop offset="0.128" stop-color="#3771C8" />
          <stop offset="1" stop-color="#6600FF" stop-opacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
};

/**
 // region LOADING ICON
 * @param param1
 */
export const LoadingIcon = ({ size = 40 }: IIcon) => {
  return (
    <svg
      aria-hidden="true"
      className={`inline w-${size} h-${size} animate-spin fill-blue-600 text-gray-200 dark:text-gray-600`}
      viewBox="0 0 100 101"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
        fill="currentColor"
      />
      <path
        d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
        fill="currentFill"
      />
    </svg>
  );
};

/**
 // #region EDIT ICON Two
 * @param param0
 * @returns
 */
export const EditIconTwo = ({ size = 24 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M19 3C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19ZM16.7 9.35C16.92 9.14 16.92 8.79 16.7 8.58L15.42 7.3C15.3705 7.24765 15.3108 7.20594 15.2446 7.17744C15.1784 7.14895 15.1071 7.13425 15.035 7.13425C14.9629 7.13425 14.8916 7.14895 14.8254 7.17744C14.7592 7.20594 14.6995 7.24765 14.65 7.3L13.65 8.3L15.7 10.35L16.7 9.35ZM7 14.94V17H9.06L15.12 10.94L13.06 8.88L7 14.94Z"
        fill="white"
      />
    </svg>
  );
};

/**
 // #region Camera Icon
 * @param param0
 * @returns
 */
export const Camera = ({ size = 24 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.33366 6.33335H11.0837L14.2503 3.16669H23.7503L26.917 6.33335H31.667C32.5068 6.33335 33.3123 6.66698 33.9062 7.26085C34.5 7.85471 34.8337 8.66017 34.8337 9.50002V28.5C34.8337 29.3399 34.5 30.1453 33.9062 30.7392C33.3123 31.3331 32.5068 31.6667 31.667 31.6667H6.33366C5.49381 31.6667 4.68835 31.3331 4.09449 30.7392C3.50062 30.1453 3.16699 29.3399 3.16699 28.5V9.50002C3.16699 8.66017 3.50062 7.85471 4.09449 7.26085C4.68835 6.66698 5.49381 6.33335 6.33366 6.33335ZM19.0003 11.0834C16.9007 11.0834 14.8871 11.9174 13.4024 13.4021C11.9177 14.8868 11.0837 16.9004 11.0837 19C11.0837 21.0997 11.9177 23.1133 13.4024 24.5979C14.8871 26.0826 16.9007 26.9167 19.0003 26.9167C21.1 26.9167 23.1136 26.0826 24.5983 24.5979C26.0829 23.1133 26.917 21.0997 26.917 19C26.917 16.9004 26.0829 14.8868 24.5983 13.4021C23.1136 11.9174 21.1 11.0834 19.0003 11.0834ZM19.0003 14.25C20.2601 14.25 21.4683 14.7505 22.3591 15.6413C23.2499 16.5321 23.7503 17.7402 23.7503 19C23.7503 20.2598 23.2499 21.468 22.3591 22.3588C21.4683 23.2496 20.2601 23.75 19.0003 23.75C17.7405 23.75 16.5324 23.2496 15.6416 22.3588C14.7508 21.468 14.2503 20.2598 14.2503 19C14.2503 17.7402 14.7508 16.5321 15.6416 15.6413C16.5324 14.7505 17.7405 14.25 19.0003 14.25Z"
        fill="white"
      />
    </svg>
  );
};

/**
 // #region Tick mark Icon
 * @param param0
 * @returns
 */
export const Tick = ({ size = 24 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 22 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11 1.875C9.09636 1.875 7.23546 2.4395 5.65264 3.49711C4.06982 4.55471 2.83616 6.05793 2.10766 7.81667C1.37917 9.57541 1.18856 11.5107 1.55995 13.3777C1.93133 15.2448 2.84802 16.9598 4.1941 18.3059C5.54018 19.652 7.25519 20.5687 9.12226 20.9401C10.9893 21.3114 12.9246 21.1208 14.6833 20.3923C16.4421 19.6638 17.9453 18.4302 19.0029 16.8474C20.0605 15.2645 20.625 13.4036 20.625 11.5C20.625 8.94729 19.6109 6.49913 17.8059 4.6941C16.0009 2.88906 13.5527 1.875 11 1.875ZM9.625 15.3431L6.1875 11.9056L7.28063 10.8125L9.625 13.1569L14.7194 8.0625L15.8166 9.15288L9.625 15.3431Z"
        fill="url(#paint0_linear_1166_6238)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_1166_6238"
          x1="19.7489"
          y1="8.22275"
          x2="2.66451"
          y2="8.22275"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/**
// #region Player Icon
 */

export const PlayerIcon = () => {
  return (
    <svg
      width="277"
      height="664"
      viewBox="0 0 277 664"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M63.5064 0C28.9737 0 0.984375 28.0167 0.984375 62.5832C0.984375 97.1498 28.9737 125.166 63.5064 125.166C98.0391 125.166 126.028 97.1498 126.028 62.5832C126.028 28.0167 98.0391 0 63.5064 0ZM63.5064 109.564C37.5726 109.564 16.5378 88.5081 16.5378 62.5489C16.5378 36.5898 37.5726 15.5344 63.5064 15.5344C89.4402 15.5344 110.475 36.5898 110.475 62.5489C110.475 88.5081 89.4402 109.564 63.5064 109.564Z"
        fill="url(#paint0_linear_1166_22768)"
      />
      <path
        d="M63.5049 104.591C86.6826 104.591 105.472 85.7838 105.472 62.5835C105.472 39.3832 86.6826 20.5756 63.5049 20.5756C40.3273 20.5756 21.5381 39.3832 21.5381 62.5835C21.5381 85.7838 40.3273 104.591 63.5049 104.591Z"
        fill="url(#paint1_linear_1166_22768)"
      />
      <path
        d="M255.357 629.257C249.67 629.257 245.079 624.662 245.079 618.969V567.703C245.079 534.131 233.02 501.622 211.094 476.177L90.5039 336.23C65.3581 307.048 51.5176 269.772 51.5176 231.262V52.2567C51.5176 46.5642 56.1082 41.9691 61.7952 41.9691C67.4821 41.9691 72.0728 46.5642 72.0728 52.2567V231.262C72.0728 264.834 84.1318 297.343 106.057 322.788L226.648 462.734C251.794 491.917 265.634 529.192 265.634 567.703V618.969C265.634 624.628 261.044 629.257 255.357 629.257Z"
        fill="url(#paint2_linear_1166_22768)"
      />
      <path
        d="M255.124 560.813C254.234 560.813 253.48 560.093 253.411 559.202C252.658 546.308 250.26 533.517 246.217 521.24C245.909 520.349 246.423 519.388 247.313 519.08C248.204 518.771 249.163 519.286 249.472 520.177C253.583 532.728 256.084 545.793 256.837 559.03C256.906 559.99 256.186 560.779 255.227 560.848C255.193 560.813 255.159 560.813 255.124 560.813ZM230.938 487.188C230.39 487.188 229.841 486.914 229.499 486.399C225.902 480.878 221.893 475.563 217.577 470.556L205.107 456.085C204.49 455.365 204.559 454.302 205.278 453.65C205.997 453.033 207.059 453.102 207.71 453.822L220.181 468.293C224.6 473.403 228.677 478.855 232.377 484.513C232.891 485.302 232.685 486.365 231.863 486.879C231.589 487.119 231.246 487.188 230.938 487.188ZM180.817 427.005C180.338 427.005 179.858 426.799 179.516 426.422L153.924 396.725C153.308 396.005 153.376 394.942 154.096 394.291C154.815 393.673 155.877 393.742 156.528 394.462L182.119 424.159C182.736 424.879 182.667 425.942 181.948 426.594C181.605 426.868 181.228 427.005 180.817 427.005ZM129.669 367.645C129.19 367.645 128.71 367.44 128.367 367.063L102.776 337.365C102.159 336.645 102.228 335.582 102.947 334.931C103.667 334.279 104.729 334.382 105.38 335.102L130.971 364.799C131.588 365.519 131.519 366.582 130.8 367.234C130.457 367.508 130.08 367.645 129.669 367.645ZM80.9534 306.468C80.3367 306.468 79.7543 306.16 79.446 305.577C73.0054 294.02 68.0721 281.675 64.7833 268.884C64.5435 267.958 65.0916 267.032 66.0166 266.792C66.9416 266.552 67.8666 267.101 68.1064 268.027C71.2924 280.543 76.1229 292.614 82.4265 303.896C82.8719 304.719 82.5978 305.782 81.7756 306.228C81.5358 306.4 81.2274 306.468 80.9534 306.468ZM61.8028 231.368C60.8435 231.368 60.0898 230.614 60.0898 229.654V190.458C60.0898 189.498 60.8435 188.743 61.8028 188.743C62.762 188.743 63.5157 189.498 63.5157 190.458V229.654C63.5157 230.58 62.762 231.368 61.8028 231.368ZM61.8028 152.976C60.8435 152.976 60.0898 152.222 60.0898 151.262V112.066C60.0898 111.106 60.8435 110.351 61.8028 110.351C62.762 110.351 63.5157 111.106 63.5157 112.066V151.262C63.5157 152.188 62.762 152.976 61.8028 152.976Z"
        fill="white"
      />
      <path
        d="M255.363 620.691C254.404 620.691 253.65 619.937 253.65 618.976V598.401C253.65 597.441 254.404 596.686 255.363 596.686C256.323 596.686 257.076 597.441 257.076 598.401V618.976C257.076 619.902 256.323 620.691 255.363 620.691Z"
        fill="white"
      />
      <path
        d="M265.908 663.551H246.21C241.653 663.551 237.919 659.847 237.919 655.252V600.968C237.919 596.407 241.619 592.669 246.21 592.669H265.908C270.465 592.669 274.199 596.372 274.199 600.968V655.252C274.199 659.813 270.499 663.551 265.908 663.551Z"
        fill="url(#paint3_linear_1166_22768)"
      />
      <path
        d="M270.191 598.09H250.493C245.936 598.09 242.202 601.793 242.202 606.388V659.541H244.223V608.377C244.223 603.817 247.923 600.079 252.514 600.079H272.213C273.994 600.079 275.639 600.662 276.975 601.588C275.467 599.496 273.001 598.09 270.191 598.09Z"
        fill="white"
      />
      <path
        d="M33.9745 67.7296C33.9745 47.9087 50.0075 31.86 69.809 31.86C76.9691 31.86 83.6153 33.9861 89.1994 37.5867C82.6903 30.8655 73.6118 26.7161 63.5055 26.7161C43.704 26.7161 27.6709 42.7649 27.6709 62.5858C27.6709 75.2396 34.2143 86.3159 44.1151 92.6943C37.8457 86.2474 33.9745 77.4343 33.9745 67.7296Z"
        fill="white"
      />
      <defs>
        <linearGradient
          id="paint0_linear_1166_22768"
          x1="120.337"
          y1="41.274"
          x2="9.36077"
          y2="41.274"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_1166_22768"
          x1="101.652"
          y1="48.28"
          x2="27.1606"
          y2="48.28"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient
          id="paint2_linear_1166_22768"
          x1="255.889"
          y1="235.629"
          x2="65.8607"
          y2="235.629"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient
          id="paint3_linear_1166_22768"
          x1="272.548"
          y1="616.042"
          x2="240.349"
          y2="616.042"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/**
// #region Rectangle Icon
 */

export const RectangleIcon = () => {
  return (
    <svg
      width="980"
      height="150"
      viewBox="0 0 980 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        width="980"
        height="150"
        rx="75"
        fill="url(#paint0_linear_1166_22785)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_1166_22785"
          x1="935.397"
          y1="49.463"
          x2="65.6478"
          y2="49.463"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/**
// #region Round Rectangle Icon
 */

export const RoundRectangleIcon = ({ className = 'w-[176] h-[176]' }: any) => {
  return (
    <svg
      className={className}
      viewBox="0 0 176 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_1166_22791)">
        <rect
          x="24"
          y="10"
          width="128"
          height="128"
          rx="64"
          fill="url(#paint0_linear_1166_22791)"
        />
        <rect
          x="26"
          y="12"
          width="124"
          height="124"
          rx="62"
          stroke="white"
          stroke-width="4"
        />
      </g>
      <path
        d="M87.9539 33.5681C86.7718 33.5681 85.5895 33.833 84.6738 34.3628L55.4359 51.2755C53.6041 52.3351 53.6041 54.0107 55.4359 55.0703L84.6738 71.983C86.5055 73.0426 89.4021 73.0426 91.2336 71.983L120.472 55.0703C122.303 54.0109 122.303 52.3351 120.472 51.2757L91.2336 34.363C90.3178 33.8328 89.1358 33.5681 87.9539 33.5681ZM87.7962 43.7337C89.5214 43.7523 91.0724 44.1474 92.4493 44.9189C93.391 45.4467 94.0077 46.0488 94.2994 46.7254C94.5814 47.3967 94.598 48.2813 94.3492 49.3792L94.0429 50.4714C93.84 51.253 93.7979 51.8151 93.9166 52.1577C94.0256 52.4952 94.2962 52.7851 94.7285 53.0274L95.3774 53.3907L89.016 56.9547L88.3091 56.5591C87.5211 56.1177 87.0181 55.6188 86.8003 55.0623C86.5729 54.5006 86.6108 53.607 86.914 52.3816L87.2057 51.2814C87.3754 50.6262 87.392 50.0891 87.2554 49.6702C87.1304 49.2445 86.8469 48.9078 86.4048 48.6601C85.732 48.2832 84.9262 48.1477 83.9874 48.2538C83.0389 48.3546 82.0595 48.6879 81.0493 49.2539C80.0977 49.787 79.2332 50.4544 78.4557 51.256C77.6688 52.0526 76.9933 52.9642 76.4293 53.9908L71.9026 51.4543C72.9205 50.4322 73.9206 49.5381 74.903 48.7721C75.8856 48.0065 76.9231 47.3174 78.0157 46.7049C80.8822 45.0989 83.5478 44.1439 86.0126 43.8401C86.6042 43.7643 87.2002 43.7287 87.7966 43.7335L87.7962 43.7337ZM97.5114 54.5864L102.644 57.4621L96.2826 61.0261L91.1498 58.1506L97.5114 54.5864ZM53.4835 58.2741C52.3824 58.2444 51.6338 59.104 51.6338 60.6245V90.8085C51.6338 92.924 53.0827 95.4335 54.9145 96.4914L83.0378 112.732C84.8696 113.79 86.3185 112.953 86.3185 110.838V80.6533C86.3185 78.5379 84.8696 76.0289 83.0378 74.9708L54.9145 58.7306C54.3996 58.4329 53.9144 58.2852 53.4835 58.2737V58.2741ZM122.538 58.2745C122.107 58.2859 121.622 58.4333 121.107 58.731L92.9829 74.9712C91.1511 76.0291 89.7022 78.5386 89.7022 80.6541V110.839C89.7022 112.954 91.1511 113.79 92.9829 112.732L121.107 96.4922C122.939 95.4343 124.387 92.9251 124.387 90.8097V60.6249C124.387 59.1048 123.639 58.2454 122.538 58.2748V58.2745ZM60.992 70.477C62.2464 70.7386 63.3919 71.0584 64.4285 71.4365C65.4677 71.8159 66.4719 72.285 67.4298 72.8386C69.9589 74.299 71.8869 75.9631 73.2137 77.8308C74.5405 79.6875 75.2039 81.6679 75.2039 83.7721C75.2039 84.8516 75.0018 85.7042 74.5976 86.33C74.1932 86.9448 73.5039 87.4612 72.5296 87.8793L71.5343 88.2468C70.8294 88.5228 70.3681 88.8073 70.1504 89.1004C69.9329 89.382 69.8241 89.7707 69.8241 90.2665V91.0101L64.2111 87.769V86.9594C64.211 86.0559 64.382 85.356 64.7241 84.8596C65.0662 84.3521 65.7866 83.8757 66.8854 83.4304L67.8807 83.0464C68.4715 82.8148 68.9017 82.5235 69.1712 82.1723C69.4508 81.8272 69.5906 81.4013 69.5908 80.8945C69.5908 80.1236 69.3419 79.3797 68.8443 78.6627C68.3467 77.9347 67.6523 77.3132 66.7608 76.7984C65.9212 76.3137 65.0141 75.9774 64.0396 75.7893C63.0652 75.5902 62.0494 75.5491 60.992 75.6658V70.477ZM112.584 72.1244C112.875 72.1244 113.145 72.1559 113.394 72.2188C114.721 72.5433 115.384 73.7577 115.384 75.862C115.384 76.9415 115.182 78.0276 114.778 79.1203C114.373 80.2019 113.684 81.5142 112.71 83.0572L111.714 84.5739C111.009 85.6639 110.548 86.481 110.33 87.0252C110.113 87.5583 110.004 88.0728 110.004 88.5685V89.3121L104.391 92.553V91.7434C104.391 90.8399 104.562 89.9424 104.904 89.0508C105.246 88.1483 105.967 86.8401 107.065 85.1263L108.061 83.5931C108.652 82.6789 109.082 81.8907 109.351 81.2285C109.631 80.5601 109.771 79.9725 109.771 79.4656C109.771 78.6946 109.522 78.2379 109.025 78.0955C108.527 77.9423 107.832 78.1228 106.941 78.6372C106.101 79.1222 105.194 79.8333 104.22 80.7704C103.246 81.6967 102.23 82.8286 101.172 84.166V78.977C102.427 77.7902 103.572 76.7874 104.608 75.9684C105.645 75.1496 106.645 74.462 107.609 73.9056C109.665 72.7189 111.323 72.1251 112.584 72.1242L112.584 72.1244ZM64.2109 90.2152L69.8241 93.4557V99.3387L64.2111 96.0982V90.2154L64.2109 90.2152ZM110.004 91.7579V97.6408L104.391 100.881V94.9988L110.004 91.7579Z"
        fill="white"
      />
      <defs>
        <filter
          id="filter0_d_1166_22791"
          x="0"
          y="0"
          width="176"
          height="176"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="14" />
          <feGaussianBlur stdDeviation="12" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_1166_22791"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_1166_22791"
            result="shape"
          />
        </filter>
        <linearGradient
          id="paint0_linear_1166_22791"
          x1="146.174"
          y1="52.2084"
          x2="32.5744"
          y2="52.2084"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/**
// #region Round Play Icon
 */

export const RoundPlayIcon = ({ className = 'w-[176] h-[176]' }: any) => {
  return (
    <svg
      className={className}
      viewBox="0 0 176 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_1166_28416)">
        <rect
          x="24"
          y="10"
          width="128"
          height="128"
          rx="64"
          fill="url(#paint0_linear_1166_28416)"
        />
        <rect
          x="26"
          y="12"
          width="124"
          height="124"
          rx="62"
          stroke="white"
          stroke-width="4"
        />
      </g>
      <path
        d="M112.692 77.0315C111.425 81.8439 105.439 85.2445 93.4674 92.046C81.8943 98.6207 76.108 101.908 71.4447 100.587C69.5168 100.04 67.7602 99.0031 66.3435 97.5737C62.917 94.1165 62.917 87.411 62.917 74C62.917 60.589 62.917 53.8835 66.3435 50.4264C67.7602 48.9971 69.5168 47.9595 71.4447 47.4132C76.108 46.0917 81.8943 49.3792 93.4674 55.9541C105.439 62.7554 111.425 66.1561 112.692 70.9685C113.214 72.9551 113.214 75.0449 112.692 77.0315Z"
        stroke="white"
        stroke-width="4"
        stroke-linejoin="round"
      />
      <defs>
        <filter
          id="filter0_d_1166_28416"
          x="0"
          y="0"
          width="176"
          height="176"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="14" />
          <feGaussianBlur stdDeviation="12" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_1166_28416"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_1166_28416"
            result="shape"
          />
        </filter>
        <linearGradient
          id="paint0_linear_1166_28416"
          x1="146.174"
          y1="52.2084"
          x2="32.5744"
          y2="52.2084"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

// #region Round Pause Icon
export const RoundPauseIcon = ({ className = 'w-[176] h-[176]' }: any) => {
  return (
    <svg
      className={className}
      viewBox="0 0 176 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_1166_28416)">
        <rect
          x="24"
          y="10"
          width="128"
          height="128"
          rx="64"
          fill="url(#paint0_linear_1166_28416)"
        />
        <rect
          x="26"
          y="12"
          width="124"
          height="124"
          rx="62"
          stroke="white"
          stroke-width="4"
        />
      </g>
      <path
        d="M58.833 56.2083C58.833 51.3175 58.833 48.8721 60.3524 47.3527C61.8718 45.8333 64.3172 45.8333 69.208 45.8333C74.0988 45.8333 76.5442 45.8333 78.0636 47.3527C79.583 48.8721 79.583 51.3175 79.583 56.2083V90.7917C79.583 95.6825 79.583 98.1278 78.0636 99.6474C76.5442 101.167 74.0988 101.167 69.208 101.167C64.3172 101.167 61.8718 101.167 60.3524 99.6474C58.833 98.1278 58.833 95.6825 58.833 90.7917V56.2083Z"
        stroke="white"
        stroke-width="1.5"
      />
      <path
        d="M93.417 56.2083C93.417 51.3175 93.417 48.8721 94.9362 47.3527C96.4558 45.8333 98.9012 45.8333 103.792 45.8333C108.683 45.8333 111.128 45.8333 112.648 47.3527C114.167 48.8721 114.167 51.3175 114.167 56.2083V90.7917C114.167 95.6825 114.167 98.1278 112.648 99.6474C111.128 101.167 108.683 101.167 103.792 101.167C98.9012 101.167 96.4558 101.167 94.9362 99.6474C93.417 98.1278 93.417 95.6825 93.417 90.7917V56.2083Z"
        stroke="white"
        stroke-width="1.5"
      />
      <defs>
        <filter
          id="filter0_d_1166_28416"
          x="0"
          y="0"
          width="176"
          height="176"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="14" />
          <feGaussianBlur stdDeviation="12" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_1166_28416"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_1166_28416"
            result="shape"
          />
        </filter>
        <linearGradient
          id="paint0_linear_1166_28416"
          x1="146.174"
          y1="52.2084"
          x2="32.5744"
          y2="52.2084"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

// region RADIO ICON
export const RadioIcon = () => {
  return (
    <svg
      width="46"
      height="36"
      viewBox="0 0 46 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M9.38944 0.882154C9.68177 1.19886 9.84574 1.62793 9.84535 2.07512C9.84496 2.52231 9.68023 2.95105 9.38735 3.26715C7.59068 5.19817 6.1657 7.49417 5.19456 10.0228C4.22342 12.5514 3.72534 15.2626 3.72902 18.0002C3.72546 20.769 4.23516 23.5105 5.22805 26.0632C6.22095 28.616 7.67696 30.9282 9.51027 32.8637C9.66019 33.0179 9.78022 33.2028 9.86339 33.4076C9.94655 33.6124 9.9912 33.833 9.99473 34.0566C9.99826 34.2802 9.9606 34.5024 9.88394 34.7101C9.80728 34.9179 9.69316 35.1071 9.54819 35.2668C9.40323 35.4265 9.23032 35.5534 9.03952 35.6403C8.84872 35.7272 8.64383 35.7723 8.43677 35.7729C8.2297 35.7735 8.02458 35.7297 7.83334 35.6439C7.6421 35.5582 7.46855 35.4322 7.32277 35.2734C5.19269 33.0238 3.50091 30.3366 2.34704 27.3701C1.19316 24.4036 0.600526 21.2178 0.604019 18.0002C0.604019 11.3132 3.1186 5.25615 7.17902 0.879903C7.47227 0.564188 7.86955 0.387091 8.28362 0.387513C8.69768 0.387935 9.09674 0.565842 9.38944 0.882154ZM36.7832 1.04415C37.0792 0.731402 37.478 0.558335 37.8921 0.562976C38.3062 0.567616 38.7016 0.749584 38.9915 1.0689C43.1019 5.58554 45.4023 11.6672 45.3957 18.0002C45.3957 24.6692 42.8957 30.7127 38.8519 35.0867C38.5591 35.4035 38.1617 35.5818 37.7472 35.5822C37.3326 35.5826 36.9349 35.4052 36.6415 35.0889C36.3481 34.7726 36.1831 34.3434 36.1827 33.8957C36.1823 33.448 36.3466 33.0185 36.6394 32.7017C38.4277 30.772 39.8457 28.48 40.812 25.9572C41.7784 23.4344 42.2741 20.7303 42.2707 18.0002C42.2779 12.551 40.2992 7.3176 36.7624 3.4314C36.4725 3.11203 36.3119 2.68144 36.3158 2.23425C36.3197 1.78705 36.4878 1.35757 36.7832 1.04415ZM15.3082 7.84815C15.5913 8.17488 15.7427 8.6097 15.729 9.05696C15.7154 9.50422 15.5378 9.92731 15.2353 10.2332C13.2582 12.2312 12.0603 14.9627 12.0603 17.9597C12.0603 20.9927 13.2874 23.7534 15.3061 25.7582C15.6111 26.0613 15.7921 26.4829 15.8093 26.9302C15.8265 27.3774 15.6785 27.8138 15.3978 28.1432C15.1171 28.4726 14.7267 28.668 14.3126 28.6866C13.8984 28.7052 13.4944 28.5453 13.1894 28.2422C10.5811 25.6524 8.93527 22.0097 8.93527 17.9597C8.93527 13.9569 10.5415 10.3547 13.1019 7.76715C13.4047 7.46164 13.8075 7.29855 14.2216 7.31374C14.6358 7.32893 15.0274 7.52116 15.3103 7.84815M30.7978 7.93365C31.0841 7.61037 31.4775 7.42309 31.8916 7.41296C32.3057 7.40283 32.7066 7.5707 33.0061 7.87965C35.4999 10.4559 37.0624 14.0154 37.0624 17.9597C37.0624 21.9534 35.4644 25.5489 32.9165 28.1319C32.7678 28.288 32.5918 28.4105 32.3987 28.4923C32.2057 28.5741 31.9995 28.6137 31.7922 28.6086C31.5848 28.6034 31.3805 28.5538 31.1912 28.4626C31.0018 28.3713 30.8311 28.2402 30.6891 28.077C30.5471 27.9138 30.4366 27.7217 30.364 27.5119C30.2915 27.3021 30.2583 27.0788 30.2665 26.855C30.2747 26.6312 30.324 26.4114 30.4117 26.2084C30.4993 26.0054 30.6235 25.8233 30.7769 25.6727C32.7457 23.6769 33.9374 20.9477 33.9374 17.9597C33.9374 15.0054 32.7728 12.3077 30.8457 10.3187C30.5466 10.0092 30.3736 9.58409 30.3646 9.13686C30.3556 8.68964 30.5114 8.25687 30.7978 7.93365Z"
        fill="white"
      />
      <path
        d="M26.4502 14.5148C28.3168 15.9953 29.2502 16.7356 29.2502 18.0023C29.2502 19.2668 28.3168 20.0048 26.4502 21.4853C25.9634 21.8748 25.4645 22.2462 24.9543 22.5991C24.5439 22.8803 24.0772 23.1706 23.5939 23.4563C21.7314 24.5588 20.8022 25.1078 19.9668 24.4981C19.1314 23.8906 19.0564 22.6126 18.9043 20.0633C18.8627 19.3433 18.8335 18.6346 18.8335 18.0001C18.8335 17.3656 18.8606 16.6591 18.9043 15.9368C19.0543 13.3876 19.1314 12.1118 19.9668 11.5043C20.8002 10.8946 21.7314 11.4436 23.5918 12.5438C24.0772 12.8296 24.5439 13.1198 24.9543 13.4011C25.4252 13.7228 25.9356 14.1076 26.4502 14.5148Z"
        fill="white"
      />
    </svg>
  );
};

// region MICRO PHONE ICON
export const MicroPhoneIcon = () => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_632_892)">
        <g filter="url(#filter0_d_632_892)">
          <path
            d="M24.1885 16.6133C24.1885 19.6455 21.7207 22.1133 18.6885 22.1133H13.3115C10.2793 22.1133 7.81152 19.6455 7.81152 16.6133V15.6133H5.81152V16.6133C5.81152 20.749 9.17578 24.1133 13.3115 24.1133H15V30H17V24.1133H18.6885C22.8242 24.1133 26.1885 20.749 26.1885 16.6133V15.6133H24.1885V16.6133Z"
            fill="white"
          />
        </g>
        <g filter="url(#filter1_d_632_892)">
          <path
            d="M18.6885 19.7803C20.4346 19.7803 21.8555 18.3594 21.8555 16.6133V5.16699C21.8555 3.4209 20.4346 2 18.6885 2H13.3115C11.5654 2 10.1445 3.4209 10.1445 5.16699V16.6133C10.1445 18.3594 11.5654 19.7803 13.3115 19.7803H18.6885Z"
            fill="white"
          />
        </g>
        <g filter="url(#filter2_d_632_892)">
          <path
            d="M5.81201 4.89001H7.81201V12.89H5.81201V4.89001Z"
            fill="white"
          />
        </g>
        <g filter="url(#filter3_d_632_892)">
          <path d="M24.188 4.89001H26.188V12.89H24.188V4.89001Z" fill="white" />
        </g>
        <g filter="url(#filter4_d_632_892)">
          <path d="M27.188 6.89001H29.188V10.89H27.188V6.89001Z" fill="white" />
        </g>
        <g filter="url(#filter5_d_632_892)">
          <path
            d="M2.81201 6.89001H4.81201V10.89H2.81201V6.89001Z"
            fill="white"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_632_892"
          x="1.81152"
          y="15.6133"
          width="28.377"
          height="22.3867"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_892"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_892"
            result="shape"
          />
        </filter>
        <filter
          id="filter1_d_632_892"
          x="6.14453"
          y="2"
          width="19.7109"
          height="25.7803"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_892"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_892"
            result="shape"
          />
        </filter>
        <filter
          id="filter2_d_632_892"
          x="1.81201"
          y="4.89001"
          width="10"
          height="16"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_892"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_892"
            result="shape"
          />
        </filter>
        <filter
          id="filter3_d_632_892"
          x="20.188"
          y="4.89001"
          width="10"
          height="16"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_892"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_892"
            result="shape"
          />
        </filter>
        <filter
          id="filter4_d_632_892"
          x="23.188"
          y="6.89001"
          width="10"
          height="12"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_892"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_892"
            result="shape"
          />
        </filter>
        <filter
          id="filter5_d_632_892"
          x="-1.18799"
          y="6.89001"
          width="10"
          height="12"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_892"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_892"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_632_892">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

// region ROCK GUITER ICON
export const RockGuitarIcon = () => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_632_901)">
        <g filter="url(#filter0_d_632_901)">
          <path
            d="M24.656 4.5733L26.236 2.99463C26.4861 2.74467 26.8252 2.60425 27.1787 2.60425C27.5323 2.60425 27.8713 2.74467 28.1214 2.99463L29.064 3.9373C29.314 4.18733 29.4544 4.52641 29.4544 4.87996C29.4544 5.23352 29.314 5.57259 29.064 5.82263L27.484 7.40263L24.656 4.5733ZM23.2427 5.98796L18.148 11.0813L17.9347 10.8706C17.5239 10.4598 17.0215 10.1525 16.4686 9.97399C15.9158 9.79547 15.3285 9.75086 14.7551 9.84383C14.1816 9.9368 13.6385 10.1647 13.1704 10.5087C12.7023 10.8528 12.3226 11.3031 12.0627 11.8226L11.508 12.9333C11.4282 13.0925 11.2984 13.2211 11.1385 13.2994C10.9786 13.3776 10.7974 13.4013 10.6227 13.3666L10.5267 13.3466C9.36514 13.1146 8.16163 13.2158 7.05514 13.6386C5.94864 14.0614 4.98427 14.7885 4.27337 15.736C3.11355 17.2838 2.55058 19.1979 2.68773 21.1272C2.82487 23.0565 3.65293 24.8717 5.02004 26.24L5.81871 27.0373C7.18693 28.4044 9.00214 29.2325 10.9315 29.3696C12.8608 29.5068 14.7749 28.9438 16.3227 27.784C17.2702 27.0731 17.9973 26.1087 18.4201 25.0022C18.8428 23.8957 18.9441 22.6922 18.712 21.5306L18.692 21.4346C18.6577 21.2602 18.6815 21.0793 18.7598 20.9196C18.838 20.76 18.9664 20.6304 19.1254 20.5506L20.2347 19.996C20.7546 19.7362 21.2053 19.3566 21.5496 18.8885C21.8939 18.4203 22.1221 17.877 22.2152 17.3034C22.3083 16.7297 22.2637 16.1422 22.0851 15.5892C21.9065 15.0361 21.5991 14.5335 21.188 14.1226L20.9747 13.9106L26.0694 8.8173L23.2427 5.98796ZM12.5854 19.4146C12.3996 19.2289 12.2522 19.0083 12.1517 18.7656C12.0511 18.5228 11.9994 18.2627 11.9994 18C11.9994 17.4694 12.2102 16.9605 12.5854 16.5853C12.9606 16.2101 13.4694 15.9993 14 15.9993C14.5306 15.9993 15.0395 16.2101 15.4147 16.5853C15.6004 16.7711 15.7477 16.9916 15.8481 17.2343C15.9486 17.477 16.0003 17.7371 16.0002 17.9998C16.0001 18.2624 15.9483 18.5225 15.8478 18.7652C15.7472 19.0078 15.5998 19.2283 15.414 19.414C15.2283 19.5997 15.0077 19.7469 14.765 19.8474C14.5223 19.9479 14.2622 19.9995 13.9996 19.9995C13.7369 19.9994 13.4768 19.9476 13.2342 19.847C12.9915 19.7465 12.7711 19.6004 12.5854 19.4146Z"
            fill="white"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_632_901"
          x="-1.33252"
          y="2.60425"
          width="34.7871"
          height="34.7856"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_901"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_901"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_632_901">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

// region HEAD PHONE ICON
export const HeadPhoneIcon = () => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_632_905)">
        <g filter="url(#filter0_d_632_905)">
          <path
            d="M5.33317 16H9.33317C10.0404 16 10.7187 16.2809 11.2188 16.781C11.7189 17.2811 11.9998 17.9594 11.9998 18.6666V25.3333C11.9998 26.0405 11.7189 26.7188 11.2188 27.2189C10.7187 27.719 10.0404 28 9.33317 28H5.33317C4.62593 28 3.94765 27.719 3.44755 27.2189C2.94746 26.7188 2.6665 26.0405 2.6665 25.3333V16C2.6665 8.63596 8.63584 2.66663 15.9998 2.66663C23.3638 2.66663 29.3332 8.63596 29.3332 16V25.3333C29.3332 26.0405 29.0522 26.7188 28.5521 27.2189C28.052 27.719 27.3737 28 26.6665 28H22.6665C21.9593 28 21.281 27.719 20.7809 27.2189C20.2808 26.7188 19.9998 26.0405 19.9998 25.3333V18.6666C19.9998 17.9594 20.2808 17.2811 20.7809 16.781C21.281 16.2809 21.9593 16 22.6665 16H26.6665C26.6665 13.171 25.5427 10.4579 23.5423 8.45749C21.5419 6.4571 18.8288 5.33329 15.9998 5.33329C13.1709 5.33329 10.4578 6.4571 8.45736 8.45749C6.45698 10.4579 5.33317 13.171 5.33317 16Z"
            fill="white"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_632_905"
          x="-1.3335"
          y="2.66663"
          width="34.6665"
          height="33.3334"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_905"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_905"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_632_905">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

// region JAZZ ICON
export const JazzIcon = () => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_632_909)">
        <g filter="url(#filter0_d_632_909)">
          <path
            d="M28.862 3.00304L28.712 2.92304C27.2655 2.12453 25.5936 1.83239 23.962 2.09304L22.562 2.31804V2.31304L21.352 2.51304C19.9142 2.74594 18.5723 3.38307 17.483 4.35004C17.3744 4.23635 17.243 4.14681 17.0974 4.08726C16.9519 4.0277 16.7955 3.99946 16.6383 4.00438C16.4811 4.00929 16.3267 4.04725 16.1852 4.11578C16.0437 4.18431 15.9181 4.28188 15.8168 4.40214C15.7155 4.52239 15.6406 4.66263 15.5971 4.81374C15.5535 4.96485 15.5423 5.12343 15.5641 5.27916C15.5859 5.4349 15.6403 5.58429 15.7236 5.71763C15.807 5.85096 15.9175 5.96524 16.048 6.05304C15.8648 6.34834 15.7017 6.65571 15.56 6.97304C15.3956 6.9347 15.2246 6.93393 15.0598 6.97079C14.8951 7.00765 14.7407 7.08118 14.6083 7.18593C14.4759 7.29068 14.3688 7.42394 14.295 7.57579C14.2212 7.72765 14.1826 7.89419 14.182 8.06304C14.182 8.56004 14.506 8.98104 14.954 9.12804C14.9107 9.46795 14.8899 9.81037 14.892 10.153V10.259C14.6157 10.2885 14.3601 10.4196 14.1751 10.6269C13.99 10.8342 13.8886 11.1029 13.8906 11.3808C13.8926 11.6587 13.9978 11.9259 14.1859 12.1305C14.3739 12.3352 14.6313 12.4626 14.908 12.488L14.952 18.963L14.962 20.013C14.962 20.263 14.802 20.493 14.552 20.553C14.252 20.623 13.962 20.423 13.912 20.123L13.742 18.723L13.237 14.962L13.492 14.872C14.132 14.652 14.472 13.952 14.242 13.312C14.022 12.672 13.322 12.332 12.682 12.562L2.822 15.992C2.182 16.212 1.842 16.912 2.072 17.552C2.292 18.192 2.992 18.532 3.632 18.302L3.936 18.197L7.372 25.463C7.524 25.756 8.016 26.642 8.11 26.811L8.122 26.833C8.942 28.293 10.132 29.403 11.722 29.843C12.7807 30.1403 13.903 30.1229 14.952 29.793C17.152 29.103 18.772 27.103 18.902 24.703C18.912 24.583 18.922 24.463 18.922 24.343L18.942 9.82304C18.942 7.97304 20.292 6.39304 22.122 6.09304L23.172 5.91304V5.91004L23.17 5.90404L24.552 5.68304L28.512 5.03304C28.7356 4.99634 28.9422 4.89086 29.1031 4.73127C29.264 4.57169 29.3711 4.36593 29.4096 4.14262C29.4481 3.91932 29.4161 3.68956 29.3179 3.48532C29.2198 3.28107 29.0604 3.1125 28.862 3.00304Z"
            fill="white"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_632_909"
          x="-2"
          y="2.00024"
          width="35.4253"
          height="36.0537"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_909"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_909"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_632_909">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

// region CLASSIC GUITAR ICON
export const ClassicGuitarIcon = () => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_632_913)">
        <g filter="url(#filter0_d_632_913)">
          <path
            d="M29.431 1.625L27.9935 2.10562L27.9873 2.89687L29.0998 4.01L29.8935 4.00375L30.3748 2.56375L29.431 1.625ZM27.3998 3.9375L13.2123 17.0938L14.9123 18.7812L28.0623 4.59812L27.3998 3.9375ZM24.9248 2.72937L24.106 3.54375L25.081 4.5125L25.9248 3.72937L24.9248 2.72937ZM28.2685 6.07875L27.4873 6.925L28.456 7.8875L29.2748 7.075L28.2685 6.07875ZM23.2935 4.35875L22.481 5.1725L23.3935 6.08563L24.2373 5.29938L23.2935 4.35875ZM26.6998 7.7625L25.9185 8.6125L26.8248 9.51875L27.6435 8.7L26.6998 7.7625ZM18.9498 10.2125C17.156 9.11875 14.4498 8.625 11.681 13.2L11.231 13.1125L10.7748 13.925C11.0123 13.9875 11.6185 14.4375 11.5498 14.6812C11.331 15.3875 8.53726 18.7 7.13726 17.4625C6.95601 17.3 6.77476 17.1062 6.63726 16.8625L5.74039 17.3563C5.81726 17.9813 5.61851 18.2188 5.34164 18.3438C0.155701 20.6313 1.33226 23.2563 3.27851 26.275L3.47289 26.0875C4.85351 24.7 6.19914 22.675 7.39351 20.9188L7.77476 20.3375L8.58726 21.15L9.21851 20.5187L8.54351 19.8375L9.71851 19.3813L10.0373 19.7062L12.1185 17.6187C11.9373 17.4312 11.7498 17.2437 11.5623 17.0625L18.9498 10.2125ZM21.7935 13.0562L14.9373 20.4375L14.381 19.8813L12.2998 21.9625L12.6123 22.2812L12.1685 23.4625L11.4873 22.775L10.856 23.4125L11.656 24.2188L11.081 24.6125C9.35601 25.7937 7.29351 27.15 5.91789 28.5312L5.72164 28.7188C8.74976 30.6688 11.3748 31.8438 13.6623 26.6562C13.7873 26.3813 14.0185 26.1812 14.6498 26.2563L15.1373 25.3625C14.8998 25.2188 14.6998 25.05 14.5373 24.8625C13.2998 23.4625 16.6123 20.6625 17.3185 20.4438C17.5623 20.375 18.006 20.9813 18.0748 21.2188L18.8873 20.775L18.7998 20.325C23.3748 17.5563 22.8873 14.8438 21.7935 13.0562ZM12.931 18.4375L10.856 20.5187L11.4873 21.15L13.5685 19.0688L12.931 18.4375ZM10.0373 21.3312L9.39976 21.9625L10.0373 22.5938L10.6685 21.9625L10.0373 21.3312ZM7.94976 22.1437C6.92476 23.6562 5.78539 25.3312 4.52226 26.6437L4.70789 27.2875L5.35539 27.475C6.67476 26.2188 8.35601 25.075 9.86226 24.05L7.94976 22.1437Z"
            fill="white"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_632_913"
          x="-2.375"
          y="1.625"
          width="36.75"
          height="36.7496"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_913"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_913"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_632_913">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

// region ELECTRONIC ICON
export const ElectronicIcon = () => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_632_917)">
        <g filter="url(#filter0_d_632_917)">
          <path
            d="M26 21.0631C26.5868 21.0631 27.0625 20.5874 27.0625 20.0006C27.0625 19.4138 26.5868 18.9381 26 18.9381C25.4132 18.9381 24.9375 19.4138 24.9375 20.0006C24.9375 20.5874 25.4132 21.0631 26 21.0631Z"
            fill="white"
          />
          <path
            d="M26 13.0631C26.5868 13.0631 27.0625 12.5874 27.0625 12.0006C27.0625 11.4138 26.5868 10.9381 26 10.9381C25.4132 10.9381 24.9375 11.4138 24.9375 12.0006C24.9375 12.5874 25.4132 13.0631 26 13.0631Z"
            fill="white"
          />
          <path
            d="M32 25.0631V6.93811H0V25.0631H32ZM26 9.06311C27.6198 9.06311 28.9375 10.3809 28.9375 12.0006C28.9375 13.6204 27.6198 14.9381 26 14.9381C24.3802 14.9381 23.0625 13.6204 23.0625 12.0006C23.0625 10.3809 24.3802 9.06311 26 9.06311ZM26 17.0631C27.6198 17.0631 28.9375 18.3809 28.9375 20.0006C28.9375 21.6204 27.6198 22.9381 26 22.9381C24.3802 22.9381 23.0625 21.6204 23.0625 20.0006C23.0625 18.3809 24.3802 17.0631 26 17.0631ZM22 20.9381H20.9375V22.9965H19.0625V20.9381H18V19.0631H19.0625V13.0047H20.9375V19.0631H22V20.9381ZM19.0041 9.06311H20.9958V10.9381H19.0041V9.06311ZM15.0041 9.06311H16.9958V10.9381H15.0041V9.06311ZM14 15.0631H15.0625V13.0047H16.9375V15.0631H18V16.9381H16.9375V22.9965H15.0625V16.9381H14V15.0631ZM14 20.9381H12.9375V22.9965H11.0625V20.9381H10V19.0631H11.0625V13.0048H12.9375V19.0631H14V20.9381ZM11.0041 9.06311H12.9958V10.9381H11.0041V9.06311ZM7.00413 9.06311H8.99581V10.9381H7.00413V9.06311ZM6 15.0631H7.0625V13.0047H8.9375V15.0631H10V16.9381H8.9375V22.9965H7.0625V16.9381H6V15.0631ZM3.00413 9.06311H4.99581V10.9381H3.00413V9.06311ZM3.0625 19.0631V13.0047H4.9375V19.0631H6V20.9381H4.9375V22.9965H3.0625V20.9381H2V19.0631H3.0625Z"
            fill="white"
          />
          <path d="M0 26.9381H32V29.9994H0V26.9381Z" fill="white" />
          <path d="M0 2.00061H32V5.06311H0V2.00061Z" fill="white" />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_632_917"
          x="-4"
          y="2.00061"
          width="40"
          height="35.9988"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_917"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_917"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_632_917">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

// region HAT ICON
export const HatIcon = () => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_632_932)">
        <g filter="url(#filter0_d_632_932)">
          <path
            d="M29.8288 10.7978C28.9253 10.7978 27.8027 11.12 26.2608 11.6245L26.0587 10.7594L23.9925 1.92423C23.8661 1.16316 23.3717 0.515696 22.6709 0.191429C22.0091 -0.114704 21.1835 -0.0469705 20.5104 0.359963L18.9008 1.3333C17.1504 2.39143 14.8491 2.39143 13.0987 1.3333L11.4891 0.360496C10.8155 -0.0469705 9.98933 -0.114171 9.32853 0.191963C8.62773 0.515696 8.13333 1.1637 8.01387 1.89063L5.94133 10.7594L5.7392 11.6245C4.19733 11.12 3.07467 10.7978 2.17173 10.7978C0.730667 10.7978 0 11.6432 0 13.3104C0 16.6357 2.8336 19.5712 7.12747 21.2944C8.32373 26.5264 10.9621 29.9248 14.3723 30.7386L14.0229 31.088C13.8144 31.2965 13.8144 31.6336 14.0229 31.8421C14.1269 31.9461 14.2635 31.9984 14.4 31.9984C14.5365 31.9984 14.6731 31.9461 14.7771 31.8421L15.7035 30.9157C15.8027 30.92 15.8997 30.9317 15.9995 30.9317C16.0992 30.9317 16.1968 30.9194 16.2955 30.9157L17.2219 31.8421C17.3259 31.9461 17.4624 31.9984 17.5989 31.9984C17.7355 31.9984 17.872 31.9461 17.976 31.8421C18.1845 31.6336 18.1845 31.2965 17.976 31.088L17.6267 30.7386C21.0373 29.9248 23.6752 26.5264 24.8715 21.2944C29.1664 19.5712 32 16.6357 32 13.3104C32 11.6432 31.2693 10.7978 29.8288 10.7978ZM16.8171 29.8021L16.9104 29.7088C17.1189 29.5002 17.1189 29.1632 16.9104 28.9546C16.7019 28.7461 16.3648 28.7461 16.1563 28.9546L16 29.1109L15.8437 28.9546C15.6352 28.7461 15.2981 28.7461 15.0896 28.9546C14.8811 29.1632 14.8811 29.5002 15.0896 29.7088L15.1829 29.8021C12.0597 29.368 9.5648 26.4458 8.33067 21.7445C9.63253 22.169 11.024 22.4773 12.4645 22.6709C12.5963 22.689 12.7275 22.7072 12.8603 22.7232C12.9984 22.7397 13.1371 22.7536 13.2763 22.768C13.448 22.7856 13.6203 22.8021 13.7941 22.8165C13.9173 22.8266 14.04 22.8362 14.1637 22.8448C14.3659 22.8586 14.5701 22.8698 14.7744 22.8789C14.8747 22.8837 14.9744 22.889 15.0747 22.8928C15.3813 22.9034 15.6891 22.9098 16 22.9098C16.3109 22.9098 16.6187 22.9029 16.9253 22.8928C17.0256 22.8896 17.1253 22.8837 17.2256 22.8789C17.4304 22.8693 17.6341 22.8586 17.8363 22.8448C17.96 22.8362 18.0827 22.8266 18.2059 22.8165C18.3792 22.8021 18.552 22.7856 18.7237 22.768C18.8624 22.7536 19.0016 22.7397 19.1397 22.7232C19.2725 22.7072 19.4037 22.6885 19.5355 22.6709C20.976 22.4768 22.3675 22.169 23.6693 21.7445C22.4352 26.4464 19.9403 29.368 16.8171 29.8021ZM23.2187 14.6645C18.5483 17.1157 13.6256 17.12 8.76267 14.6554L6.38987 13.5253L6.9264 11.2288L8.29173 11.8789C10.8635 13.1824 13.4784 13.8432 16.0635 13.8437C18.6512 13.8437 21.2251 13.1813 23.6955 11.8848L25.0725 11.2288L25.6091 13.5253L23.2187 14.6645Z"
            fill="white"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_632_932"
          x="-4"
          y="0.000976562"
          width="40"
          height="39.9974"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_932"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_932"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_632_932">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

// region SPEAKER ICON
export const SpeakerIcon = () => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_632_926)">
        <g filter="url(#filter0_d_632_926)">
          <path
            d="M20.4375 16.6875C18.3696 16.6875 16.6875 18.3696 16.6875 20.4375C16.6875 22.5054 18.3696 24.1875 20.4375 24.1875C22.5054 24.1875 24.1875 22.5054 24.1875 20.4375C24.1875 18.3696 22.5054 16.6875 20.4375 16.6875ZM20.4375 21.375C19.9197 21.375 19.5 20.9553 19.5 20.4375C19.5 19.9197 19.9197 19.5 20.4375 19.5C20.9553 19.5 21.375 19.9197 21.375 20.4375C21.375 20.9553 20.9553 21.375 20.4375 21.375Z"
            fill="white"
          />
        </g>
        <g filter="url(#filter1_d_632_926)">
          <path
            d="M20.4375 8.875C14.062 8.875 8.875 14.062 8.875 20.4375C8.875 26.813 14.062 32 20.4375 32C26.813 32 32 26.813 32 20.4375C32 14.062 26.813 8.875 20.4375 8.875ZM20.4375 26.0625C17.3359 26.0625 14.8125 23.5391 14.8125 20.4375C14.8125 17.3359 17.3359 14.8125 20.4375 14.8125C23.5391 14.8125 26.0625 17.3359 26.0625 20.4375C26.0625 23.5391 23.5391 26.0625 20.4375 26.0625Z"
            fill="white"
          />
        </g>
        <g filter="url(#filter2_d_632_926)">
          <path
            d="M20.4375 7C21.8071 7 23.1292 7.20654 24.375 7.58911V0H15V0.9375C15 2.48828 13.7383 3.75 12.1875 3.75C10.6367 3.75 9.375 2.48828 9.375 0.9375V0H0V24.375H7.58911C7.20654 23.1292 7 21.8071 7 20.4375C7 13.0281 13.0281 7 20.4375 7ZM3.75 7.4375H10.625V9.3125H3.75V7.4375ZM3.75 11.1875H7.5V13.0625H3.75V11.1875Z"
            fill="white"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_632_926"
          x="12.6875"
          y="16.6875"
          width="15.5"
          height="15.5"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_926"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_926"
            result="shape"
          />
        </filter>
        <filter
          id="filter1_d_632_926"
          x="4.875"
          y="8.875"
          width="31.125"
          height="31.125"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_926"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_926"
            result="shape"
          />
        </filter>
        <filter
          id="filter2_d_632_926"
          x="-4"
          y="0"
          width="32.375"
          height="32.375"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_632_926"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_632_926"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_632_926">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};
