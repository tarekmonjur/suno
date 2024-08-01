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
export const LikedIconToggle = ({ isLiked = false }) => {
  return (
    <svg
      width="24"
      height="24"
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
export const ShareIcon = ({ size = 24, color = '#fff' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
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
export const Play = () => {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="18" cy="18" r="18" fill="white" />
      <path
        d="M24.8906 18.846C24.5371 20.189 22.8667 21.138 19.5257 23.0361C16.296 24.8709 14.6812 25.7884 13.3798 25.4196C12.8418 25.2671 12.3516 24.9776 11.9562 24.5787C11 23.6139 11 21.7426 11 18C11 14.2574 11 12.3861 11.9562 11.4213C12.3516 11.0225 12.8418 10.7329 13.3798 10.5804C14.6812 10.2117 16.296 11.1291 19.5257 12.9639C22.8667 14.862 24.5371 15.811 24.8906 17.154C25.0365 17.7084 25.0365 18.2916 24.8906 18.846Z"
        stroke="#0411C6"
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
export const Pause = () => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="16" r="16" fill="white" />
      <path
        d="M8 11C8 9.58579 8 8.87868 8.43934 8.43934C8.87868 8 9.58579 8 11 8C12.4142 8 13.1213 8 13.5607 8.43934C14 8.87868 14 9.58579 14 11V21C14 22.4142 14 23.1213 13.5607 23.5607C13.1213 24 12.4142 24 11 24C9.58579 24 8.87868 24 8.43934 23.5607C8 23.1213 8 22.4142 8 21V11Z"
        stroke="#753DC1"
        stroke-width="1.5"
      />
      <path
        d="M18 11C18 9.58579 18 8.87868 18.4393 8.43934C18.8787 8 19.5858 8 21 8C22.4142 8 23.1213 8 23.5607 8.43934C24 8.87868 24 9.58579 24 11V21C24 22.4142 24 23.1213 23.5607 23.5607C23.1213 24 22.4142 24 21 24C19.5858 24 18.8787 24 18.4393 23.5607C18 23.1213 18 22.4142 18 21V11Z"
        stroke="#753DC1"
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
      className={`inline w-${size} h-${size} text-gray-200 animate-spin dark:text-gray-600 fill-blue-600`}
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

/*
// #region CD ONE
*/

export const CdOne = () => {
  return (
    <svg
      width="677"
      height="688"
      viewBox="0 0 677 688"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <path d="M52.3815 266.896C51.9361 264.393 53.1694 260.964 53.7518 258.872C54.3685 260.278 52.6556 264.393 52.3815 266.896ZM58.6851 244.812C59.9184 240.354 61.1174 237.508 62.1452 235.039C61.3573 234.833 60.261 237.508 59.473 240.114C58.6851 242.754 58.3768 245.361 58.6851 244.812ZM186.847 153.252C185.819 152.463 186.538 150.92 184.894 151.16C183.729 152.086 183.969 152.875 184.003 153.663C185.785 152.292 184.688 155.275 186.847 153.252ZM214.185 130.105C215.59 129.041 217.817 129.076 217.405 127.498C216.549 128.356 213.877 129.213 214.185 130.105ZM253.446 181.577C252.692 180.103 250.602 182.64 250.945 183.257C252.212 182.297 252.007 181.851 253.446 181.577ZM209.149 109.323C208.909 107.883 203.805 110.078 204.935 111.107C206.58 109.906 207.333 110.832 209.149 109.323ZM261.119 174.993C257.008 177.839 256.803 177.085 254.679 180.274C257.351 178.628 260.708 177.153 261.119 174.993ZM269.273 181.817C267.903 183.326 265.847 181.646 265.607 182.846C266.395 183.257 268.93 183.257 269.273 181.817ZM271.054 179.931C271.329 180.72 269.89 180.994 270.164 181.817C270.952 181.268 271.603 181.131 272.151 181.2C271.842 180.686 271.603 179.76 271.054 179.931ZM271.979 169.369C269.444 170.466 267.594 172.558 265.368 171.77C267.526 174.17 271.02 171.084 271.979 169.369ZM308.91 251.567C308.636 251.362 307.506 251.087 308.328 252.288C308.705 252.836 310.692 250.642 308.91 251.567ZM241.935 115.77C241.249 114.845 245.086 114.673 243.511 113.644C241.798 113.919 240.153 116.045 241.935 115.77ZM274.857 150.097C273.178 150.165 270.301 151.297 270.952 153.046C271.705 151.16 274.583 151.949 274.857 150.097ZM277.084 162.511C277.803 162.236 278.317 161.893 278.591 161.448C278.42 160.556 276.467 159.87 276.433 161.002C277.255 160.865 276.433 161.482 276.33 161.928C276.707 161.893 276.981 162.065 277.084 162.511ZM280.03 144.953C279.962 144.713 279.927 144.473 280.339 144.404L280.647 143.856C280.339 143.307 276.262 144.782 277.906 144.816C279.174 143.856 279.242 145.056 280.03 144.953ZM276.091 101.505C274.617 102.054 269.17 103.494 270.643 103.768C273.384 102.534 274.96 103.082 276.091 101.505ZM284.964 118.171L282.874 118.788C282.977 120.4 285.854 119.543 284.964 118.171ZM298.975 113.61C296.92 114.673 293.597 112.581 293.151 115.016C294.213 115.29 298.256 114.57 298.975 113.61ZM319.736 180.308C318.674 180.617 318.434 179.622 317.372 179.931C317.509 181.303 319.907 181.577 319.736 180.308ZM323.093 125.612C324.429 124.995 326.622 125.064 327.547 124.275C326.348 124.138 323.642 124.275 323.093 125.612ZM330.665 124.858C331.59 124.892 336.386 124.721 337.208 123.555C335.118 124.446 331.041 123.52 330.665 124.858ZM345.67 182.091C346.149 180.514 343.923 180 343.409 180.96C345.019 180.274 344.402 182.297 345.67 182.091ZM348.445 126.127C346.423 126.161 343.82 125.989 343.443 127.43C344.711 127.19 346.287 128.733 346.937 127.738C345.019 126.744 348.822 127.155 348.445 126.127ZM350.946 126.572C350.26 126.572 349.849 126.367 349.438 126.127C349.267 127.361 351.083 127.018 351.939 127.395C352.213 126.607 353.344 126.607 352.556 125.852C353.858 126.71 356.427 127.053 357.009 125.407C355.091 126.71 353.412 124.172 351.973 125.338L352.419 125.749C351.494 125.681 351.46 126.298 350.946 126.572ZM368.897 58.1253C368.863 57.5423 365.3 56.1706 365.54 57.8852C367.219 57.4737 368.246 59.2912 368.897 58.1253ZM379.175 93.069C380.203 91.8688 376.023 90.7028 376.297 92.3146C377.667 92.3489 378.524 92.6232 379.175 93.069ZM390.788 75.2028C392.125 75.1685 394.831 76.403 395.276 75.5457C394.249 74.6198 391.782 74.757 390.788 75.2028ZM416.585 8.88168L418.949 9.39606C419.257 8.67592 418.23 8.29871 418.469 7.61287C416.962 7.33853 415.763 7.30424 415.146 7.71574C417.51 8.09296 417.853 8.40159 416.585 8.88168ZM415.969 123.109C417.819 123.383 419.566 124.103 421.244 124.995C422.889 125.955 424.499 127.087 426.109 128.116C427.719 129.179 429.364 130.07 431.145 130.722C432.892 131.408 434.777 131.785 436.935 131.545C435.085 130.688 433.338 129.796 431.625 128.904C429.878 128.081 428.165 127.293 426.452 126.47C424.739 125.715 423.06 124.961 421.313 124.343C419.566 123.829 417.784 123.383 415.969 123.109ZM436.558 55.7934L439.95 56.8907C440.84 55.279 436.798 54.456 436.558 55.7934ZM451.666 42.1794C451.186 41.5964 447.35 39.8132 446.63 40.4991C448.617 40.8077 450.193 42.9681 451.666 42.1794ZM449.508 59.8399C451.118 60.1485 454.441 62.5147 454.441 60.8686C452.386 60.0113 450.673 59.5998 449.508 59.8399ZM459.922 58.5711C460.95 57.6452 461.43 59.737 463.28 59.977C464.136 59.4627 462.629 58.5711 461.224 58.091C459.785 57.6452 458.518 57.5766 459.922 58.5711ZM464.582 60.56C467.425 62.0346 468.11 61.4859 469.892 62.8919C470.954 61.7259 464.684 59.4627 464.582 60.56ZM436.901 132.882C438.442 132.848 440.84 135.317 442.896 135.18C443.204 134.117 442.211 133.294 441.183 132.505C440.498 133.98 437.449 131.202 436.901 132.882ZM455.092 121.497L455.469 120.743C455.811 120.88 456.12 120.983 456.188 120.64C454.955 120.057 450.741 117.554 452.18 119.543C452.831 118.96 453.859 121.086 455.092 121.497ZM460.471 126.195C462.149 126.881 463.211 126.298 464.787 126.71C462.732 125.235 461.635 125.818 460.471 126.195ZM486.541 94.132C485 93.309 483.629 92.7604 482.636 92.8632C483.253 93.9606 486.062 95.3666 486.541 94.132ZM498.84 76.5059C497.401 75.3399 496.853 75.3056 496.271 73.6253C495.997 74.1054 494.969 73.3167 494.592 73.6253C495.038 74.3797 497.299 76.9517 498.84 76.5059ZM519.43 48.0776C517.717 47.3232 514.291 44.2369 514.12 45.9172C516.175 46.9803 518.779 49.0035 519.43 48.0776ZM425.527 223.962C426.143 224.477 426.726 224.614 427.342 224.305C426.726 223.516 428.13 224.099 428.336 223.516C427.377 223.242 426.452 223.414 425.527 223.962ZM523.198 102.362C523.609 101.196 519.567 97.527 517.991 97.4241C520.183 99.0358 521.828 100.785 523.198 102.362ZM428.713 236.41C426.794 235.142 426.246 235.519 425.869 233.53C425.527 233.976 425.184 234.147 424.842 234.319C425.458 235.622 426.829 237.336 428.713 236.41ZM435.941 223.654C437.689 224.854 438.271 225.917 439.641 225.677C438.408 224.854 437.175 223.002 435.941 223.654ZM430.666 237.473C429.878 239.119 430.117 235.484 428.644 237.439C429.569 237.816 428.884 238.536 429.809 238.914L430.563 238.502C431.419 240.08 434.434 241.074 431.077 238.399C431.488 238.091 431.385 236.719 430.666 237.473ZM548.173 97.6641C549.68 98.8644 551.05 99.8246 552.147 99.996C551.564 98.4529 549.166 97.3898 548.173 97.6641ZM539.642 113.679C539.128 114.193 538.923 114.776 539.128 115.393C540.602 116.285 541.938 117.108 543.616 118.891C544.062 118.308 544.576 118.034 545.227 118.137C543.24 117.245 540.259 116.388 539.642 113.679ZM556.498 119.714C554.065 115.187 548.276 113.953 543.925 110.832C546.083 114.193 553.277 119.714 556.155 121.12C554.716 119.645 552.284 117.931 553.003 117.005C554.134 117.725 555.812 120.331 556.498 119.714ZM433.475 241.726C434.16 242.411 434.845 242.994 435.633 242.617C435.016 242 434.331 240.903 433.475 241.726ZM437.14 244.16C436.558 243.475 435.976 242.926 435.188 243.92C435.702 244.915 436.421 244.64 437.14 244.16ZM440.566 246.492C438.682 249.236 438.751 243.475 437.277 244.881C438.305 246.492 438.134 246.698 438.956 248.378C439.778 248.344 440.464 247.212 440.566 246.492ZM564.069 128.664C566.056 130.242 565.884 131.202 566.467 132.436C566.878 130.447 568.659 134.7 569.31 133.774C566.946 131.408 565.645 129.522 564.96 127.807L564.069 128.664ZM514.839 177.153C513.743 178.182 515.627 179.828 516.929 181.337C517.82 180.274 516.107 178.628 514.839 177.153ZM572.805 136.517C571.914 137.1 570.133 136.037 569.79 134.322C569.379 135.797 569.208 135.317 567.803 135.18C569.893 137.512 571.606 138.198 573.524 139.809C571.469 138.095 574.483 138.095 572.805 136.517ZM575.614 130.962C576.882 132.299 578.046 133.602 578.252 134.597C579.931 133.808 576.676 130.756 575.614 130.962ZM577.704 144.85C576.744 142.587 575.032 141.455 573.387 140.907C575.032 142.827 576.402 144.404 577.704 144.85ZM573.113 143.067C574.107 143.89 575.408 146.702 576.162 146.153C575.545 144.233 574.757 142.793 573.113 143.067ZM590.962 148.314C590.962 147.525 585.617 141.524 585.994 142.69C587.639 144.302 589.626 148.074 590.962 148.314ZM450.604 254.585C450.193 253.899 449.748 253.282 448.994 253.796C449.371 254.448 448.412 255.134 448.446 255.82C449.234 255.237 449.748 255.511 450.604 254.585ZM579.314 154.761C580.41 155.241 585.275 161.276 585.412 160.933C585.789 160.145 579.896 153.046 579.314 154.761ZM609.359 142.827C610.661 144.747 612.099 143.787 611.928 142.896L610.523 140.941C609.564 141.25 610.695 142.656 609.359 142.827ZM460.059 254.242C459.58 253.282 458.655 254.071 457.901 254.105C458.381 255.134 459.237 254.654 460.059 254.242ZM462.526 258.666C461.875 258.083 461.396 256.951 460.368 257.671C461.019 258.254 461.498 259.352 462.526 258.666ZM596.649 170.775L598.259 173.21C599.526 172.798 598.225 171.015 598.019 169.849C597.06 170.398 597.985 171.324 596.649 170.775ZM598.259 181.817C598.053 181.268 598.122 180.891 598.602 180.754C599.081 181.474 599.595 182.16 600.04 181.577C598.636 178.559 595.827 180.48 598.259 181.817ZM622.48 178.422C619.088 175.199 620.219 173.141 617.033 169.952C616.827 171.427 620.698 179.657 622.48 178.422ZM605.487 188.436C604.151 187.338 602.815 185.555 601.513 185.726C604.151 187.372 600.726 188.367 603.329 189.67C602.473 187.75 604.425 190.322 604.768 189.67C603.329 187.75 604.939 188.264 605.487 188.436ZM605.762 183.189C608.776 186.275 607.68 189.019 610.763 192.173C609.736 189.842 608.297 183.463 605.762 183.189ZM463.485 268.131C463.622 269.056 463.417 271.217 464.821 271.491C463.759 270.462 464.821 268.405 463.485 268.131ZM638.581 210.348C639.198 210.005 639.815 209.971 640.363 210.417C638.067 206.542 637.691 202.873 635.258 199.855C635.498 201.158 632.894 199.409 632.141 197.043C631.764 197.352 631.044 197.454 631.353 198.312C634.059 202.941 637.691 203.798 638.581 210.348ZM618.369 211.343C618.163 213.469 620.801 214.841 619.705 216.349C622.583 217.995 619.945 212.577 618.369 211.343ZM642.042 207.948L643.515 211.583C645.125 212.2 642.727 206.302 642.042 207.948ZM622.308 218.407C623.439 221.356 623.713 224.751 625.803 224.922C624.775 223.619 622.514 217.035 622.308 218.407ZM623.953 232.741C624.398 229.518 623.747 223.242 621.486 219.607C622.959 224.511 622.034 230.032 623.953 232.741ZM641.117 217.721C641.63 217.344 642.624 217.378 642.35 216.349C640.192 217.104 642.247 211.994 639.849 212.337C640.363 214.258 640.5 214.909 641.117 217.721ZM627.242 225.094C628.235 224.134 627.79 224.305 629.126 224.305C628.509 223.379 628.132 220.533 627.379 221.013C627.756 222.762 626.865 223.414 627.242 225.094ZM631.695 224.099C632.346 225.848 632.997 226.946 633.785 227.323C634.71 226.157 632.963 224.408 631.695 224.099ZM633.237 239.462C634.265 237.782 634.059 239.359 635.258 240.32C635.943 238.228 633.134 233.77 631.558 232.158C632.655 235.073 633.751 237.988 633.237 239.462ZM552.729 275.743C552.592 274.749 553.586 274.509 552.763 273C552.318 273.206 551.633 273.24 551.736 273.857C552.798 273.309 551.29 276.018 552.729 275.743ZM639.061 263.261C642.316 265.01 638.992 250.367 637.074 252.253C639.164 254.894 638.547 259.558 640.055 262.198C639.643 262.472 638.924 262.404 639.061 263.261ZM549.886 284.591C549.68 285.242 549.68 286.065 550.091 287.163L551.29 286.888C551.838 285.791 550.537 285.277 549.886 284.591ZM557.183 288.774C557.594 291.038 557.936 293.507 559.067 294.33C558.724 292.375 557.594 288.226 557.183 288.774ZM472.461 311.75C472.53 310.927 473.489 310.619 473.318 309.693C472.29 309.864 471.707 311.579 472.461 311.75ZM648.482 290.969C648.311 293.198 648.448 295.461 649.578 296.113C649.133 294.604 649.441 291.141 648.482 290.969ZM473.797 322.724C473.66 323.855 474.448 324.198 474.825 324.884C475.579 329.136 474.756 323.444 475.031 322.621L473.797 322.724ZM459.683 327.147C460.059 326.393 460.334 325.193 459.169 324.918C459.477 325.57 458.758 326.976 459.683 327.147ZM560.985 334.52C561.191 334.006 561.499 332.463 561.568 331.022C561.568 329.582 561.328 328.245 560.506 328.211C561.636 329.788 560.437 333.697 560.985 334.52ZM459.443 333.389C460.779 333.046 459.34 332.463 459.066 331.708C457.935 332.326 458.552 332.771 459.443 333.389ZM456.976 335.035C458.278 335.206 458.141 334.349 458.621 333.937H457.387C457.49 334.452 456.908 334.52 456.976 335.035ZM652.936 344.705C653.244 346.385 653.004 348.786 653.964 349.266C654.375 346.591 653.792 345.357 652.936 344.705ZM474.825 341.516C475.75 341.653 476.367 341.55 476.504 340.967C475.442 341.139 475.955 338.738 474.928 339.904C476.092 340.281 474.345 340.693 474.825 341.516ZM459.683 339.904C459.922 340.796 458.929 340.693 459.203 341.55L460.436 341.653C459.443 340.899 461.396 340.076 459.683 339.904ZM465.712 343.265C463.794 343.745 465.027 340.83 464.136 341.653C463.554 342.922 464.753 344.636 465.712 343.265ZM457.661 344.774C457.593 344.534 457.696 344.225 457.319 344.191C457.216 345.014 456.908 345.974 458.381 345.974C458.347 345.562 458.621 344.979 458.107 344.808C458.073 344.979 457.73 345.082 457.661 344.774ZM464.753 351.221C464.89 350.432 464.89 349.54 465.472 349.232L463.862 348.992C464.136 349.746 463.417 350.98 464.753 351.221ZM454.886 357.393C454.647 356.33 454.201 355.37 453.824 354.375C453.413 355.679 453.653 356.707 454.886 357.393ZM647.077 400.327C647.626 397.001 650.469 391.891 649.099 390.657C648.071 394.12 648.379 395.492 646.529 397.138C648.345 396.246 645.947 400.361 647.077 400.327ZM447.418 380.883L445.945 380.163C445.465 380.986 445.26 381.775 445.705 382.495C445.602 381.672 447.692 382.426 446.664 381.432C445.088 381.569 446.459 380.335 447.418 380.883ZM438.853 393.16C437.86 393.537 438.408 394.292 438.442 395.217C438.99 394.497 439.436 393.846 438.853 393.16ZM616.793 510.988C615.388 511.777 616.005 512.908 614.155 514.966C614.737 516.612 617.615 515.069 617.341 513.217C616.656 513.903 615.936 514.486 615.285 514.76C614.977 514.006 617.409 511.605 616.793 510.988ZM444.403 403.276C444.129 403.516 443.924 403.173 443.752 402.796C443.341 403.482 442.553 404.065 443.376 404.751C443.41 403.242 444.712 404.339 444.403 403.276ZM439.607 400.841C438.922 400.876 437.449 402.316 437.86 403.139C438.511 403.105 439.984 401.63 439.607 400.841ZM443.17 404.956C442.964 405.094 442.69 405.025 442.314 404.716C442.519 405.677 440.772 406.637 441.149 407.631C442.005 406.5 442.964 405.951 443.17 404.956ZM422.169 405.265C421.656 405.951 419.223 405.642 420.833 407.288C420.662 406.019 422.581 406.534 422.169 405.265ZM424.533 409.414C424.91 409.037 425.63 410.203 425.972 409.654C424.773 409.003 426.349 408.763 425.15 408.111C424.705 408.9 423.711 408.283 424.533 409.414ZM418.23 404.648C418.846 404.819 419.292 403.996 419.874 404.133C418.641 402.967 417.887 403.585 418.23 404.648ZM419.189 412.947C418.812 413.461 418.607 414.044 418.983 414.764C420.148 415.21 421.93 413.015 421.69 411.643C421.313 412.535 420.491 410.923 420.08 411.541C421.998 412.535 419.086 414.49 419.189 412.947ZM414.872 421.039C415.42 420.182 416.174 422.137 416.722 421.108L415.934 420.148C415.66 420.045 414.324 420.216 414.872 421.039ZM408.329 422.411C408.466 421.005 410.659 421.828 409.562 419.942C409.494 420.868 407.678 421.142 408.329 422.411ZM404.355 414.078L403.635 413.084L402.471 413.975C403.19 415.45 403.67 413.392 404.355 414.078ZM386.815 413.529C386.198 413.529 385.136 413.77 385.581 415.107C385.718 414.421 386.917 414.421 386.815 413.529ZM425.561 645.825C423.506 646.339 420.594 646.648 421.998 647.951C423.78 647.402 425.253 646.751 425.561 645.825ZM351.699 659.885C345.807 660.536 342.826 660.365 338.064 660.742C342.004 661.531 347.486 662.045 350.946 660.708C349.473 660.57 351.254 660.296 351.699 659.885ZM324.327 661.496C328.301 664.102 324.498 662.045 327.581 661.702C329.465 661.531 332.172 662.594 333.234 661.085C329.5 661.565 327.718 660.742 324.327 661.496ZM338.818 422C338.236 422.308 336.934 421.142 336.934 422.754C337.825 421.485 338.441 424.674 338.818 422ZM299.249 659.096C301.956 659.302 308.876 659.953 308.191 659.336C304.594 658.89 301.305 658.581 299.249 659.096ZM288.526 653.712C290.513 653.986 291.096 653.369 292.5 654.398C293.494 652.889 288.013 651.963 288.526 653.712ZM324.258 412.569C324.806 410.203 322.956 411.403 322.58 412.535C323.333 412.501 323.779 411.609 324.258 412.569ZM303.429 402.282C303.669 403.55 301.956 404.373 301.956 405.196C303.086 403.585 302.847 406.465 303.909 404.339C303.326 404.065 304.834 401.287 303.429 402.282ZM293.905 406.054L292.74 407.768C294.693 408.557 293.837 406.568 295.241 406.5C295.001 405.437 294.624 406.397 293.905 406.054ZM291.575 409.449C290.411 408.317 292.603 406.602 293.151 405.539C292.398 405.677 291.678 405.402 290.924 405.539C291.233 405.128 290.993 404.922 291.473 404.408C292.98 404.956 294.727 403.036 296.2 403.07C295.412 402.556 295.721 402.007 294.693 402.556C295.104 401.63 295.31 400.841 294.556 400.533C293.597 400.773 292.637 401.39 291.61 401.939C291.473 402.933 291.164 404.031 290.102 405.471C291.747 406.088 289.349 410.58 291.575 409.449ZM286.505 412.021C287.601 410.683 286.951 410.169 288.287 408.763C287.738 408.591 287.156 409.003 286.608 409.003C287.91 409.929 284.895 411.266 286.505 412.021ZM275.748 376.46C274.891 377.043 274.48 376.905 274.035 376.837C274.48 376.528 274.138 376.082 273.658 376.322C273.179 377.626 274.069 377.351 274.823 378.071C275.679 377.488 275.988 376.94 275.748 376.46ZM277.118 371.11C274.857 373.545 277.221 374.436 276.33 376.597C278.454 374.574 276.673 372.242 277.118 371.11ZM438.305 138.986C438.065 138.78 437.654 138.609 437.312 138.438C437.689 138.643 438.065 138.78 438.305 138.986ZM535.189 240.217L534.88 239.977L534.983 240.354L535.189 240.217ZM533.51 240.491C534.298 242.892 534.298 247.144 537.621 249.304C535.942 246.012 535.874 243.132 534.983 240.354C534.435 240.663 534.024 240.388 533.51 240.491ZM665.269 381.226C664.995 383.215 664.344 385.101 664.344 384.313C664.378 389.525 662.871 398.509 660.027 398.852C662.186 400.738 658.314 403.756 658.76 408.283C657.526 407.425 656.533 409.277 655.882 411.712C655.197 414.147 654.854 417.199 655.197 418.845C657.047 417.37 658.383 412.775 658.588 409.071C660.233 414.455 653.929 424.16 656.396 428.241C656.225 428.927 656.019 429.51 655.813 430.127C657.15 426.869 657.8 421.451 659.068 419.942C658.04 421.965 658.177 423.611 659 424.88C657.013 429.853 656.053 431.361 655.402 436.334C656.156 435.716 657.081 436.059 657.698 434.516C657.903 435.339 657.355 435.991 656.841 438.46C654.991 438.666 653.415 440.14 651.771 441.889C650.846 444.461 652.696 447.753 650.058 448.885C650.229 450.188 651.291 450.702 652.216 451.354C650.675 454.131 652.559 454.543 650.88 456.017C651.668 456.463 652.353 455.846 652.901 454.166C654.032 454.68 650.538 459.207 651.565 459.721C650.229 461.744 650.743 458.281 651.36 457.046C650.538 457.595 649.613 457.218 648.893 458.692C648.585 459.755 649.578 459.687 650.127 460.03C648.585 462.773 646.358 465.036 648.345 466.305C645.022 469.529 644.131 474.295 641.767 477.587C641.904 478.65 642.281 478.788 643.241 477.382C643.549 479.748 640.979 481.908 641.117 482.663C640.637 483.486 640.157 482.937 639.643 482.834C638.718 485.2 637.28 485.372 638.17 486.64C636.183 486.983 634.128 491.133 632.141 491.716C632.997 490.55 636.629 487.258 634.642 486.64C633.374 488.835 632.38 490.447 631.73 492.573C630.496 492.642 629.229 493.876 627.893 496.894C627.516 496.551 628.304 495.453 628.715 494.596C627.995 493.602 627.207 495.659 626.454 496.105C626.317 497.065 627.721 496.242 625.597 499.294C625.22 498.677 626.557 496.928 624.946 497.1C626.077 493.67 628.612 491.99 626.625 490.79C627.482 490.481 628.03 490.001 628.475 489.452C628.509 489.109 628.612 488.698 628.886 488.218L629.126 488.492C630.428 485.783 629.88 481.634 632.929 477.999C629.777 477.382 630.668 485.234 627.858 485.2C626.728 487.772 627.447 489.109 625.495 491.098C624.878 490.653 626.591 488.664 626.317 487.943C624.809 488.561 623.473 492.676 622.822 494.116C623.199 494.288 623.576 493.43 623.953 492.95C623.713 494.082 621.178 499.26 621.246 496.859C620.801 498.3 620.047 499.843 620.253 500.837C619.157 502.723 618.266 502.826 618.369 501.557C617.512 503.169 618.334 503.684 619.431 502.175C619.054 504.575 617.067 504.712 614.943 507.764C619.431 504.747 611.86 511.022 611.483 513.045C611.997 512.874 612.51 512.737 612.956 513.08C611.962 514.246 611.243 512.737 610.112 515C610.01 518.464 602.987 524.979 600.589 531.529L599.595 530.809C597.882 532.558 598.156 533.346 596.991 534.821C597.745 534.821 598.567 534.444 599.424 533.689C599.526 534.375 597.368 535.884 596.82 537.701C596.409 536.947 597.642 535.472 596.169 535.198C594.559 537.873 593.394 539.313 591.304 540.411C590.071 542.022 592.572 540.033 592.572 541.439C591.853 541.851 591.133 542.297 590.448 542.777C590.722 544.08 588.804 546.275 589.763 547.303C587.604 548.023 590.003 544.457 588.324 544.731C587.81 545.554 587.742 546.446 588.529 547.372C585.069 549.944 586.508 555.122 579.828 561.054C580.821 558.62 579.965 560.334 578.355 560.78C577.841 561.98 577.875 563.009 577.327 564.209C575.066 565.547 575.169 565.169 573.01 567.844C572.154 567.124 573.387 566.335 571.845 566.678C571.229 569.113 570.098 569.662 568.659 572.611C568.283 571.479 566.809 571.445 565.131 574.771C564.548 574.566 563.623 575.148 562.733 575.766C562.185 576.726 560.883 577.583 559.478 578.578C559.375 578.818 559.101 579.126 558.553 579.504L558.382 579.401C557.525 580.087 556.669 580.841 556.018 581.733L555.744 581.39C552.592 584.064 546.563 588.214 544.439 588.317C544.13 588.454 543.822 588.625 543.479 588.797C543.582 589.14 543.959 589.448 544.13 589.791C543.445 590.374 542.931 590.614 542.52 590.683C540.053 594.661 532.105 598.639 530.495 601.348C517.922 609.578 503.362 618.494 487.672 626.312C471.981 634.131 455.058 641.024 438.511 646.236L438.134 645.07C438.031 645.413 437.038 646.202 436.078 646.751C436.524 646.613 437.003 646.442 437.483 646.168C439.676 645.413 432.516 648.808 431.865 649.94C430.905 649.46 427.137 649.014 426.041 650.248L425.698 649.768C423.78 650.18 421.93 650.591 420.594 651.106C425.081 648.74 431.282 645.996 437.757 643.836C444.163 641.538 450.775 639.446 456.12 638.178C453.482 637.698 462.492 633.617 461.19 635.777C468.213 630.77 474.928 628.884 482.773 623.809C482.225 624.701 482.43 625.078 484.041 624.598C485.616 622.06 489.453 620.14 492.845 619.214C494.901 618.494 493.873 617.774 495.243 617.054C491.406 618.46 480.82 620.757 488.186 615.613C489.967 616.368 485.959 617.054 486.678 617.774C487.98 618.014 489.625 617.362 490.995 616.402C490.687 616.368 491.44 615.888 492.365 615.339C493.051 614.687 493.564 614.036 493.77 613.487C493.051 613.487 492.16 613.727 491.166 614.104C490.584 614.447 490.036 614.722 489.659 614.756C487.124 615.956 484.554 617.602 484.143 617.842C483.698 618.048 483.287 618.288 482.876 618.46C482.225 619.043 481.505 619.591 480.889 620.174C482.088 621.477 483.938 619.008 484.452 620.311C481.642 622.472 480.82 622.403 478.593 624.392C477.805 623.741 479.69 623.226 479.484 622.643C478.765 622.369 477.634 622.643 476.264 623.192C474.756 624.118 477.394 623.363 476.093 624.632C474.414 624.495 473.078 625.695 472.701 626.621C469.995 627.924 472.29 626.415 471.468 625.832C469.446 626.69 469.823 627.684 470.166 628.679C468.727 629.536 468.556 628.713 468.213 628.164C464.068 630.873 458.895 633.308 453.55 635.469C448.137 637.457 442.588 639.309 437.62 640.99C435.702 641.607 433.749 641.813 434.434 641.47C429.741 643.733 421.005 646.236 419.463 643.802C418.675 646.579 414.29 644.35 410.419 646.716C410.659 645.207 408.569 645.139 406.068 645.585C403.567 645.996 400.655 647.025 399.353 648.019C401.477 649.048 406.205 648.294 409.631 646.888C405.485 650.694 394.043 649.151 391.371 653.129C383.56 654.535 378.558 652.855 371.467 655.015C371.946 653.918 372.426 653.06 370.405 652.615C366.568 653.026 369.788 653.883 368.281 655.255C360.881 655.049 352.316 658.307 342.826 657.313V657.45C341.387 658.273 340.223 657.656 339.126 657.313V657.793L339.64 657.827L339.195 658.17C339.161 658.307 339.058 658.479 338.715 658.616C338.338 658.65 338.03 658.65 337.688 658.65C336.317 658.924 334.673 659.062 334.056 659.747C332.686 659.439 333.577 658.787 334.844 658.924L334.741 658.684C328.815 658.65 326.142 657.827 322.614 658.376C322.34 657.827 321.757 657.381 320.867 657.107C320.387 657.141 319.976 657.21 319.668 657.347C319.188 657.141 319.393 657.004 319.77 656.901C319.017 656.764 318.16 656.695 317.03 656.73C317.201 656.25 318.503 656.49 319.462 656.49C320.079 655.427 317.852 655.564 317.132 655.084C316.207 655.392 317.543 656.284 313.878 655.667C314.255 655.049 316.413 655.529 315.591 654.158C319.154 653.712 321.757 655.289 322.031 652.992C324.395 655.289 327.033 654.021 330.322 653.266C329.774 653.335 329.191 653.403 328.575 653.403C328.712 653.026 328.917 652.752 329.157 652.546C328.472 652.477 327.89 652.272 327.65 651.689C324.909 651.792 323.984 652.923 321.483 652.134L321.312 652.1C321.483 651.346 323.984 652.032 324.498 651.483C323.299 650.386 319.017 650.934 317.406 650.969C317.406 651.38 318.331 651.38 318.948 651.483C317.818 651.757 312.028 651.689 314.255 650.729C312.747 650.969 311.034 650.9 310.246 651.552C308.054 651.38 307.608 650.626 308.773 650.146C306.923 650.043 306.855 651.037 308.671 651.38C306.341 652.066 305.382 650.351 301.682 649.7C306.341 652.477 297.434 648.328 295.412 648.842C295.789 649.22 296.132 649.631 296.029 650.18C294.556 649.768 295.618 648.5 293.083 648.431C289.897 649.803 281.024 646.236 274.069 646.922L274.309 645.722C272.014 644.899 271.397 645.516 269.581 645.105C269.89 645.79 270.575 646.373 271.671 646.819H271.637L272.151 646.956C276.947 648.122 281.846 649.288 287.293 650.248C290.034 650.729 292.877 651.243 295.892 651.792C298.907 652.272 302.127 652.683 305.553 653.129C307.643 653.678 307.163 652.477 308.054 652.169C308.465 652.923 311.788 652.58 311.925 653.438C313.124 653.232 314.46 653.06 314.426 652.032C316.276 651.963 319.496 652.717 320.935 652.375C319.154 653.095 315.728 653.746 311.754 654.021C313.09 654.604 313.878 655.667 312.302 655.941C312.268 656.49 311.754 655.084 310.692 654.089C305.998 654.329 300.688 654.192 296.68 653.678C297.057 653.883 297.502 654.055 297.982 654.226C297.331 654.638 296.509 654.569 295.858 654.226L295.721 654.775C293.734 653.918 293.323 653.506 294.419 652.477C290.993 651.894 290.685 652.477 288.938 651.14C287.944 651.14 287.225 651.38 287.19 652.1C279.14 650.42 271.979 648.705 265.299 647.471C266.19 648.019 267.286 648.568 267.971 648.945C268.862 650.214 263.004 646.648 260.982 647.162C261.462 647.059 261.633 646.888 261.702 646.716C255.844 645.448 250.396 644.487 245.463 643.253C246.457 643.081 246.388 642.841 246.011 642.533C243.956 642.498 241.524 642.19 238.577 640.921C241.215 640.784 239.297 640.749 238.2 639.481C236.899 639.549 235.974 639.995 234.672 639.995C232.514 638.521 232.89 638.452 229.533 637.663C229.841 636.566 231.04 637.355 230.081 636.12C227.615 636.6 226.621 635.811 223.366 635.777C224.223 634.954 223.641 633.582 219.906 633.514C219.804 632.142 215.555 631.113 216.241 629.707C214.356 628.782 215.076 630.942 212.849 629.57C213.123 627.958 212.609 627.856 214.528 627.616C212.712 626.895 210.999 626.141 210.314 625.352C209.457 626.381 212.198 627.17 210.828 628.267C206.682 626.518 197.57 621.271 198.837 619.866C197.809 619.488 197.809 620.517 197.433 620.997C194.726 619.831 195.925 618.562 195.651 617.362C198.323 619.145 198.323 617.328 200.996 619.077C197.57 615.133 194.486 615.613 190.136 612.493C189.964 613.967 190.889 615.476 194.075 616.985C192.739 616.951 190.718 615.922 188.799 615.065C189.211 614.447 188.354 613.83 188.868 613.213C186.196 611.224 185.75 612.493 183.626 611.258C183.9 610.572 184.894 610.984 185.1 610.195C179.824 610.298 176.158 607.692 172.492 605.051C168.792 602.411 165.264 599.325 160.056 597.919C162.934 598.707 162.352 597.233 165.572 598.193C165.675 597.644 164.51 596.958 164.27 597.301C166.805 594.524 158.206 591.026 153.958 588.557C155.569 588.077 158.446 590.134 160.879 590.992C160.228 589.517 156.631 586.396 155.945 588.488C154.301 586.465 153.239 586.293 150.909 584.716C149.539 582.864 154.438 587.117 154.746 586.088C154.13 583.516 147.107 579.264 146.49 578.784C144.88 577.515 143.372 576.383 144.058 576.795C140.358 574.634 140.015 571.959 138.234 570.313C137.583 569.696 135.904 570.176 134.465 568.736C130.56 564.758 122.44 556.288 114.904 551.727C114.664 551.007 115.349 550.595 114.664 549.738C116.445 549.635 115.417 551.727 117.13 552.824C117.781 551.521 116.342 549.532 114.629 547.715L114.527 547.749L114.492 547.543C113.567 546.549 112.54 545.589 111.786 544.869C111.82 545.52 112.677 546.48 111.957 546.892C109.73 543.805 107.538 537.359 103.907 537.256C102.639 536.124 103.358 535.747 103.804 535.267C101.474 532.798 101.474 532.558 100.001 531.323C99.2816 531.563 99.7955 532.318 100.378 533.072C96.952 531.769 97.2946 528.203 93.3548 525.665C94.8965 524.979 92.1215 522.51 92.5326 521.276C85.3041 514.314 74.4441 499.397 69.4423 487.909C64.3035 484.206 64.0294 477.519 59.8499 472.718C59.5758 471.037 58.6166 468.877 59.9184 468.294C58.5138 467.162 58.1027 466.648 57.5545 464.248C56.6296 462.464 57.3832 465.551 56.0814 464.968C54.1629 458.932 50.0862 458.246 47.6881 453.274C50.3945 453.034 50.8056 457.252 53.1694 458.555C52.587 455.675 51.7306 451.56 49.9149 448.85C50.3602 449.125 50.8399 449.331 51.3537 449.09C48.7501 446.999 47.9621 443.398 46.9686 439.077C46.3862 438.048 46.5918 439.557 45.8381 439.523C44.365 433.865 42.4465 428.481 40.4595 422.891C38.678 417.233 36.8281 411.335 36.0059 404.751C35.629 403.756 34.8753 404.373 34.2244 404.408C33.2652 399.813 33.0596 399.195 32.6828 395.835C31.9291 399.984 31.7235 391.445 32.3402 390.245C32.0319 388.839 30.9013 390.074 30.4559 389.045C30.1819 386.096 32.5115 389.422 32.443 386.199C30.3874 384.655 30.73 381.432 29.2226 377.18C29.3254 375.054 30.2504 380.163 30.6958 380.918C32.6828 381.055 30.9013 376.494 30.7985 373.716C30.6615 372.002 29.3254 373.613 28.6745 373.27C28.5032 370.253 30.5245 370.356 29.3939 366.001C28.7088 363.874 28.4347 367.304 27.681 365.452C29.1884 362.606 27.5782 355.576 28.4004 351.118C28.8801 351.186 28.8458 352.524 28.9828 353.415C30.1134 352.627 28.5375 350.912 28.6745 349.506C28.3319 349.883 27.9893 350.26 27.9551 351.152C27.7838 349.437 27.6467 345.871 28.2291 342.476C29.0513 340.35 29.668 344.808 30.6958 342.305C30.0448 342.133 28.3662 342.03 29.3597 338.464C30.2847 339.355 30.4559 341.756 32.3059 340.624C32.2031 339.733 32.3402 339.253 32.6828 339.047C32.5115 335.686 30.7643 340.076 30.9698 336.818C33.6077 338.018 32.717 333.011 33.2994 330.542C34.2244 330.611 33.5392 333.8 33.8133 335.138C35.0809 335.138 34.9781 332.771 34.9438 330.474C35.6633 328.073 35.0809 334.897 35.8688 335.035C36.1771 330.645 36.6568 319.226 33.9161 316.654C34.1216 314.939 35.0123 312.505 33.7105 312.025C36.554 307.155 34.4985 298.856 35.8003 295.976C36.3142 296.97 36.0744 298.925 36.6225 299.885C37.4105 299.611 37.7873 298.308 38.8151 298.513C39.1919 293.575 40.2882 288.294 41.3845 283.185C42.5835 278.075 43.577 273.103 43.6455 268.508C46.8658 262.644 46.2835 259.866 49.3325 252.699C48.1334 257.431 46.5575 263.775 44.7418 270.428C43.2344 277.115 41.453 284.145 40.5965 290.283C40.1169 293.301 41.453 298.891 38.3012 299.234C38.1299 302.148 37.479 305.886 38.5753 306.881C38.2327 308.733 36.8623 308.424 37.0336 311.373C37.0679 311.99 37.4105 312.162 37.3419 312.916C37.3077 314.391 38.9521 311.785 39.3632 313.739C39.4317 315.248 36.3484 316.243 38.4382 316.757C35.8688 325.776 36.2799 336.406 37.3762 350.26C35.3549 353.038 36.7253 360.685 37.4447 364.08C38.6095 364.08 36.3484 359.176 38.1984 360.137C38.3354 362.743 38.8836 364.354 39.3289 366.138C36.1086 364.149 38.7808 374.642 39.1576 376.974C40.2882 376.665 39.3632 373.716 39.1919 371.556C43.3372 378.723 40.8363 389.559 44.2622 398.544C43.3029 398.544 44.3307 400.807 43.577 401.081C45.427 404.339 46.3177 407.837 47.0714 411.335C47.8593 414.833 48.4075 418.365 50.0862 421.451C51.1139 427.143 52.1759 431.018 53.5805 434.859C55.1222 438.631 57.0064 442.403 59.7471 447.89C59.8499 447.204 60.2952 446.759 60.9804 446.519C58.7879 445.696 60.2267 443.809 60.0554 441.992C59.6443 441.512 59.199 441.032 58.8564 440.072C58.4453 441.478 59.7128 444.221 58.6508 445.078C57.8971 442.884 58.8221 442.061 57.1777 439.111C58.3768 437.74 59.6443 439.317 57.9999 435.511C58.8906 436.951 59.9869 436.882 60.7749 439.249C62.0767 438.734 60.7063 434.688 59.5073 431.67C58.3425 428.618 57.1777 426.663 58.3768 430.538C56.6981 429.064 56.1157 421.725 54.8139 423.851C52.4843 419.016 54.1972 417.267 52.8611 413.427C51.7991 410.409 49.6751 409.654 48.476 406.877L49.264 406.637C48.476 404.854 45.3585 401.15 47.9964 399.95C47.551 401.973 48.9899 405.471 50.4287 404.751C49.0927 403.105 48.5445 399.23 47.8251 394.909C47.0714 390.588 46.489 385.787 45.0844 382.049C44.9816 381.158 45.701 381.261 46.1807 381.055C45.4612 378.894 44.9816 376.562 44.6048 374.196C44.2964 371.796 44.1594 369.361 44.0224 366.995C43.7483 362.228 43.5428 357.736 42.652 354.307L43.8853 354.17C42.2067 351.975 42.5835 350.055 42.9261 346.728C43.6455 350.123 44.4677 347.894 44.6048 352.592C44.8446 348.306 43.7141 343.813 45.4955 340.59C44.9131 340.556 44.3307 340.521 44.2964 341.413C43.714 340.384 44.7761 336.098 45.3242 334.657C44.8788 333.903 44.365 329.376 43.6113 331.743C43.6798 326.393 43.7826 320.495 43.8853 314.596C45.4955 314.734 45.0501 317.854 46.7288 316.14C46.3177 321.969 44.7076 326.633 47.3112 330.851C47.277 331.708 46.5918 331.503 46.1121 331.64C46.2149 332.428 46.9344 332.12 46.9686 333.08C47.7566 331.263 49.2982 323.41 47.0029 322.038C47.6195 320.118 47.6881 317.168 48.4075 315.42C50.3602 315.797 51.5593 315.797 51.5593 320.598C50.7713 320.495 51.3195 318.197 50.3945 318.403C49.2982 317.854 49.538 319.843 48.7158 319.843C48.9556 321.352 49.0584 326.736 50.2575 324.233C50.9769 326.29 49.3667 325.707 48.5788 327.182C49.5723 328.519 50.0176 328.965 48.9899 330.817C49.401 331.777 50.1204 332.257 50.6686 332.943C50.2575 338.087 50.7028 345.151 51.6963 353.312C51.3537 353.21 51.2167 352.627 50.8056 352.661C51.8676 355.507 51.9704 357.29 52.6213 362.708C53.2037 362.674 53.7861 362.674 53.7518 361.817C53.9916 364.08 54.6083 367.304 55.362 370.561C56.1157 373.819 57.212 377.077 57.9999 379.409C55.6361 378.963 59.1304 384.45 57.2805 386.953C58.3768 387.81 58.8221 390.862 60.2267 390.725C60.7406 393.846 59.0962 389.594 58.3768 391.925C59.1647 394.669 62.0082 397.241 61.9054 399.95C61.9054 400.121 60.7749 400.67 60.8776 400.979C61.46 402.727 62.8304 403.448 63.4128 405.505L62.4193 405.059C62.7961 406.019 64.0294 407.837 64.372 409.003C64.9544 410.923 63.8581 413.495 64.6118 415.758C65.3313 417.747 67.4895 418.639 68.3803 420.559C69.9562 423.92 68.6886 427.966 71.2923 430.195C72.0802 432.184 71.1895 432.87 71.7376 434.688C73.5533 437.74 74.9579 440.792 76.6024 443.912C78.2468 446.999 79.9597 450.188 82.0837 453.617C83.2828 453.857 87.3596 455.846 85.6809 452.623C87.3596 456.463 92.2243 463.527 91.6762 458.212C91.5391 456.806 89.8262 455.229 90.0318 455.915C88.4901 451.251 86.2633 445.044 82.2208 441.066C77.1505 425.943 70.7441 412.158 69.2367 397.344C73.4848 396.829 69.5108 385.684 67.5238 381.912C66.222 369.841 63.3443 357.942 62.4535 344.568C62.9332 343.676 63.0702 344.259 63.6868 344.465C63.6526 342.956 63.2415 342.27 62.3508 342.476C63.6526 339.938 61.7684 330.988 64.5091 331.914C63.9952 330.44 62.6591 330.302 63.2415 327.079C64.5433 327.833 64.1665 327.113 65.7081 327.045C65.1942 330.062 64.6118 329.959 66.5303 331.16C66.8044 327.662 68.2775 324.095 68.3118 320.186C67.6951 320.015 66.1535 316.654 66.2905 319.466C65.0572 317.751 67.6266 316.585 68.4145 316.071C68.8256 310.721 71.3265 307.052 69.3053 303.109C71.6006 301.223 71.7719 295.599 74.2385 296.044C74.3413 294.33 73.4163 296.902 72.5941 295.873C73.0395 290.661 74.307 296.25 74.9579 293.404C75.6431 299.714 69.9562 302.697 72.2515 308.081C71.7719 307.224 71.6348 307.772 71.0182 308.012C72.1487 310.481 68.1062 315.42 70.8812 316.174C69.4423 320.186 67.9349 325.81 69.0312 331.811C67.8664 331.263 68.0034 332.806 67.0099 332.566C67.421 336.303 67.1127 339.527 66.6673 342.476C66.2905 345.391 65.8451 348.066 65.8451 350.638C67.4553 357.599 67.8321 364.046 67.9692 370.596C68.4488 377.077 68.7229 383.695 71.4636 390.382C74.5126 388.428 75.9172 386.644 78.7949 389.285C79.1032 389.079 79.0347 388.53 79.4458 388.428C78.5551 386.439 76.8764 383.558 78.3838 381.775C78.2125 385.89 80.268 387.879 81.3643 391.411C82.5976 390.999 83.7282 392.611 85.0642 394.566C86.0578 393.743 85.7837 391.651 86.1605 390.176C87.4281 392.783 87.0855 394.257 88.9355 396.212C87.3596 387.81 85.8179 382.495 85.9892 372.825C85.1328 372.756 84.7559 373.202 84.9957 374.333C83.9337 373.339 84.0022 369.121 84.7902 368.401C81.6726 365.109 83.4883 360.925 80.7819 356.433C79.3088 357.222 78.9662 359.382 79.4801 362.606C78.7949 363.086 77.8357 363.189 77.6301 364.217C76.1913 364.354 78.2125 361.92 76.9792 362.297C78.2125 362.537 79.0005 359.348 79.1718 356.639C79.0005 355.953 78.281 356.296 78.2125 355.439C76.7051 356.776 77.8014 357.873 77.6301 360.857C75.7116 360.377 78.4181 357.462 76.2255 356.33C74.033 357.29 75.3348 361.783 75.095 363.909C74.1357 361.783 73.8959 358.525 73.9302 355.061C73.9987 351.598 74.17 347.997 73.6904 345.117C74.5468 342.819 74.4441 339.458 75.0265 337.126C75.4718 338.532 74.033 339.527 75.0607 339.63C75.1292 338.807 75.5061 339.184 75.8829 339.596C75.9857 338.67 76.4311 338.292 76.2255 336.921L75.0607 336.989C75.5746 335.103 76.5681 333.972 79.0347 334.829C79.994 338.292 82.1865 339.287 81.9467 345.151C85.2698 341.619 80.131 334.829 80.6106 332.154C82.0837 331.468 80.8847 335.309 82.7347 334.04C82.255 335.926 82.4948 337.778 83.6939 338.532C83.8309 337.401 84.4819 333.32 82.3236 333.389C83.18 330.337 83.5569 327.353 83.1115 324.953C84.2763 325.09 84.2078 327.079 85.1328 327.525C85.6809 327.079 85.9207 326.153 85.9892 324.953C86.2976 327.628 88.4216 327.49 89.2095 329.376C89.7919 327.559 90.6484 326.187 92.1215 327.456C91.8475 329.479 90.854 327.49 91.7104 330.577C93.6632 330.885 92.841 326.427 92.6012 324.953C93.115 325.707 93.2521 325.193 93.8345 324.953C93.7317 322.072 94.1771 319.603 94.3141 317.408C94.5539 315.179 94.4511 313.225 93.1493 311.236C91.8475 311.236 91.7789 313.499 90.5114 313.636C89.141 314.116 90.1003 311.544 89.004 311.647C88.7984 307.395 92.9437 302.731 89.5179 300.845C89.5179 298.479 91.4364 295.942 91.0252 295.256C92.5326 296.113 91.9845 294.124 91.4364 291.038C90.8882 287.986 90.2716 283.802 91.2651 280.476C90.6827 280.613 90.4429 281.47 89.8262 281.539C88.9355 286.923 87.7707 291.964 87.017 297.039C86.6059 299.577 86.1263 302.114 85.7494 304.72C85.4754 307.327 85.167 309.967 84.8587 312.676C83.7967 309.316 85.6809 301.84 84.0707 298.342C84.242 295.702 84.6189 298.513 85.7837 297.862C86.88 286.34 87.5651 276.635 89.7919 267.685C87.4623 265.49 89.2438 258.529 90.3401 255.751C93.2521 248.756 92.8752 237.713 96.9177 234.456C96.9863 232.467 97.4316 230.478 98.1168 228.557C98.8705 226.671 99.8297 224.82 100.823 223.036C102.81 219.436 105.106 216.075 106.544 212.852C108.566 213.503 108.463 215.458 109.148 216.898C107.127 222.968 103.701 227.94 104.763 231.129C109.251 222.419 114.355 221.082 118.638 214.292C119.289 213.846 120.077 214.772 120.556 213.126C122.098 214.052 122.269 215.835 121.892 217.927C123.126 215.115 124.736 214.189 127.853 209.902C126.963 212.646 130.423 208.977 128.436 212.269C129.635 212.097 130.594 208.874 130.114 208.325C131.862 206.268 132.307 206.953 133.54 204.656C134.602 205.239 136.247 203.421 136.315 204.827C136.932 203.936 136.521 203.49 137.206 202.564C138.199 202.838 137.411 203.936 138.679 204.107C135.973 206.919 133.095 205.856 130.56 209.251C131.896 209.937 132.787 206.405 134.191 207.776C133.335 208.839 134.465 208.908 134.054 209.765C138.302 209.182 142.585 205.616 144.572 200.026C147.107 198.586 146.113 200.472 148.374 201.672L147.175 203.661C148.169 202.975 148.991 202.941 147.929 204.793C150.327 205.239 152.485 203.661 154.849 203.01C156.151 205.582 167.628 202.358 162.626 209.868C163.448 210.863 162.078 214.532 162.763 214.395C161.975 216.692 161.495 218.853 161.29 220.876C161.153 222.934 161.358 224.854 161.838 226.637C158.583 230.924 164.647 233.873 160.707 238.776L159.234 238.091C158.275 241.314 156.151 243.166 154.095 245.361C152.04 247.521 149.916 249.956 149.676 254.242C153.033 253.316 155.089 247.761 159.2 249.201C158.926 249.956 158.275 250.882 158.789 251.19C159.851 252.082 159.954 249.921 160.707 249.819C161.53 250.299 161.05 251.396 160.296 251.808C163.893 251.327 162.215 256.368 166.223 256.78C165.298 258.357 164.305 259.66 166.223 260.346C164.853 262.232 164.065 264.53 166.12 265.353C163.962 270.428 157.384 269.125 156.391 274.372C155.603 274.92 154.507 274.749 153.924 275.709C153.65 275.263 153.547 274.68 153.513 274.063C150.533 274.578 149.984 280.544 146.97 281.196C147.038 284.728 147.141 287.574 145.394 290.661C147.209 292.101 146.627 287.506 147.723 289.563C147.518 289.083 147.518 288.363 147.723 287.54C148.374 286.957 149.745 287.711 150.053 286.477C151.046 286.751 149.813 288.123 149.642 288.397C150.875 288.809 151.8 287.677 152.485 288.946C153.547 286.408 151.115 286.58 151.286 284.694C152.554 283.665 154.164 286.717 154.507 283.391C155.397 283.356 155.123 284.248 155.02 285.002C155.397 284.831 155.774 284.659 156.322 284.797C155.774 283.734 155.637 284.248 156.322 282.808C157.11 283.185 157.453 282.739 158.035 282.739C159.063 284.214 161.838 283.219 161.975 280.784C163.311 282.568 165.195 280.579 166.154 279.447C166.908 279.927 166.805 280.373 166.189 280.887C172.39 281.024 172.664 271.628 175.815 265.284C175.404 265.044 175.096 265.113 174.89 265.422C175.404 264.393 176.158 262.095 177.528 260.655C177.665 260.141 176.98 260.038 176.569 259.798C177.939 255.58 178.693 251.705 179.961 247.933C181.091 244.092 182.701 240.32 185.202 236.136V235.862L185.168 235.827H185.202L184.346 235.142C185.956 231.884 186.778 229.072 187.669 226.26C188.697 223.551 189.793 220.876 191.951 217.858C191.163 217.207 190.512 217.721 189.827 218.098C189.279 217.138 191.677 215.492 190.136 214.806C191.335 213.949 192.568 213.537 193.664 211.48C193.116 211.034 192.602 211.137 192.088 211.514C195.48 208.634 204.182 197.386 211.068 199.752C213.397 194.574 209.971 191.522 211.89 186.618C214.699 185.452 217.268 187.715 220.043 186.927C219.529 188.744 221.962 190.287 223.503 189.361C223.092 191.11 221.688 192.791 220.146 194.574C218.673 196.391 216.994 198.209 215.967 199.958C218.467 202.324 221.174 199.1 223.641 201.021C224.052 200.746 224.463 200.472 224.874 200.198C224.977 200.849 224.771 201.329 224.394 201.81L224.908 202.598C224.668 203.593 224.257 204.621 224.84 205.582C225.525 205.685 226.21 205.342 226.895 205.856C227.649 207.228 226.792 208.599 228.026 209.971C224.771 212.646 226.415 215.355 225.456 218.064L225.73 218.167L225.251 218.51C225.011 219.024 224.668 219.573 224.154 220.087L224.291 220.499C227.443 224.168 232.171 223.654 235.837 225.608C237.036 225.06 235.049 224.477 236.248 223.928C239.605 224.099 241.386 224.031 243.613 226.946C246.56 226.397 249.3 224.237 252.315 225.334C250.739 226.603 249.163 227.734 247.587 228.66C245.977 229.586 244.333 230.306 242.962 231.198C242.106 231.712 243.099 232.295 242.62 232.81C244.059 233.736 244.264 233.77 243.99 235.004C245.086 236.033 246.628 234.147 247.108 236.479C247.793 235.176 248.684 235.347 249.54 235.553C250.294 234.593 250.122 233.564 250.773 232.57C251.493 233.084 251.39 233.495 251.698 233.976C253.651 233.873 255.501 233.736 257.42 233.838C259.372 233.976 261.291 234.319 263.175 234.936C263.792 234.387 264.374 233.598 265.025 233.77C265.744 238.536 258.31 234.353 255.707 237.542C256.049 238.982 257.557 239.017 257.591 240.32C257.077 240.663 254.302 239.702 256.255 241.623C255.501 242.206 254.508 241.177 253.822 241.897C253.137 240.868 254.679 241.314 254.85 240.697C253.343 239.531 252.658 241.108 252.075 242C249.574 241.04 248.273 239.428 245.566 238.776C245.258 238.056 245.703 237.405 245.258 236.685C243.545 236.788 243.099 239.154 244.23 240.285C242.174 240.285 240.496 242.583 238.166 241.863C235.597 240.251 235.528 238.571 234.261 236.925C232.548 236.445 231.04 237.679 229.636 238.811C227.649 237.439 225.628 238.571 223.435 239.874C221.311 241.211 219.187 242.789 216.755 242.103C214.939 243.406 213.294 245.155 211.821 247.041C211.068 247.967 210.382 248.927 209.766 249.887C209.218 250.882 208.738 251.91 208.395 252.905C207.265 252.631 208.019 251.808 207.333 251.43C206.134 252.459 205.141 254.242 204.045 255.614C203.017 257.054 201.818 258.049 200.036 257.534C197.981 260.964 195.617 263.124 193.082 265.113C191.814 264.598 192.088 263.433 192.534 262.198C190.307 261.547 189.142 263.673 187.463 264.667C187.772 266.827 186.401 268.474 184.825 270.188C183.215 271.868 181.605 273.755 181.674 276.189C185.442 276.464 188.868 274.029 192.328 274.029C192.499 274.029 194.212 275.915 194.555 273.96C195.206 274.303 195.206 274.92 194.795 275.743C195.514 275.881 195.925 275.401 196.131 274.543C197.501 276.189 200.208 274.166 201.441 275.641C204.353 273.583 208.293 273.72 211.273 271.868C221.414 272.726 226.415 272.863 235.22 275.675C235.939 275.949 235.871 274.852 236.488 274.92C237.07 275.641 238.646 276.189 238.2 277.081C238.749 277.287 238.714 276.326 239.331 276.635C240.736 278.898 243.031 279.413 246.114 280.579C246.285 280.956 246.251 281.333 246.011 281.745C249.78 282.019 250.225 285.002 254.062 285.86C252.658 288.397 254.268 291.244 255.741 293.815C257.488 296.525 258.961 298.891 258.276 301.36C256.255 300.742 255.501 301.497 254.268 301.806C253.069 300.125 252.109 298.239 251.322 296.387C250.534 294.536 249.711 292.615 248.41 290.695C247.245 290.112 246.731 290.386 246.251 290.695C245.909 291.244 248.033 291.244 247.142 291.895C242.688 290.009 244.71 295.736 244.367 297.656C243.922 298.171 242.86 297.931 242.38 298.445C243.202 300.194 243.168 302.766 241.9 303.589C242.962 306.641 243.99 310.413 241.558 311.922C242.174 310.481 242.38 308.87 242.106 307.258C241.798 305.646 241.01 303.966 240.05 302.56C237.721 302.8 239.913 304.789 239.742 305.852C238.612 305.2 238.098 304.172 238.029 303.76C235.049 304.069 238.303 306.092 238.612 307.258C235.46 308.047 236.213 311.442 237.241 312.848C238.029 312.642 238.543 312.196 239.434 312.093C239.845 312.573 240.324 313.019 240.907 313.396C241.798 313.293 242.449 312.985 242.38 312.025C244.436 313.122 245.361 311.647 246.251 310.893C248.067 311.476 245.429 312.813 244.847 312.196C244.607 312.642 244.984 313.156 245.189 312.779C245.703 312.916 245.6 313.602 245.086 313.533C245.943 313.911 247.21 314.631 249.506 314.494C248.341 315.934 252.178 316.894 252.315 318.506C253.548 319.054 254.062 317.854 254.371 318.54C254.473 318.952 254.028 318.917 253.514 318.883C253.891 320.426 253.274 320.975 254.028 322.381C255.501 323.272 257.625 323.821 257.145 325.501C259.578 325.604 259.818 325.124 262.079 325.57C263.552 326.976 262.319 328.519 261.359 330.028C260.537 331.503 260.366 332.874 264.237 333.32C263.107 333.937 261.873 334.006 260.537 333.663C258.927 335.069 258.139 336.852 257.454 338.738C256.974 340.59 256.871 342.545 257.248 344.122C258.173 343.711 259.818 343.539 259.92 342.853C261.428 343.162 262.387 342.476 264.408 342.202C263.586 342.716 263.381 343.368 263.107 344.053C262.695 343.985 261.496 343.813 261.942 344.465C261.325 344.465 260.88 344.328 260.606 344.053C260.229 344.568 260.571 344.671 260.057 345.425C260.195 345.802 261.462 345.322 261.77 345.562C261.736 346.145 260.948 346.488 259.475 346.625C260.297 347.277 259.475 347.071 258.824 347.62C258.653 347.963 260.126 347.688 260.4 347.448C260.057 348.169 261.051 349.54 262.044 350.192C260.777 349.54 261.496 352.215 260.537 350.98C260.332 352.524 260.571 353.587 260.503 354.65C260.434 355.713 260.229 356.707 259.715 358.079C260.126 358.491 260.229 357.633 260.948 357.908C259.886 359.211 260.708 360.891 258.036 362.023C258.687 363.463 258.961 364.114 259.681 364.869C260.366 364.697 260.332 364.423 260.263 364.149C261.805 364.149 259.646 365.418 259.167 365.863C260.332 367.201 259.955 368.984 261.805 369.567C260.297 370.047 260.708 370.699 259.852 371.281C260.263 371.316 260.332 371.796 260.88 371.59C261.805 370.87 260.092 371.281 260.845 370.561C261.805 371.864 262.524 374.333 264.58 375.019C265.402 374.539 266.258 374.059 266.772 374.059C266.601 374.368 266.669 374.711 266.909 375.019C266.464 375.225 266.018 375.362 265.607 375.465C265.505 375.842 265.094 375.808 264.34 376.185C264.991 377.111 266.669 376.288 267.081 377.523C265.984 377.694 265.368 376.974 264.1 377.385C264.511 378.311 263.141 379.272 263.894 380.266C264.271 380.575 264.717 379.306 264.956 380.472C266.087 379.82 265.813 379.203 267.183 378.551C266.841 379.237 266.258 380.54 265.094 380.678C265.505 380.986 265.436 381.329 264.819 381.672C265.744 381.706 266.532 381.946 267.252 382.324C268.142 381.501 266.635 381.843 266.601 381.363C268.348 380.678 268.896 382.255 269.958 382.701C269.033 382.804 268.108 382.804 267.389 382.495C266.943 383.318 267.252 383.798 267.937 384.072C267.594 384.141 267.252 384.244 266.806 384.587C267.903 385.581 268.245 386.096 269.581 386.919L268.999 388.222C269.855 388.428 270.301 388.222 269.855 389.353C270.13 389.388 270.404 389.456 270.815 389.216C271.466 388.633 270.198 388.393 270.712 387.81C271.26 387.502 271.568 388.839 271.431 389.319C272.288 388.565 272.219 390.074 273.453 389.834C274.275 392.886 280.304 392.817 280.715 396.315C281.298 396.418 281.88 396.349 282.428 396.829C282.326 397.138 282.086 397.481 281.709 397.858L281.949 397.995L281.709 398.338C281.949 398.509 282.154 398.681 281.88 399.024C282.189 399.092 283.559 398.784 283.353 398.132C284.073 397.515 283.799 399.298 282.874 399.332C282.052 400.293 283.251 400.601 283.662 401.184C284.689 400.327 283.49 400.258 283.799 399.641C284.998 400.67 285.477 401.081 287.567 401.116C287.773 402.007 286.745 400.773 286.334 401.184C285.375 403.036 285.649 404.442 286.128 405.814C284.758 405.917 285.82 403.139 285.101 402.316C284.347 403.105 283.696 402.796 283.114 402.179C282.565 401.527 282.154 400.498 281.675 399.915H281.058L280.887 400.087L280.818 400.738L280.852 400.807H280.818C280.784 401.116 280.784 401.459 280.715 401.802C278.694 402.179 276.57 402.213 274.549 402.144C274.206 402.144 273.829 402.144 273.487 402.11C273.795 402.899 274.104 404.099 274.686 405.094C275.405 406.397 276.365 407.563 277.666 407.288C277.803 408.317 276.433 407.906 275.919 408.489C277.255 408.523 278.626 409.209 279.927 409.654C280.236 410.203 279.277 409.963 279.345 410.752C279.722 411.163 280.202 410.992 280.715 410.272C280.133 411.232 280.99 412.432 279.962 412.844C281.058 412.878 282.189 412.809 283.251 413.187C282.84 413.564 282.497 413.427 282.086 413.872C284.039 413.598 284.861 414.833 285.957 415.518C286.231 414.593 285.751 413.667 285.58 412.912C286.882 411.541 286.951 414.49 286.128 414.764C286.437 415.175 287.053 415.038 286.779 414.695C287.122 414.284 287.704 414.661 287.396 415.107C288.115 414.49 289.28 413.667 290.171 411.506C290.959 413.187 293.494 410.135 295.001 410.683C296.029 409.792 295.173 408.831 295.892 408.831C296.303 408.9 296.098 409.312 295.858 409.757C297.434 410.066 297.639 410.855 299.249 410.786C300.688 409.86 302.093 408.146 303.429 409.312C304.559 407.151 304.251 406.74 305.587 404.854C307.506 404.133 308.362 405.917 309.287 407.425C310.281 408.797 311.445 409.552 313.501 406.225C313.569 407.528 313.124 408.66 312.233 409.723C312.816 411.781 314.083 413.255 315.488 414.695C316.961 415.93 318.64 416.856 320.25 417.164C320.284 416.136 320.832 414.593 320.25 414.181C321.175 412.947 320.969 411.781 321.586 409.86C321.689 410.82 322.203 411.3 322.682 411.815C322.442 412.158 321.792 413.152 322.545 413.049C322.271 413.598 321.963 413.941 321.586 414.078C321.894 414.627 322.134 414.387 322.614 415.175C323.025 415.21 323.093 413.872 323.436 413.701C323.916 413.975 323.916 414.867 323.436 416.239C324.361 415.793 323.813 416.444 324.053 417.267C324.292 417.576 324.669 416.136 324.567 415.758C325.08 416.376 326.725 416.067 327.753 415.45C326.622 416.307 329.328 416.822 327.821 417.164C329.123 418.022 330.185 418.228 331.11 418.776C332.035 419.291 332.857 419.908 333.851 420.937C334.399 420.765 333.679 420.285 334.227 419.736C334.947 421.245 336.797 421.245 336.694 424.16C338.27 424.194 338.989 424.229 339.983 423.886C340.12 423.2 339.846 423.097 339.572 423.028C340.257 421.622 340.428 424.126 340.634 424.743C342.347 424.263 343.786 425.36 345.122 423.954C344.916 425.532 345.704 425.429 345.841 426.423C346.047 426.08 346.492 426.183 346.561 425.6C346.321 424.434 345.944 426.183 345.601 425.155C347.451 424.777 350.535 425.395 351.836 422.788C352.522 423.063 352.145 423.371 352.179 424.4C353.31 424.194 353.275 422.343 354.577 422.48C354.269 423.543 353.344 423.783 353.172 425.12C354.2 425.155 354.474 426.801 355.673 426.526C356.119 426.32 355.159 425.395 356.29 425.669C356.187 424.366 355.536 424.332 355.502 422.823C355.982 423.44 356.907 424.503 356.496 425.635C356.941 425.395 357.215 425.6 357.284 426.32C357.729 425.497 358.277 424.88 358.928 424.4C358.585 423.234 358.209 424.743 357.797 424.572C357.934 422.685 359.579 422.891 360.47 422.103C360.161 422.994 359.784 423.817 359.168 424.366C359.716 425.12 360.298 425.052 360.846 424.572C360.778 424.914 360.709 425.257 360.812 425.806C362.148 425.223 362.799 425.155 364.101 424.297L365.026 425.36C365.608 424.674 365.574 424.16 366.396 425.086C366.568 424.846 366.739 424.64 366.67 424.16C366.431 423.337 365.677 424.366 365.369 423.646C365.334 423.028 366.67 423.303 367.013 423.646C366.705 422.548 368.041 423.234 368.349 422.034C371.467 422.583 373.967 417.096 377.325 418.262C377.667 417.782 377.873 417.199 378.524 416.924C378.798 417.199 379.072 417.679 379.312 418.365C379.654 418.227 380.031 417.816 380.305 418.365C380.511 418.125 380.819 416.753 380.1 416.65C379.86 415.758 381.333 416.753 380.956 417.61C381.47 418.776 382.258 417.816 382.978 417.679C382.635 416.376 382.053 417.439 381.641 416.89C383.08 416.239 383.663 415.999 384.588 414.112C385.478 414.318 383.902 414.73 384.108 415.244C385.376 416.89 386.78 417.267 388.185 417.404C387.671 418.708 385.65 416.513 384.588 416.856C384.965 417.885 384.416 418.33 383.628 418.605C382.806 418.81 381.71 418.776 380.99 418.913L380.716 419.462C380.888 420.148 381.162 420.114 381.436 420.045C380.888 421.451 377.907 418.879 378.455 422.137C379.38 422.891 379.141 420.354 380.237 422.823C380.579 422.583 380.853 421.039 381.402 421.862C379.586 426.012 374.31 424.366 372.666 426.732C374.002 426.766 375.269 427.075 376.537 427.692C376.914 428.618 375.372 427.795 376.194 429.064C376.708 429.784 377.873 428.104 378.695 429.475C379.278 428.858 377.941 429.098 377.941 428.001C378.421 428.755 379.586 427.486 378.729 427.246C379.449 427.143 381.128 427.555 382.635 427.452C384.142 427.349 385.581 426.972 385.889 425.703C386.883 426.012 385.924 427.109 386.232 427.795C386.849 426.595 388.048 425.669 389.007 424.674C389.624 424.64 389.007 425.395 389.761 425.669C390.309 425.497 390.343 425.017 389.932 424.229C390.549 425.155 391.988 424.914 391.919 426.012C392.433 425.017 392.878 423.989 393.632 423.166C393.803 423.68 393.529 423.954 393.769 424.503C394.557 422 396.887 422.48 397.846 420.765C397.983 421.074 397.846 421.245 398.051 421.622C400.073 420.285 401.751 419.393 403.327 418.502C404.972 417.679 406.342 416.581 407.815 414.97C408.158 415.793 408.158 416.513 407.301 416.89C409.528 418.365 410.384 415.175 411.892 414.318C412.234 414.147 413.125 414.764 413.468 414.593C413.845 414.421 413.057 413.324 413.091 413.324C413.673 412.912 415.386 411.3 416.448 411.986C415.797 412.741 414.53 413.358 414.564 414.284C416.277 415.175 417.579 413.461 419.394 414.901C417.442 415.621 417.407 415.518 416.414 416.479C415.592 415.758 415.557 415.278 416.243 415.004C415.9 414.73 415.66 415.141 415.318 414.73C415.66 417.336 413.365 417.953 411.172 418.605C408.877 419.153 406.89 420.114 407.13 423.611C405.965 423.063 404.8 423.646 403.704 424.537C402.573 425.36 401.443 426.389 400.484 426.903C400.141 426.149 400.689 425.806 400.347 425.052C398.942 425.566 399.799 426.252 400.038 427.178C398.908 426.869 399.182 427.246 397.983 427.898C396.612 426.046 395.996 428.721 394.454 427.486L394.18 428.104C394.66 429.304 395.276 428.824 395.859 429.03C395.311 429.167 394.694 429.407 394.043 429.681C393.358 429.887 392.604 430.127 391.85 430.333C390.309 430.676 388.733 430.95 387.26 430.058C386.883 430.504 387.191 431.43 386.917 431.979C385.684 429.955 385.102 433.213 384.999 431.464C384.416 432.527 383.594 432.939 383.423 434.756C382.121 435.442 383.8 433.076 382.498 433.762C382.155 432.939 383.32 433.282 383.628 432.939C381.915 431.704 380.682 431.807 379.141 433.693C379.826 434.585 380.853 434.105 381.641 434.516C382.018 435.614 381.059 435.751 381.641 437.02L382.258 436.814C382.395 437.191 382.053 437.225 381.881 437.397L382.018 437.774C382.121 438.323 381.47 438.323 381.093 438.528C380.716 437.74 380.956 437.397 381.299 437.157C379.586 437.431 380.956 439.283 379.586 438.734C379.928 439.214 380.408 439.317 380.888 439.18C380.648 440.517 378.935 440.552 377.667 441.032C378.524 443.398 378.524 440.277 380.203 440.689C380.271 441.238 379.928 441.443 380.031 442.026C382.19 442.301 383.971 442.815 385.855 443.055C385.958 442.472 386.643 441.855 387.431 441.855C388.288 442.198 386.643 442.369 386.403 443.158C387.157 443.226 387.911 443.295 388.699 443.261C388.322 440.174 390.994 443.878 392.878 443.295C392.056 443.741 390.686 444.358 391.713 445.97V446.004C390.96 446.69 390.754 445.25 390.172 445.318C390.412 446.656 391.063 446.347 391.611 446.484L391.713 446.004C392.09 444.461 393.118 444.701 394.112 444.598H394.077C394.146 444.187 394.009 443.638 393.7 442.986C395.276 442.163 395.55 443.329 396.338 444.461C397.572 442.506 398.599 442.506 401.066 441.683C401.751 440.998 400.415 441.032 400.312 440.209C401.169 440.38 402.162 439.729 402.848 441.169C403.807 440.997 403.293 440.14 404.252 439.969C403.807 439.523 403.361 439.317 402.882 439.317C403.087 438.666 404.184 438.94 405.177 438.974C406.136 438.974 406.924 438.734 406.513 437.225C407.747 437.431 409.185 437.225 410.487 436.574C411.755 435.854 412.885 434.688 413.57 433.179C413.605 434.311 413.673 434.413 414.701 434.893C415.42 433.385 417.065 431.876 418.915 433.385C419.292 432.116 420.319 431.087 420.902 429.887C420.182 429.338 419.429 431.053 418.709 429.475C419.634 429.955 421.039 429.235 420.594 428.001C421.553 428.344 422.135 428.275 422.581 429.544C423.197 428.652 423.677 427.795 424.43 426.972C423.026 426.08 423.06 428.001 421.964 426.32C419.806 428.892 415.42 427.624 415.318 430.95C414.324 430.504 412.269 431.704 412.611 432.802C410.727 430.916 410.076 431.979 409.22 433.625C407.507 431.156 407.781 430.401 405.52 427.178C405.897 426.389 405.76 425.429 405.76 424.503C407.918 425.635 408.089 424.16 409.631 423.371C410.247 426.492 413.502 422.96 411.858 422.205C413.091 422.205 414.358 423.303 415.66 423.508C416.414 423.063 415.112 422 415.523 421.485C416.585 422.685 417.51 421.451 418.469 420.628C418.093 420.011 417.819 420.182 417.51 420.354C418.949 419.119 420.833 416.204 423.368 416.307C423.574 416.033 423.06 415.587 422.752 415.21C426.726 414.97 428.507 412.741 431.419 409.792C431.556 410.135 431.693 410.477 432.139 410.82C433.201 409.963 433.132 408.9 435.051 408.729C433.68 410.683 434.126 412.672 431.762 414.901C433.886 415.484 434.126 412.398 436.592 413.255C433.817 412.569 436.455 411.609 437.757 411.883C437.483 410.135 439.162 410.032 439.127 408.317C440.121 408.591 439.813 409.895 440.395 409.346C440.669 410.649 436.661 412.364 438.648 414.661C437.894 415.656 438.271 414.25 437.209 413.77C436.592 414.593 437.997 415.656 437.997 416.547C438.305 414.661 441.217 414.421 440.429 412.501C443.855 410.649 447.212 407.083 446.664 403.756C447.521 404.785 447.726 403.928 448.343 404.202C448.514 402.727 449.611 401.561 450.364 400.361C451.015 399.127 451.324 397.892 449.953 396.452C450.227 395.869 451.255 397.104 451.872 397.275C451.906 401.63 448.069 402.556 448.857 406.465H448.925C451.358 403.31 454.407 400.396 453.379 396.246C453.824 395.766 454.647 396.28 455.092 395.8C454.475 395.389 454.133 395.698 453.516 395.217C455.435 395.286 454.921 393.88 455.777 393.674C455.914 393.64 456.188 395.972 457.216 394.497C457.524 395.389 455.092 395.32 454.784 397.069C455.537 397.138 455.846 396.143 456.462 395.869L456.668 396.315C456.976 395.629 457.216 394.943 457.319 394.326C458.963 394.669 456.805 395.595 457.798 396.04C458.072 394.977 458.586 393.983 459.135 393.023L459.1 392.611C458.449 392.611 457.97 392.954 457.422 393.126C456.976 392.783 457.49 392.268 457.661 391.823C457.97 392.508 458.689 392.646 459.032 391.857L459.374 392.611L459.785 391.925C459.066 391.548 458.929 391.102 458.21 390.725C458.792 390.417 459.82 390.965 460.265 390.382L460.539 390.657C460.71 390.348 460.916 390.039 461.087 389.731C461.875 388.393 462.458 387.022 462.526 385.65C461.909 387.193 461.156 388.633 460.642 389.525C459.82 388.599 461.635 386.336 462.458 384.724C462.389 384.381 462.321 384.072 462.218 383.73C461.43 383.798 460.368 384.895 459.511 385.17C460.642 385.581 458.758 388.428 457.833 390.588C457.285 389.011 458.792 383.284 461.567 383.73C462.458 382.255 462.321 382.015 463.246 380.712C463.485 381.809 463.28 383.249 462.869 384.655L463.314 385.067C463.211 384.072 463.862 383.49 464.616 382.975C464.342 381.466 464.273 379.134 465.918 379.717C465.849 380.095 465.609 380.197 465.267 380.163C465.198 380.54 465.575 380.472 465.644 380.3C465.986 380.918 465.507 381.741 465.164 382.564C466.192 381.878 467.117 381.123 466.089 379.374C466.603 379.134 467.322 379.169 467.939 379.066C468.179 377.728 467.699 375.602 468.624 374.916C469.069 375.122 468.761 375.568 468.693 375.945C469.07 376.082 469.138 375.671 469.309 375.499C473.352 379.134 472.393 366.892 472.427 364.766C472.735 364.354 472.769 364.903 473.215 364.972C474.517 360.308 474.38 355.781 475.955 350.775C475.887 350.329 475.236 350.638 475.099 350.98C475.339 350.02 478.97 346.557 476.23 344.671C476.743 344.842 476.812 345.288 477.394 345.425C477.292 344.294 475.647 344.191 475.544 342.99C476.401 342.922 476.606 343.299 477.155 343.436C478.833 341.242 476.264 339.115 477.874 337.949C477.737 337.332 477.052 337.092 477.086 336.303C475.544 335.789 476.298 337.161 475.031 336.886C475.373 336.543 475.579 336.029 475.442 335.309C475.784 335.583 476.572 335.515 476.675 335.995C477.531 335.926 476.058 335.103 477.497 335.035C476.88 334.52 476.778 333.663 475.853 333.389C475.99 332.943 476.88 333.114 477.497 333.08C478.011 331.091 477.874 329.308 477.463 327.525C477.052 325.776 476.572 324.027 475.818 322.107C478.045 321.009 478.251 317.408 477.12 315.179C478.868 315.934 477.703 312.916 478.765 312.333C478.662 312.093 478.319 312.059 478.251 311.75C476.641 311.51 477.6 312.745 476.298 312.71C476.641 311.442 477.634 310.516 478.765 309.693C477.497 310.927 479.142 310.276 479.107 311.99C480.101 311.03 478.765 309.384 478.491 308.424C477.394 308.527 477.6 309.281 477.566 309.898C477.771 308.458 475.339 303.692 477.223 302.32C475.887 301.291 476.058 303.074 474.243 302.32C475.305 304.172 476.435 307.121 474.037 309.213C474.106 307.738 473.181 307.361 471.982 307.361C471.742 305.955 471.091 304.309 472.016 303.52C471.502 302.971 471.057 302.32 470.337 301.977C470.611 298.548 467.254 295.839 469.446 292.821C469.926 293.713 468.316 294.021 469.481 294.433C470.269 293.438 469.652 292.89 469.138 291.895C468.658 291.998 468.453 292.169 468.453 292.444C467.939 290.318 463.999 287.163 465.472 284.557C464.239 284.111 463.965 282.705 463.622 281.402C463.246 280.133 462.697 278.967 461.19 278.967C461.841 278.041 462.526 277.492 462.492 275.949C461.635 276.498 460.197 275.984 461.944 274.818C457.627 271.354 457.627 263.398 451.529 262.164C451.289 261.581 452.111 261.032 451.872 260.449C451.255 260.826 451.358 261.272 450.673 261.649C451.563 259.935 450.056 259.798 450.262 258.94C450.296 258.803 452.523 259.558 451.598 257.98C452.557 258.083 451.426 260.243 452.899 261.272C453.276 260.621 452.523 259.9 452.557 259.249C453.687 258.872 453.208 260.449 453.585 260.826C454.304 259.352 453.036 257.774 452.386 256.266C457.49 261.615 458.518 270.36 464.479 275.401C464.684 276.395 463.931 277.184 463.931 278.11C464.342 278.59 465.507 277.664 465.609 278.727C463.383 280.064 468.179 280.201 465.404 281.23C466.808 281.47 467.733 282.156 468.521 282.328C468.898 283.048 468.316 283.493 467.87 283.974C468.864 283.288 469.583 284.557 470.029 286.065C470.474 287.54 470.851 289.152 471.57 289.117C471.399 289.838 471.57 290.626 471.982 291.484C472.29 292.341 472.804 293.301 473.283 294.33C475.681 293.164 473.626 289.598 472.461 289.152C473.489 286.786 471.913 284.145 471.433 282.945C472.564 282.19 472.393 283.734 473.352 283.253C473.592 282.979 473.831 282.705 474.38 282.499C473.626 281.127 473.249 279.104 471.707 279.276C471.536 277.424 470.748 276.155 470.337 274.715C469.892 273.309 469.823 271.731 470.303 269.571C469.549 268.816 468.521 268.851 468.145 267.273C468.042 266.073 468.967 267.856 469.138 268.268C469.275 266.45 469.001 264.564 467.048 262.85C466.329 263.433 467.802 264.358 467.905 265.079C465.609 265.902 466.397 263.055 464.924 261.718C465.507 261.615 465.952 261.958 466.329 262.438C466.329 259.866 465.438 257.191 463.554 255.751C462.218 256.128 463.896 256.848 462.56 257.226C462.595 256.848 463.109 254.757 461.635 255.82C461.841 254.002 461.156 252.631 459.135 252.219C459.683 251.465 459.169 250.642 458.381 249.819C460.197 250.744 460.916 252.733 463.348 254.654C464.034 252.699 463.074 250.916 461.464 250.504C463.451 249.579 457.045 246.286 459.546 243.234C455.674 240.182 456.805 236.993 452.009 233.907C455.229 234.833 450.912 231.095 449.645 229.792C448.172 230.615 449.576 231.232 449.474 231.952C450.193 231.712 450.912 231.918 451.563 232.878C450.09 234.25 447.487 231.541 448.583 229.861C444.643 226.294 442.245 224.168 440.977 219.71C439.984 219.367 440.909 220.945 441.012 221.356C439.744 219.916 434.194 216.212 431.693 213.64C429.775 212.886 428.61 211.994 427.445 210.863C426.246 209.8 425.013 208.599 423.163 207.09C422.957 207.433 423.368 207.605 423.54 207.811C414.872 202.804 406.685 197.934 398.325 195.671C398.599 194.917 399.422 195.534 399.559 194.368C398.839 192.619 396.236 193.408 396.475 194.505C395.687 192.996 392.364 192.311 388.664 191.659C386.814 191.419 384.862 191.145 383.115 190.733C381.333 190.356 379.689 189.944 378.49 189.19L378.661 188.401C378.524 188.333 376.366 189.053 377.702 187.784C374.653 188.744 371.124 187.235 368.006 187.407C367.184 187.201 367.321 186.241 367.869 185.726L365.711 185.521C364.786 185.521 366.122 186.275 365.506 187.167C364.101 186.618 362.868 185.795 361.669 185.212C360.435 184.698 359.202 184.458 357.832 184.835C358.037 183.978 357.66 183.738 357.558 183.189C356.016 183.772 353.618 182.777 352.453 182.949C352.35 181.68 353.823 182.263 353.995 181.303C351.939 181.337 349.849 180.514 347.588 179.863C345.327 179.177 342.861 179.005 340.257 179.863C339.024 177.874 342.621 179.76 342.792 178.114C339.024 177.051 334.741 181.166 331.555 178.937C330.665 178.902 331.281 180.137 330.596 180.274C327.547 178.868 324.429 179.314 321.655 180.823C320.867 178.182 318.88 178.285 316.584 178.731C314.255 179.108 311.788 180.137 309.664 178.868C307.506 180.411 303.772 180.994 300.962 180.514C300.243 180.857 300.243 181.577 299.866 182.126C298.53 182.709 299.626 181.851 299.112 181.097C298.016 181.371 298.29 182.366 297.228 182.64C297.434 183.086 297.982 182.743 298.427 182.64C296.44 184.458 292.774 184.595 290.239 185.726C291.267 184.183 294.83 182.469 296.611 183.292C296.954 183.052 296.577 182.434 297.057 182.263C296.132 180.994 293.734 181.166 293.151 182.777C291.712 182.709 290.548 182.297 289.177 182.16C287.464 182.537 289.314 184.492 287.807 184.938C285.409 180.891 281.024 187.27 278.489 185.075C276.467 186.652 272.151 188.298 268.691 189.293C269.17 187.75 268.382 187.441 266.978 187.921C268.93 186.138 269.581 188.676 271.192 185.589C270.301 185.178 269.513 184.389 268.28 185.246C270.609 185.075 268.896 185.829 267.286 186.755C267.697 186.069 267.389 185.178 267.32 184.355C268.896 183.703 271.191 182.64 273.247 181.234C275.303 179.828 277.29 178.388 278.078 176.605C276.502 177.153 274.343 177.874 273.418 178.354C273.761 179.177 274.309 179.382 275.097 178.937C275.542 179.725 273.864 179.691 273.453 180.205C274.035 178.422 272.151 179.52 271.603 178.388C272.322 177.976 273.076 177.599 273.829 177.256C272.699 175.267 269.855 178.765 268.28 178.319C267.731 176.879 269.787 178.319 270.678 176.57C269.136 174.787 268.005 177.188 266.19 177.085C266.053 174.547 269.787 174.17 271.671 172.833C272.87 172.01 271.979 171.084 274.206 171.187C274.241 170.364 276.056 168.237 278.043 167.14C278.112 167.689 277.598 168.032 277.735 168.615C280.681 167.62 280.613 165.494 280.715 163.402C279.825 162.854 279.482 164.362 278.112 164.02C281.092 162.271 278.797 162.202 280.133 159.63C282.702 158.396 286.951 157.675 285.443 155.824C288.766 153.972 291.952 153.595 293.391 151.503L292.74 151.64C292.432 150.371 294.727 150.337 296.029 149.823C296.303 151.023 294.967 151.263 293.837 151.434C296.303 152.326 298.29 150.886 300.037 149.342C299.66 149.48 299.284 149.617 298.907 149.857C299.558 149.068 300.551 148.348 301.647 148.005L302.059 147.696C299.763 147.491 298.359 147.216 296.063 148.485C295.378 147.354 297.845 145.913 298.393 146.496C299.215 145.948 299.318 145.125 299.215 144.164C296.166 143.753 294.487 147.182 291.85 145.879C293.871 144.542 298.05 141.935 302.264 140.872C303.977 140.324 310.246 140.529 307.746 139.123C309.082 137.957 314.803 140.015 314.049 136.243C322.922 134.425 330.322 132.436 340.874 131.27C340.771 130.379 338.784 131.168 337.927 130.962C339.126 129.83 337.105 130.653 337.345 129.35C339.058 129.796 340.702 130.31 341.867 131.236C342.347 130.928 342.895 130.722 343.477 130.585C342.998 130.379 342.45 130.207 341.799 130.002C342.175 129.624 342.278 129.076 342.244 128.356C344.402 128.561 345.019 127.567 347.211 127.773C346.835 128.699 347.794 130.516 348.205 129.419C348.719 129.659 348.41 130.07 348.171 130.413C351.254 130.619 354.303 130.996 355.673 129.11C357.626 129.693 358.722 129.865 358.688 128.424C361.977 130.07 364.581 127.395 367.664 128.596C367.527 124.515 360.641 126.881 357.797 125.475C362.046 124.241 369.206 126.058 374.07 125.201C377.393 126.195 384.69 127.807 387.5 128.047C387.671 126.504 386.575 125.647 384.348 125.441C384.553 124.549 386.506 125.612 387.465 125.544C387.5 126.847 388.801 127.464 390.103 128.184C394.249 126.95 397.743 130.413 402.779 129.899L402.573 130.688C414.735 134.665 425.355 139.706 435.702 144.85C442.759 148.519 453.139 152.429 459.58 159.013C461.567 159.15 460.231 157.024 459.374 156.475C459.991 156.681 461.396 157.367 462.869 158.19C464.308 159.081 465.815 160.11 466.843 160.899C465.883 162.442 465.746 159.904 464.719 160.419C464.273 161.208 466.397 161.791 467.014 162.511C467.733 162.785 467.151 161.962 467.699 161.482C477.086 168.512 483.424 174.376 491.92 181.886C492.365 180.171 490.104 178.354 487.98 176.639C485.856 174.924 483.766 173.484 484.794 172.112C485.822 175.164 488.94 174.959 490.207 176.913C491.098 175.062 487.021 173.45 485.959 173.141L486.747 172.215C485.548 172.593 484.931 171.735 484.109 170.501C483.698 171.358 483.492 171.221 481.745 171.735C481.334 169.815 478.182 169.129 479.621 167.826C478.045 165.94 477.429 167.86 475.853 165.974C476.23 164.843 477.155 165.94 477.668 165.288C476.709 164.122 476.264 164.945 475.373 164.054C475.168 164.705 476.435 165.323 475.202 166.008C473.352 164.191 471.365 161.482 468.83 160.796C469.994 160.625 469.104 160.35 469.755 159.459C468.624 158.293 468.282 159.836 467.185 158.67C467.425 158.361 467.87 158.773 468.247 158.91C457.25 149.377 445.465 144.061 433.817 137.752C432.653 137.512 434.126 138.609 432.858 138.678C430.426 137.58 427.137 137.512 427.617 135.111C425.116 134.734 422.923 132.676 420.902 133.877C420.354 132.162 417.716 132.985 417.887 131.476C416.825 131.27 416.551 132.196 415.9 132.574C414.838 131.853 409.391 128.081 408.192 129.659C406.41 127.018 402.299 127.807 401.717 125.784C400.655 125.989 399.182 125.612 399.216 127.258C398.634 127.018 398.976 126.435 399.011 125.921C389.384 125.612 377.051 120.16 366.842 120.708C367.767 119.028 364.169 120.468 364.341 119.303C345.875 119.474 328.095 119.474 310.52 122.286C321.141 119.885 333.337 118.068 345.362 117.931C357.386 117.725 369.137 118.994 378.798 121.223C379.963 120.949 378.147 118.994 380.168 118.96C380.888 120.468 382.669 121.017 384.108 120.88C384.142 122.252 386.403 122.457 389.11 122.526C389.247 121.943 389.418 121.394 388.801 121.223C391.371 123.075 395.653 123.486 399.25 122.629L398.976 123.829C403.43 124.103 409.083 125.338 412.337 128.39C412.646 126.47 411.652 127.018 412.166 125.304C412.92 126.298 413.057 127.533 413.947 128.493C422.512 130.996 430.837 133.431 438.751 139.535C439.059 139.158 438.922 138.883 438.648 138.678C447.692 143.616 457.935 148.554 468.042 154.486C478.491 160.59 488.7 167.826 496.613 176.228C497.401 177.051 498.087 177.119 498.635 176.399C503.876 184.458 513.297 192.105 519.567 197.763L518.299 198.792C521.588 200.986 524.569 204.484 527.481 208.085C530.118 211.891 532.619 215.869 534.195 219.539C534.538 219.299 534.127 218.784 533.99 218.407C536.593 220.945 537.792 227.289 541.835 228.797C541.664 229.62 541.355 229.278 540.739 229.38C544.815 234.764 549.783 242.377 550.091 247.007C550.845 248.756 550.913 245.395 551.427 247.007C552.01 249.613 553.003 252.15 554.305 254.757C555.47 257.397 556.977 260.072 558.724 262.918C556.395 256.54 556.258 245.395 550.811 239.497C551.153 236.89 552.969 240.834 554.134 239.771C550.879 233.598 543.788 230.684 542.726 222.625C543.719 225.471 546.494 230.101 548.961 229.929C548.892 232.124 551.085 233.53 551.907 235.896C553.106 231.541 548.995 231.129 548.241 225.883L548.961 225.505C549.817 225.54 549.029 226.157 548.481 226.397C549.612 227.769 550.708 229.346 551.873 231.061C553.003 232.81 554.099 234.73 555.436 236.685C556.703 235.039 554.134 230.821 552.147 228.9C552.729 228.832 553.174 229.483 553.757 229.346C552.9 226.74 551.462 228.18 550.571 225.917C552.112 226.054 553.483 227.357 554.75 229.483C554.682 225.985 550.605 224.991 548.995 220.327C550.125 218.853 548.618 216.521 547.179 214.806C549.92 213.092 549.646 217.824 549.783 219.23C552.01 221.699 552.147 223.516 554.168 226.568C554.545 227.117 554.682 226.671 554.545 226.363C557.114 230.924 553.86 230.718 558.416 237.165C559.547 234.833 557.114 232.878 556.772 229.723C557.012 228.935 557.868 228.523 558.073 227.769C557.251 225.197 553.688 222.556 554.031 220.087C555.607 222.282 558.553 226.226 560.54 231.061C559.101 231.198 559.924 230.169 558.964 228.626C556.155 229.415 559.992 231.507 558.211 232.878C559.718 235.587 560.711 229.998 561.773 233.701C561.397 233.838 561.191 233.187 560.917 232.81C560.746 233.358 560.78 234.044 560.917 234.73C563.281 234.73 564.274 238.056 566.124 242.549C566.535 242 565.919 239.154 566.604 240.525C566.775 240.903 566.912 241.246 567.015 241.52C566.844 241.074 566.707 240.765 566.604 240.525C565.165 237.336 562.013 230.889 560.437 229.792C560.232 226.466 556.018 220.773 552.866 218.716C551.256 216.418 549.303 213.435 547.145 210.211C544.918 207.022 542.315 203.696 539.677 200.575C532.928 188.538 522.719 177.085 511.619 166.626C500.519 156.098 488.597 146.496 477.943 136.483C474.106 134.7 469.686 131.579 466.397 131.202C466.877 130.31 471.365 132.093 467.939 129.693C469.07 129.213 470.885 130.413 471.639 129.076C468.556 125.372 461.635 123.898 458.689 119.885C459.888 119.68 459.957 117.691 458.929 116.799C456.325 119.131 450.947 116.079 447.692 117.245C445.842 116.833 446.322 115.942 445.363 115.325C448.686 116.456 450.638 115.359 454.133 117.176C455.503 116.045 453.139 115.496 452.728 114.639C453.79 114.502 455.332 115.187 456.805 115.736C457.353 114.742 456.291 114.536 457.524 114.262C455.709 113.096 454.441 112.89 453.79 113.781C450.399 111.793 447.692 110.249 444.061 109.358C442.314 106.854 439.162 105.414 435.839 104.385C432.516 103.357 429.055 102.705 426.452 102.156C424.807 101.951 425.561 101.025 424.43 100.648C419.84 98.4872 413.468 97.527 407.37 96.3268C401.169 95.4009 395.242 94.0978 391.028 91.8688C388.87 92.246 387.02 91.2858 387.157 89.5369C389.555 88.4395 394.42 89.6398 396.544 88.1995C396.373 86.8964 396.03 85.6962 393.975 85.2504C392.296 86.5535 389.213 83.6729 389.418 86.5878C388.356 87.7537 388.87 84.4617 389.726 84.5302C383.868 83.6729 381.162 80.3466 377.256 79.9008C381.093 78.4948 384.999 82.3012 392.467 82.9185C393.837 83.09 393.015 81.2382 393.461 80.5866C393.426 78.8377 388.904 79.0778 387.534 77.9118C388.425 76.1629 392.056 79.3178 394.009 77.3289C396.989 78.7006 406.102 82.3355 406.65 78.632C423.334 83.2614 440.189 87.1707 456.394 92.7947C472.53 98.35 487.98 105.689 500.313 115.976C501.649 116.628 500.039 114.982 501.547 115.325C502.643 117.451 505.555 117.519 506.583 119.474C506.411 116.559 501.821 114.707 499.114 113.13C496.442 111.552 492.811 107.815 489.522 106.34C486.987 105.14 483.664 102.979 479.827 100.785C476.058 98.5214 471.947 96.0181 467.905 94.1663C466.98 90.7371 461.875 90.3942 458.997 88.5081C460.71 87.3765 467.459 91.6287 469.207 92.9661C471.536 92.6918 473.66 92.7947 477.531 94.0635L476.949 95.1608C477.84 95.1265 479.21 95.8809 480.615 96.7383C481.026 96.121 480.306 95.5723 480.82 94.9551C481.437 97.6984 486.61 98.3843 489.316 98.8987C490.858 100.339 488.117 99.4473 487.912 99.9617C490.002 101.162 490.344 100.819 491.852 102.431C493.256 103.254 492.674 101.333 491.92 101.025C493.839 101.848 494.695 103.528 497.778 104.248C499.149 103.322 495.003 102.088 497.504 102.122C493.53 99.2759 490.927 96.3267 487.638 93.6177C488.905 93.0004 495.243 99.4816 497.299 98.59C494.421 94.9208 488.768 91.8688 484.315 89.8455C485.616 89.3311 487.638 90.017 490.276 91.8002C490.447 91.4573 489.693 91.1143 489.282 90.7714C489.625 90.4285 490.55 91.08 491.269 91.423C485.788 88.371 484.726 86.0734 478.833 82.6099C481.3 80.4152 472.53 79.0092 473.078 76.9517C478.525 80.3809 482.841 81.8554 486.884 83.5358C490.961 85.1475 494.866 86.6906 499.046 90.4628C499.8 90.7714 500.93 90.7714 500.074 90.1199C502.78 90.1884 507.576 95.3666 510.694 95.6409C512.133 100.236 519.258 102.191 523.507 105.517C526.521 109.221 532.414 114.467 538.375 119.92C541.287 122.732 544.199 125.544 546.734 128.218C549.269 130.928 551.325 133.534 552.763 135.694C554.819 135.214 555.573 138.746 559.684 140.667C559.135 140.872 558.382 140.186 557.868 140.461C561.157 142.724 564.103 145.502 567.015 148.245C569.858 151.091 572.702 153.938 575.991 156.304C576.95 155.515 572.291 152.566 574.278 152.189C579.656 158.464 581.027 162.751 586.337 166.249C585.686 167.14 586.714 168.752 587.022 170.124C588.016 171.187 588.838 169.095 589.934 171.564C589.283 172.627 588.461 170.844 587.81 171.324C589.866 173.484 591.065 175.096 593.189 178.834C592.675 176.605 593.908 177.736 594.49 176.296C593.257 173.724 592.332 175.576 591.065 172.558C593.086 172.901 595.347 177.085 597.368 176.982C598.053 177.668 595.827 178.354 595.21 176.673C593.052 177.805 595.347 182.846 597.916 184.286C598.259 183.943 597.539 182.983 597.163 182.229C598.362 183.155 599.526 182.709 600.726 184.218C599.458 184.732 599.458 186.275 599.355 188.401C601.342 189.773 603.089 195.431 604.871 196.769C605.453 195.431 601.342 191.145 603.638 190.87C603.877 194.471 605.659 195.157 607.714 196.837C606.515 196.94 607.406 199.649 608.913 202.29C610.421 204.93 612.442 207.639 613.881 207.468C615.217 209.697 613.504 212.029 615.628 212.234C614.806 213.846 616.279 217.07 617.307 220.19C618.06 220.156 617.821 219.367 617.512 218.51C619.328 219.264 617.615 226.603 621.281 227.872C620.801 227.94 620.664 228.283 620.767 228.866C621.521 229.62 621.315 228.317 622.446 229.758C622.822 231.884 622.137 230.752 621.144 231.061C622.822 232.261 624.398 234.319 625.974 236.17C625.392 236.445 624.604 237.336 625.597 240.148C626.043 235.999 628.989 242.892 627.139 243.44C627.516 244.195 629.332 246.286 629.126 244.298C629.4 245.155 628.338 249.887 631.181 251.293C630.633 256.231 633.922 263.775 636.286 264.256C637.108 264.324 637.108 267.891 636.903 268.611C637.211 270.497 638.616 268.782 638.753 271.183C638.684 266.862 637.177 261.718 635.601 256.06C634.231 256.574 636.183 260.552 634.676 260.895C634.265 256.883 632.312 259.009 631.867 254.894C632.346 254.86 632.586 256.06 632.86 256.883C634.573 254.379 634.196 249.784 633.134 244.538C635.121 246.972 635.327 252.048 635.018 253.968C637.793 256.506 638.205 266.69 642.042 265.113C641.493 269.777 644.474 271.594 646.187 274.886C645.022 278.418 644.063 271.388 642.932 271.011C641.185 272.349 645.228 274.989 644.166 277.595C645.296 279.927 645.022 275.023 646.187 277.184C647.352 283.871 646.598 293.37 649.133 299.474C649.647 299.165 649.236 297.553 649.167 296.456C650.126 298.445 649.887 298.102 651.086 298.479C650.709 298.822 650.949 302.183 651.257 299.988C652.114 301.668 649.921 305.818 651.154 308.321C650.812 307.944 650.435 307.601 649.852 307.704L650.092 310.687C650.435 310.344 650.777 309.967 650.777 309.11C650.914 314.974 651.086 321.524 651.223 328.039C651.291 334.555 650.88 340.967 649.818 346.42C649.715 348.169 650.983 346.18 650.675 344.945C651.668 345.802 650.675 349.883 649.99 350.158C651.36 356.159 649.441 358.868 649.955 365.898C647.043 366.343 648.653 375.328 646.838 374.608C646.016 378.106 648.722 374.436 648.277 376.288C648.037 378.483 646.872 386.233 646.598 388.942L648.208 389.216C647.763 392.165 647.626 388.873 646.735 390.519C647.968 392.646 644.268 395.972 646.392 398.132C645.844 399.607 645.433 399.573 645.022 398.647C645.056 399.95 645.125 403.962 646.392 402.007C647.42 401.939 645.399 405.334 647.112 404.511C646.529 405.779 646.358 404.442 645.913 404.236C645.776 407.323 644.816 410.615 643.857 413.907C644.166 415.038 644.028 416.822 643.138 417.747L643.001 416.959C642.864 417.473 642.727 417.987 642.624 418.502C643.72 419.565 642.144 423.268 643.994 423.508C643.275 424.4 642.761 425.257 642.281 426.115C642.247 427.418 641.836 429.304 641.219 429.818C641.322 430.607 642.041 430.607 643.343 431.259C644.303 427.452 645.707 421.794 643.583 422.514C644.029 421.142 645.022 422.377 645.399 420.628C645.57 417.027 644.953 414.181 646.598 406.705C647.489 407.22 645.502 410.752 646.872 410.683C647.523 409.209 648.619 402.179 647.557 400.67C648.14 400.293 648.688 400.498 649.647 398.75C649.133 394.875 652.696 389.834 650.366 386.473C650.777 385.067 651.565 384.724 651.805 382.838C651.942 380.918 650.538 383.387 650.606 384.964C650.058 382.358 651.12 379.786 652.182 377.351C653.176 374.916 654.135 372.619 653.484 370.733C654.032 368.504 654.272 371.556 655.128 370.904C654.717 367.338 655.128 366.446 655.265 362.468C653.929 365.52 654.203 366.823 653.073 370.664C652.079 367.201 655.025 362.091 653.929 358.559C654.409 358.936 654.717 359.588 654.58 360.891C655.676 356.227 653.826 357.873 656.67 354.89C657.184 352.455 656.19 352.489 656.088 351.049C654.888 351.769 655.985 354.273 655.779 355.61C655.231 354.444 654.683 353.278 653.929 352.489C655.368 351.049 656.43 348.477 656.807 344.979C656.704 343.951 655.779 344.328 655.163 344.191C655.025 342.579 655.779 342.75 656.43 342.682C654.649 332.428 655.95 320.015 654.306 307.91C653.45 300.297 651.223 291.621 650.983 286.203C650.846 282.053 646.803 273.549 648.345 271.285C647.215 264.29 645.604 258.117 643.994 252.253C642.179 246.458 640.603 240.971 638.753 235.416C639.335 235.484 639.78 236.479 640.397 236.445C641.288 236.273 639.712 233.838 639.541 232.707C637.999 232.261 640.054 235.142 638.479 234.696C637.177 232.158 635.841 228.112 634.402 223.997C632.86 219.916 631.284 215.766 629.811 212.92C630.565 212.68 631.01 215.115 631.798 214.532C630.839 211.171 628.235 212.886 628.338 209.457C629.057 209.32 629.743 210.245 630.291 211.891C630.668 208.805 626.42 205.204 626.557 203.593C626.077 203.696 625.974 204.073 626.146 204.621C625.323 202.667 623.953 198.655 622.274 195.225C620.561 191.796 618.746 188.847 617.409 188.813C616.724 187.475 617.923 187.407 616.724 185.726C616.039 184.526 615.354 184.732 614.703 185.109C615.217 182.812 608.639 173.244 606.926 170.535C609.256 170.364 611.757 177.599 614.052 177.634C610.284 171.667 605.933 164.74 601.959 162.099C600.828 158.773 598.91 155.652 596.786 152.566C594.628 149.48 592.229 146.428 589.591 143.547C586.988 140.632 584.384 137.717 581.918 134.768C579.382 131.888 577.053 128.939 575.169 125.818C572.976 124.138 569.893 122.457 568.42 119.817C568.934 119.885 569.447 119.92 569.824 119.474C564.035 112.856 558.827 112.307 555.299 105.243C557.046 105.346 556.532 108.02 559.41 109.666C559.444 106.649 555.744 102.945 552.729 100.133C554.134 99.3102 556.943 102.637 558.005 100.99C560.677 106.477 564.309 108.123 569.55 113.233C568.968 113.713 567.597 111.621 567.118 112.478C571.948 116.079 573.182 117.965 577.293 120.64C579.143 125.509 584.521 129.11 589.626 136.243C591.784 137.957 590.688 134.254 593.12 137.306C591.27 138.952 593.291 141.25 595.895 143.959C598.396 146.702 601.479 149.891 601.753 152.943C602.438 153.595 603.089 153.903 603.638 153.458C605.83 157.298 607.749 160.796 609.77 163.951C611.791 167.106 613.675 170.021 615.525 172.867C617.375 175.713 619.157 178.457 620.938 181.268C622.617 184.149 624.227 187.098 625.769 190.287C625.049 190.219 624.33 189.773 623.61 189.704C625.837 192.276 628.167 194.505 630.291 196.597C629.366 197.043 632.586 205.102 634.916 204.656C634.436 207.365 637.622 217.138 640.191 218.407C638.444 221.459 642.316 225.951 642.658 229.895C643.446 231.472 642.966 228.797 644.063 230.203C644.337 233.015 644.748 235.176 646.461 235.93C645.433 237.508 648.242 240.697 646.084 241.76C647.078 242.377 647.763 243.543 646.358 244.092C648.14 245.223 647.489 248.927 649.03 248.927C647.454 252.631 651.942 259.66 651.634 262.575C652.627 264.05 654.066 263.844 654.683 266.622C653.861 272.554 655.368 273.823 657.8 281.024C657.663 283.562 657.047 277.938 656.156 278.967C659.959 296.079 660.13 315.968 665.303 332.531C667.016 332.017 665.577 329.274 666.948 329.376C667.701 332.84 667.256 333.56 668.147 336.406C667.222 336.852 667.564 334.897 666.948 334.863C666.399 335.378 666.16 336.544 666.091 338.018C666.297 339.767 666.742 337.058 667.324 338.807C666.502 340.281 666.982 341.962 667.667 342.75C667.667 345.768 667.324 343.025 666.399 343.539C666.297 345.734 667.359 345.802 668.386 345.94C668.558 347.62 667.735 347.414 667.085 347.483C667.77 352.421 667.735 358.113 667.393 363.874C666.571 370.184 665.851 376.014 665.269 381.226ZM561.088 109.323C560.574 108.192 559.718 106.066 558.313 106.717C558.485 107.232 560.3 109.906 561.088 109.323ZM634.128 207.262C632.62 205.102 630.736 202.358 630.119 201.501C630.531 202.427 629.777 202.461 630.017 203.25C630.942 203.593 631.832 205.033 632.689 207.09C633.203 206.816 633.648 207.022 634.128 207.262ZM649.51 272.314C647.831 271.457 648.722 278.384 650.092 277.63C650.675 276.498 648.996 274.406 649.51 272.314ZM507.713 96.2582C507.199 95.1608 503.568 92.4517 502.849 93.5148C503.705 94.132 506.035 96.9097 507.713 96.2582ZM482.739 170.569C482.054 170.055 481.06 167.414 480.101 168.889C480.272 169.746 482.019 171.427 482.739 170.569ZM272.939 183.566C273.316 183.292 273.966 183.086 273.829 182.64C272.733 183.6 272.185 182.846 271.157 183.6C271.945 184.458 270.849 184.698 271.226 185.452C271.705 185.624 273.898 185.041 273.692 184.115C273.384 184.183 273.11 184.046 272.939 183.566ZM284.039 163.197C282.737 163.677 281.606 164.191 281.503 165.117C281.846 165.083 282.086 165.254 282.223 165.7C282.942 164.945 284.278 164.397 284.039 163.197ZM303.943 144.987C303.737 142.93 300.106 144.987 299.866 145.982C302.093 145.502 301.99 145.056 303.943 144.987ZM354.543 180.926C355.057 179.142 350.5 180.24 351.939 180.891C352.487 180.445 353.96 180.72 354.543 180.926ZM362.217 182.229C363.313 182.777 361.12 182.503 361.395 183.36C362.662 183.12 363.621 182.469 365.471 182.983C365.917 181.611 362.525 181.749 362.217 182.229ZM468.419 288.809C468.042 287.986 468.727 286.065 467.322 285.825C467.459 286.511 467.288 288.603 468.419 288.809ZM472.735 301.394C471.502 301.325 472.495 298.445 470.885 298.925C470.954 300.022 470.782 301.394 471.228 302.08C470.817 301.291 472.906 302.491 472.735 301.394ZM418.709 426.903C418.469 426.972 418.23 426.869 417.99 426.458C417.99 428.069 416.208 426.526 416.345 427.692C416.654 427.521 416.996 427.383 417.305 428.001C417.784 426.595 418.709 428.001 418.709 426.903ZM421.313 418.193C420.696 418.056 420.182 418.502 420.251 419.153C421.347 420.662 422.272 419.188 421.313 418.193ZM387.431 428.412C388.151 428.892 388.801 427.966 388.87 427.212C388.493 427.658 387.157 427.486 387.431 428.412ZM377.462 440.037C378.181 439.489 378.284 440.963 379.038 440.415C378.798 439.729 378.729 439.18 378.798 438.768C378.113 439.009 377.188 439.043 377.462 440.037ZM258.824 351.221C258.31 350.638 260.057 350.603 259.818 350.089C258.721 350.432 259.852 348.889 258.756 349.232C258.927 350.055 257.077 351.083 258.824 351.221ZM153.993 264.53C154.232 263.947 154.472 263.433 155.055 263.844C155.26 262.918 155.329 262.198 154.918 261.684C154.472 261.889 153.17 264.05 153.993 264.53ZM44.2279 361.028C44.6733 362.537 44.3307 365.966 45.2899 366.172C44.639 363.36 46.5918 361.028 44.2279 361.028ZM47.9964 337.641C47.3455 337.607 48.6815 333.217 46.6603 334.006C46.4547 336.063 47.3455 339.87 47.9964 337.641ZM52.45 363.669C52.8269 364.903 52.4843 367.989 53.4092 367.955C53.8204 366.926 53.5463 363.531 52.45 363.669ZM56.5268 420.937C56.1499 419.702 55.7046 418.776 55.1907 418.227C53.7518 417.747 54.5055 421.794 55.6018 422.034C55.3962 421.177 55.9444 421.039 56.5268 420.937ZM433.817 648.225C433.612 647.917 433.098 647.848 432.55 647.848C431.625 648.294 430.563 648.671 429.432 648.98C430.871 648.877 432.516 648.705 433.817 648.225ZM434.194 647.265L434.365 646.716L433.543 647.299L434.194 647.265ZM648.311 438.288C649.544 439.077 650.572 438.357 651.463 437.054C651.6 436.471 651.702 435.854 651.805 435.271L652.182 435.957C652.525 435.339 652.867 434.688 653.21 434.002C651.326 433.933 649.989 437.157 648.311 438.288ZM648.551 446.141C648.105 445.936 647.626 446.038 646.906 446.999C646.118 449.228 646.632 449.125 647.283 449.193C647.728 448.165 648.174 447.17 648.551 446.141ZM646.324 445.113C647.694 446.587 650.264 439.591 648.208 439.934C646.803 441.238 647.626 442.575 646.324 445.113ZM634.402 484.171C635.841 482.08 637.04 481.599 636.937 479.165C635.464 481.222 634.299 481.702 634.402 484.171ZM519.224 594.626C519.43 594.386 519.67 594.112 519.944 593.803L518.984 594.421L519.224 594.626ZM253.994 403.413L254.782 402.83C254.165 402.042 253.822 400.738 253.994 399.675C252.623 400.498 252.829 400.567 251.87 400.944C253.034 401.561 253.548 402.487 253.994 403.413ZM534.88 239.942C533.339 238.742 531.831 237.439 530.495 239.154C532.174 240.423 531.352 239.771 531.318 241.588C533.476 242.994 534.298 246.115 535.292 249.304C536.251 252.493 537.107 255.82 539.814 257.774C539.471 256.986 539.608 256.437 539.985 256.06C540.841 259.112 542.794 257.191 544.884 259.112C545.055 258.7 544.507 257.911 544.267 257.26C542.794 256.643 541.115 256.403 539.574 255.065C540.773 253.076 538.306 250.059 539.094 248.618C539.642 249.51 540.499 249.098 541.047 250.024C541.013 251.019 540.19 251.533 540.328 252.596C541.321 252.528 542.143 253.248 543 253.728C542.863 254.379 541.664 254.448 542.452 255.648C543.068 255.374 543.24 254.894 543.582 254.757C540.841 249.133 538.169 243.543 535.394 238.091C535.257 238.296 534.983 238.399 534.264 238.434C534.504 238.914 534.709 239.428 534.88 239.942ZM552.284 291.449C552.25 290.832 552.935 290.866 553.38 290.695C551.633 286.683 550.605 281.71 549.543 276.669C548.515 276.978 547.556 277.081 546.665 276.978C546.802 278.418 547.351 278.795 547.864 279.173C547.864 278.624 547.762 278.041 547.488 277.321C548.344 277.149 548.276 279.104 548.652 279.996L548.687 280.099L548.721 280.133L548.892 280.579L548.31 280.476L548.104 280.647L548.207 281.264C548.447 282.842 549.063 279.687 549.509 281.436C549.338 284.145 548.481 287.54 550.913 289.015C549.886 289.426 549.714 290.523 550.297 292.307C551.359 291.484 551.736 291.689 552.489 292.89C551.941 294.193 552.421 297.519 552.832 300.811C553.277 304.103 553.962 307.292 554.511 308.252C554.853 309.453 552.626 308.184 553.483 309.933C554.511 312.367 556.977 315.797 555.367 317.511C555.333 316.243 555.23 315.008 554.339 315.008C554.237 317.1 554.99 317.889 555.162 319.603C555.984 319.123 556.874 319.569 557.217 320.22C556.635 317.854 557.388 315.179 555.504 313.876C556.84 312.642 554.956 310.619 556.395 310.139C556.155 309.11 555.161 309.247 554.545 308.801C554.682 307.875 555.299 304.103 554.819 301.977C554.168 301.428 553.551 300.777 553.277 299.577L554.065 299.988C555.059 297.382 553.072 294.364 554.545 293.061C554.031 292.204 553.723 290.695 552.284 291.449ZM561.979 359.073C562.253 356.467 562.972 353.347 561.02 353.107C560.677 355.096 559.958 358.456 561.979 359.073ZM563.658 362.503C562.527 368.744 565.542 360.617 563.486 360.308C563.349 361.268 563.384 361.988 563.658 362.503ZM638.342 438.288C637.622 441.409 636.526 442.129 636.56 444.152C637.485 443.295 639.506 438.734 638.342 438.288ZM637.793 451.217C637.04 453 636.834 454.303 637.108 455.126C638.17 454.303 638.992 451.457 637.793 451.217ZM642.213 413.255C642.281 412.124 643.72 409.586 642.795 409.517C642.487 410.375 642.213 409.86 642.007 409.346C641.219 411.541 641.699 412.398 642.213 413.255ZM642.692 386.576C643.412 386.644 643.926 386.919 644.2 387.57C644.234 385.787 644.234 384.072 643.206 383.661L642.692 386.576ZM641.219 281.71C641.082 278.041 639.78 275.503 639.061 272.417C639.404 274.886 639.369 280.887 641.219 281.71ZM640.705 423.371C640.911 422.891 641.117 422.377 641.288 421.862C641.048 421.828 640.74 422.103 640.363 422.926L640.705 423.371ZM392.981 636.772C392.022 637.012 391.097 637.252 390.24 637.56L390.617 637.08C389.932 637.183 389.213 637.252 388.562 637.355C387.5 638.109 385.821 638.829 387.431 639.206L387.089 639.378C390.206 639.172 393.221 639.035 396.236 638.521C397.64 637.835 399.216 637.149 401.443 636.394C399.593 635.88 396.818 636.154 393.735 636.669L392.981 636.772ZM345.43 649.563L345.704 649.734C346.526 649.7 347.143 649.665 347.623 649.631L347.314 648.911C346.561 649.254 346.047 649.46 345.43 649.563ZM435.359 621.82L435.153 621.58C433.612 621.923 433.612 622.266 433.954 622.575C434.366 622.335 434.845 622.095 435.359 621.82ZM432.036 621.717L431.933 621.786H431.899C429.021 622.952 427.959 622.575 427.274 623.946C428.816 623.192 433.098 623.02 432.036 621.717ZM441.526 619.454C443.752 618.528 447.829 617.877 447.555 616.505C447.11 616.368 446.699 616.436 446.253 616.573L445.945 616.711V616.676C444.54 617.225 443.17 618.494 442.348 617.431C443.718 616.814 444.986 616.231 446.288 615.648C446.288 615.305 446.185 614.927 445.911 614.516C444.335 615.545 442.725 616.436 440.84 617.054L440.806 617.602C441.217 617.499 441.526 617.499 441.594 617.774C441.251 617.945 441.012 618.048 440.703 618.185C440.635 618.631 440.738 619.077 441.526 619.454ZM451.461 613.384C450.501 613.316 449.337 613.487 447.452 614.413L447.692 615.03C449.028 614.447 450.227 613.933 451.461 613.384ZM422.855 624.735C424.499 624.015 426.041 623.26 425.972 622.163L423.129 622.952C423.368 623.638 423.3 624.221 422.855 624.735ZM379.826 640.167C381.95 638.966 384.553 640.167 384.999 638.692C383.354 639.206 379.004 638.726 379.826 640.167ZM389.281 636.532L389.726 636.497L389.281 636.463V636.532ZM405.109 632.314L405.28 632.348L405.143 632.142L405.109 632.314ZM542.965 261.478C542.691 260.929 542.554 260.072 542.075 260.175C541.869 261.066 540.773 261.409 541.218 262.678C542.177 262.541 541.732 261.512 542.965 261.478ZM541.903 258.597C540.978 259.077 539.54 258.46 539.403 259.455L539.711 260.209C540.602 260.449 542.383 259.832 541.903 258.597ZM245.566 639.515C244.264 638.726 243.031 638.075 242.174 638.383C243.339 638.795 244.47 639.172 245.566 639.515ZM246.08 635.228L246.148 634.988C245.772 634.577 245.395 634.131 244.812 633.754C243.613 633.445 242.414 633.171 242.346 634.028L246.08 635.228ZM583.185 537.941L582.568 538.216L582.637 538.559C583.767 538.147 586.748 534.958 585.823 534.204C585.206 534.821 584.795 534.444 584.384 534.032C583.322 535.541 582.603 537.153 583.185 537.941ZM557.388 332.12C557.457 330.508 557.525 328.896 557.628 327.285C557.354 326.119 557.011 327.936 556.361 326.805C556.326 324.336 555.196 321.592 556.909 320.735C556.84 320.255 556.669 319.878 556.121 320.083L555.299 320.152C554.579 323.89 557.388 327.49 556.498 333.011C556.909 332.874 557.183 332.531 557.388 332.12ZM549.44 276.086C548.207 270.222 546.905 264.29 544.37 259.558C544.164 259.489 544.027 259.523 543.788 260.106C544.576 261.615 544.302 262.472 544.61 263.638C545.535 264.53 545.329 262.678 545.946 263.707C545.535 264.118 544.747 266.176 544.336 265.353C543.89 264.084 543.548 262.438 542.554 262.747C542.452 263.981 542.554 265.353 542.623 266.69L543.102 267.479C544.062 266.45 545.329 266.999 546.186 266.896C546.494 269.434 545.535 269.914 547.351 271.937C546.357 271.251 546.357 272.177 545.398 272.554C545.501 271.594 546.117 270.977 545.295 269.399C543.993 270.634 544.473 271.868 545.398 272.554V272.589C546.186 273.206 547.351 273.412 548.036 272.863C548.413 274.44 546.871 274.68 547.899 276.669C548.276 276.669 548.892 276.258 549.44 276.086ZM450.57 406.534L450.399 406.774L450.433 406.842L450.57 406.534ZM432.173 422.103C431.351 421.965 430.46 423.131 431.419 424.023C432.002 423.406 432.858 422.857 432.173 422.103ZM283.011 421.52L282.394 421.108L283.114 420.697C283.148 420.422 283.148 420.114 283.251 419.771C282.737 419.736 282.463 420.388 281.949 420.799C281.743 419.668 281.538 420.079 280.407 419.256C281.469 417.233 278.831 417.816 279.277 415.861L278.591 415.896C277.701 416.856 278.42 417.199 278.454 417.816C278.215 417.507 277.906 417.199 277.564 416.89C276.57 417.507 275.508 417.542 275.131 417.439C274.138 420.285 277.358 418.193 278.557 418.433C277.906 421.622 281.298 422.411 283.011 422.068V421.52ZM275.816 415.038L274.891 415.107C274.206 416.993 276.159 416.444 277.255 416.616L277.05 416.444C276.673 415.999 276.228 415.518 275.816 415.038ZM277.221 421.554C278.352 419.702 275.782 419.119 274.789 419.222C273.829 420.937 276.639 420.148 277.221 421.554ZM267.629 404.854C266.669 406.157 267.492 406.945 268.759 407.563L269.033 407.7L269.684 407.974C269.855 406.362 269.273 405.402 267.629 404.854ZM176.261 594.044C177.665 594.626 179.618 595.69 181.776 596.924C182.873 597.027 184.414 597.919 185.442 597.816L185.408 597.507C181.331 595.209 177.802 593.563 176.261 594.044ZM253.891 637.938C253.309 637.835 252.658 637.732 252.007 637.663C250.157 636.669 255.124 638.006 256.015 637.938L256.118 637.32C254.713 636.875 253.206 636.36 251.664 635.709C249.746 638.486 244.881 635.366 242.62 635.846C247.485 639.138 250.671 638.863 253.891 637.938ZM254.679 638.075C256.392 639.446 259.475 640.612 262.181 640.852C262.079 640.304 263.072 639.789 262.353 639.103C261.942 638.966 261.496 638.863 261.051 638.726C259.372 639.378 257.42 638.658 254.679 638.075ZM264.066 640.887C264.511 640.852 264.922 640.749 265.299 640.612L265.094 640.407C264.443 640.269 264.237 640.544 264.066 640.887ZM266.361 641.47H266.635L266.395 641.332L266.361 641.47ZM342.861 650.351C344.265 650.214 345.738 650.077 347.28 650.146C345.636 650.146 343.614 649.665 342.004 649.528C342.038 649.665 342.655 649.974 342.861 650.351ZM520.971 600.079L520.732 599.702C520.423 599.942 520.046 600.148 519.704 600.388C520.081 600.353 520.492 600.25 520.971 600.079ZM522.273 593.735L521.554 592.74L520.012 593.735C519.841 594.078 519.944 594.421 519.875 594.764C520.56 594.661 521.451 594.146 522.273 593.735ZM500.964 610.504L501.307 610.161C500.074 610.127 497.367 611.19 496.716 612.356C498.669 611.533 499.868 611.018 500.964 610.504ZM577.978 554.607C577.601 554.779 577.258 554.985 576.984 555.156L576.916 555.293C577.293 555.053 577.635 554.848 577.978 554.607ZM577.841 551.898L576.916 551.075C576.265 552.344 574.038 554.127 575.134 554.745L577.841 551.898ZM580.787 539.313C579.28 540.411 577.567 541.988 576.094 543.6L576.916 543.84C578.526 541.508 580.924 540.479 580.787 539.313ZM633.648 468.054C635.053 464.762 634.607 465.105 636.217 462.327C633.956 461.847 634.025 468.226 632.723 465.105C631.182 467.643 632.483 468.98 633.648 468.054ZM640.534 440.655C641.322 437.98 643.994 434.756 642.658 433.213C640.979 437.328 641.596 433.247 641.322 431.979C640.637 436.368 640.157 437.774 640.534 440.655ZM639.678 432.87L639.643 433.076H639.678V432.87ZM644.508 406.019C644.234 405.779 643.72 405.814 643.857 405.094C644.851 405.094 644.44 402.35 644.131 402.042C643.926 404.373 642.966 404.065 642.727 406.362C643.72 406.705 643.686 408.077 644.508 406.019ZM645.365 377.934C645.193 381.192 644.337 381.946 645.33 383.215C645.33 381.501 647.043 377.557 645.365 377.934ZM648.208 318.746C648.311 321.798 649.51 325.707 648.516 328.348C650.914 326.496 648.825 320.186 648.208 318.746ZM647.694 310.584C648.585 313.705 647.386 316.345 648.996 317.923C648.105 316.585 649.784 311.099 647.694 310.584ZM646.838 326.187C647.215 329.479 646.05 328.176 645.639 326.976C645.536 327.97 645.091 328.382 645.296 329.925C647.831 329.822 645.228 335.755 647.317 337.229C647.18 333.389 647.626 328.725 646.838 326.187ZM645.33 318.197C646.735 316.963 645.673 320.666 646.632 320.323C647.078 319.363 647.249 314.459 646.29 313.705C646.084 315.282 645.878 316.997 645.33 318.197ZM645.056 322.621C644.953 324.918 645.673 325.604 646.427 326.222C647.043 325.021 646.118 322.861 645.056 322.621ZM643.72 368.058C645.502 367.166 645.741 369.738 647.386 368.401C647.489 366 648.688 362.023 647.317 361.68C645.947 363.189 647.728 366.343 645.913 366.789C645.947 362.331 646.118 358.216 646.29 354.478C646.427 350.775 646.701 347.448 646.324 344.602C645.33 348.752 644.851 352.352 644.679 356.056C644.508 359.794 644.371 363.6 643.72 368.058ZM642.487 286.683C642.555 289.255 641.802 290.729 643.309 292.512C643.378 291.415 642.316 288.809 643.206 288.809C643.583 289.838 643.241 292.65 644.097 292.409C644.44 289.94 643.549 288.089 642.487 286.683ZM642.418 279.207C643.001 277.492 641.836 275.195 640.774 275.023C640.363 276.361 641.665 278.212 642.418 279.207ZM640.191 269.845C639.198 267.685 640.397 267.925 640.329 266.759C639.472 266.759 639.095 265.01 638.204 265.01C638.787 267.033 639.027 270.017 640.191 269.845ZM567.255 321.455C567.495 324.918 568.557 327.25 568.42 331.228C570.03 330.337 569.242 332.634 570.03 332.84C569.379 327.97 569.139 325.776 567.255 321.455ZM560.472 272.931C561.054 274.475 560.3 276.429 561.911 276.498C561.876 275.298 561.91 272.829 560.472 272.931ZM547.351 260.381C546.802 259.146 546.151 258.392 545.432 257.877C546.871 262.198 548.104 266.416 548.961 270.325C549.714 271.251 550.708 268.748 551.599 270.6C550.537 271.903 550.811 273.755 551.564 274.989C550.331 275.606 551.153 277.732 552.215 280.236C552.798 280.133 553.38 280.03 553.243 279.413C552.695 282.533 554.134 286.58 556.463 289.46L555.264 289.735C556.772 293.507 557.936 298.479 557.148 302.56C557.388 302.663 557.662 302.869 557.971 303.246C558.416 302.869 558.382 302.491 559.581 302.32C559.273 302.903 558.827 303.383 558.416 303.863L558.553 304.069C558.656 304.617 556.943 305.372 558.348 305.681C558.313 306.298 558.005 305.886 557.525 305.818L557.662 306.675C558.005 307.224 558.074 308.252 558.69 308.287C558.827 308.733 558.587 308.801 558.348 308.87L558.039 309.144C558.793 314.185 559.375 319.26 559.135 324.576C559.512 324.987 559.821 325.467 559.615 326.667L559.033 326.29C558.964 327.353 558.827 328.451 558.656 329.548L559.307 329.308C558.519 337.744 558.724 342.579 560.335 350.398C560.574 346.934 561.088 344.739 562.013 343.573C561.945 347.14 560.78 349.094 560.609 352.524C562.013 353.45 560.985 350.74 561.945 351.015C561.534 352.764 562.493 353.004 563.452 353.278C564.206 352.832 564.925 352.387 564.857 350.672C562.39 349.78 564.72 343.848 564.137 342.545C564.754 343.779 564.822 345.734 564.617 347.963C565.987 346.488 566.809 344.671 567.221 342.682C567.597 340.693 567.529 338.532 567.323 336.406C567.049 332.154 565.919 328.039 566.159 325.296C566.124 325.81 566.604 326.29 566.604 326.359C566.501 322.518 566.638 319.912 565.131 319.946C565.473 320.118 565.336 320.769 565.131 321.455V321.558C565.062 323.478 564.994 325.467 565.028 327.49C563.897 325.639 563.418 323.787 563.315 321.901C563.212 320.838 563.247 319.775 563.281 318.677C563.11 318.094 562.938 317.34 562.801 316.345C563.521 314.356 564.069 310.824 563.829 307.498C563.521 304.172 562.63 301.051 560.883 299.919C561.294 297.622 560.335 291.278 558.073 289.083C559.204 285.071 553.86 279.001 555.47 274.92C555.23 273.72 554.168 274.68 553.825 273.72C555.127 272.76 552.592 270.12 551.941 268.782C552.695 268.371 552.318 267.17 552.489 266.382C549.612 264.461 550.639 259.935 547.419 256.951C547.556 258.186 548.173 259.763 547.351 260.381ZM544.678 251.293L545.466 253.248L546.597 252.768C546.22 251.43 545.638 250.71 544.678 251.293ZM522.102 213.64C527.686 221.219 533.167 229.758 537.587 238.708C539.951 243.475 541.972 248.31 543.753 253.076L544.336 252.562C543.171 250.504 543.719 247.932 541.903 246.767C542.691 246.561 542.349 245.772 542.589 245.292C541.835 243.132 540.499 241.005 538.957 238.742C537.347 236.513 535.497 234.216 533.921 231.507C532.003 228.215 530.187 224.168 528.268 220.499C526.453 217.584 524.5 215.012 522.102 213.64ZM505.212 194.78C508.741 198.277 510.66 202.495 515.01 205.41L514.017 206.165C516.004 209.011 518.162 211.891 519.944 214.978C521.554 217.995 523.095 221.013 524.055 224.237L524.26 224.648C526.007 224.682 525.939 226.843 525.631 227.94C526.59 227.906 527.206 230.341 528.234 229.963C528.131 229.586 527.72 229.072 528.063 228.866C528.885 229.483 527.892 230.958 529.125 230.649C528.988 230.032 528.919 229.415 529.056 228.9C530.29 230.203 528.851 232.192 530.118 232.432C529.947 231.884 530.118 230.992 530.598 231.575C530.324 234.456 533.647 236.65 532.996 237.885C533.853 238.811 534.298 237.611 534.812 236.993C530.667 228.832 526.316 220.91 521.417 213.332C521.108 213.195 520.8 213.057 520.458 212.954C520.252 211.617 519.019 211.24 519.258 210.623L519.704 210.76C519.327 210.211 518.984 209.662 518.607 209.114C519.464 210.177 520.286 211.377 521.143 212.509C521.417 212.749 521.725 212.817 522.068 212.406C520.732 209.388 517.888 208.291 515.867 205.993C512.201 201.912 510.009 195.465 505.212 194.78ZM494.661 183.532C496.134 184.938 498.018 187.338 500.039 189.43C502.061 191.556 504.082 193.545 506.137 193.957C502.198 190.63 499.251 183.806 494.661 183.532ZM463.657 248.721C461.978 247.384 462.046 245.635 459.957 245.772C460.059 247.521 462.286 248.584 463.657 248.721ZM474.688 298.925C473.763 298.513 474.14 297.485 474.071 296.73C471.639 297.176 474.448 299.782 474.688 298.925ZM475.168 285.654C475.442 286.408 474.825 286.82 475.442 287.677C477.223 287.334 476.127 285.585 475.168 285.654ZM479.176 318.334C479.621 316.208 479.073 314.699 478.456 313.122C478.045 314.974 478.114 316.723 479.176 318.334ZM479.039 339.836C478.902 339.218 479.724 337.881 478.319 338.155C477.634 338.601 477.6 339.973 479.039 339.836ZM468.042 381.843C468.624 379.992 468.83 379.512 470.371 377.866C469.789 377.043 469.515 377.831 468.932 377.008C468.59 378.62 466.945 380.643 468.042 381.843ZM467.048 384.21C467.459 384.141 468.967 382.564 467.459 382.289C466.603 382.495 466.432 383.661 467.048 384.21ZM455.058 397.995L455.811 397.789L455.914 397.652L456.12 397.138C455.811 397.446 455.161 397.652 455.058 397.995ZM446.767 409.517C447.178 408.729 447.692 407.974 448.24 407.22L447.898 406.945C447.007 407.048 446.048 408.557 446.767 409.517ZM442.93 412.844L443.376 412.912C443.889 412.535 444.026 412.089 444.54 411.712L444.677 411.232C443.752 410.786 442.553 411.986 442.93 412.844ZM431.385 419.976C431.728 419.771 433.303 419.771 432.755 419.222C432.036 418.948 430.46 418.57 431.385 419.976ZM430.289 414.661C430.974 414.352 431.454 413.838 431.351 412.844C430.905 413.872 429.364 413.324 430.289 414.661ZM429.124 423.371C429.809 424.16 428.61 424.606 429.295 425.395C429.604 425.223 429.98 425.395 430.323 425.6C431.214 425.257 430.563 424.64 431.179 424.263C430.494 423.131 430.049 424.572 429.398 423.68C429.535 423.543 429.432 423.2 429.124 423.371ZM428.336 416.033C428.987 415.484 429.329 414.901 429.021 414.215C427.959 414.044 427.788 415.21 428.336 416.033ZM425.938 426.218C426.452 426.766 426.966 427.109 427.48 427.041C426.897 426.252 427.754 425.737 426.794 424.88C426.178 425.257 425.972 425.737 425.938 426.218ZM394.043 444.907C394.42 444.838 394.762 444.667 395.071 444.324C394.454 443.467 394.557 444.633 394.043 444.907ZM382.498 447.582C382.635 449.879 385.136 448.679 385.41 447.787C384.382 447.856 383.731 448.302 382.498 447.582ZM375.715 444.05C377.359 444.05 378.421 445.044 379.483 443.741L379.106 442.575C378.01 443.741 376.537 442.712 375.715 444.05ZM376.023 422.754C376.468 423.166 377.222 422.411 377.085 421.485C376.434 421.657 375.989 422 376.023 422.754ZM374.653 419.325C374.995 420.902 376.194 420.422 375.509 419.016L374.653 419.325ZM371.467 422.103C371.706 423.2 371.706 424.057 371.467 424.709C372.46 423.646 375.201 425.223 375.817 422.857C375.235 423.474 374.927 422.514 374.55 422.034C373.865 423.063 372.563 421.828 371.467 422.103ZM368.623 443.707C368.76 445.284 368.931 445.147 368.829 446.176C371.33 444.427 373.728 446.21 375.783 444.461C374.995 444.427 374.721 442.815 373.899 442.815C374.173 443.809 374.755 443.947 374.036 444.461C373.865 443.535 373.591 442.986 373.077 442.986C373.042 444.804 370.165 444.804 368.623 443.707ZM365.951 444.667C366.156 445.421 365.814 445.627 365.951 446.347C366.944 446.004 368.178 445.867 367.869 444.29C367.013 444.29 366.739 445.455 365.951 444.667ZM325.149 417.782C325.971 417.987 326.108 420.114 326.965 418.57C326.211 418.776 326.965 417.199 326.382 417.199C326.245 418.33 325.32 416.65 325.149 417.782ZM313.981 419.496C314.974 419.462 313.946 421.279 314.769 421.417C316.619 420.011 317.304 422.103 318.777 421.76C318.571 420.799 317.783 420.319 317.269 419.633C317.715 419.222 317.989 418.262 317.886 417.679C316.653 417.507 315.933 417.267 314.494 417.953C315.077 418.399 314.015 418.742 313.981 419.496ZM275.885 410.1C275.782 410.958 276.878 411.163 277.564 410.889C277.016 410.752 276.57 409.449 275.885 410.1ZM273.829 410.443C273.316 410.306 272.699 410.82 272.151 410.923L272.185 411.198C272.733 411.198 273.316 411.3 273.864 411.472C273.829 411.163 273.795 410.82 273.829 410.443ZM271.192 402.144H270.917L270.746 402.487C271.123 402.625 271.157 402.453 271.192 402.144ZM279.242 395.252L278.591 394.634C277.29 395.629 278.249 396.486 279.242 395.252ZM272.391 394.052C273.453 394.394 273.59 396.349 274.686 397.001L275.577 396.898C275.474 396.555 275.919 396.109 276.125 395.698C274.891 395.492 275.44 393.811 274.72 392.92C273.829 393.64 273.041 394.017 272.391 394.052ZM270.678 395.869C270.883 396.315 271.02 396.795 271.123 397.275C271.637 397.275 272.151 397.241 272.699 397.206C272.082 396.521 271.466 395.972 270.678 395.869ZM251.013 341.413C253.069 342.476 251.493 343.985 252.418 345.185C253.206 344.568 253.274 343.676 253.72 342.922C254.302 343.128 255.261 342.99 255.775 342.648C255.398 341.447 255.33 340.727 254.062 339.698C253.925 340.384 253.137 339.561 252.418 339.87C252.863 340.727 250.808 340.59 251.013 341.413ZM250.499 398.372C251.253 399.127 251.87 400.156 253.171 399.23C252.76 398.441 251.596 398.715 252.007 397.652C251.424 398.132 251.082 397.927 250.499 398.372ZM234.809 307.498C236.967 307.738 236.385 305.166 235.871 304.275C233.918 304.172 235.837 306.366 234.809 307.498ZM233.13 320.255C231.623 318.369 226.553 318.643 226.929 320.906C228.505 320.495 228.368 321.832 228.882 322.792C231.623 322.93 232 321.283 233.13 320.255ZM227.786 285.105C229.053 285.688 229.602 285.208 230.389 285.105C229.43 284.865 229.739 284.248 228.574 284.076C228.471 284.659 227.923 284.557 227.786 285.105ZM223.024 287.471C224.566 289.495 225.73 288.569 228.779 289.769C229.327 290.661 228.642 291.929 230.595 292.307C231.109 292.067 231.314 291.381 231.794 291.141C229.944 290.798 230.972 289.495 230.903 288.603C228.3 286.888 228.334 286.717 224.908 285.791C224.291 286.305 223.229 286.237 223.024 287.471ZM126.312 531.769C127.613 532.935 129.635 535.953 130.663 535.713C128.641 533.449 128.607 531.357 126.312 531.769ZM118.501 215.869C118.706 217.275 119.323 215.835 120.351 216.761C121.447 214.292 120.214 215.424 119.049 214.738L118.501 215.869ZM107.093 481.394C107.675 482.731 110.005 484.926 109.388 485.68C108.84 486.263 108.223 485.543 107.641 486.023C108.394 486.983 108.6 489.59 109.936 489.521C108.943 488.355 108.84 485.612 110.142 486.846C114.253 493.43 120.693 504.061 127.065 508.862C126.62 508.176 127.1 507.867 127.579 507.524C125.284 504.815 123.331 502.175 121.618 499.671C119.974 497.1 118.466 494.733 117.028 492.47C113.979 488.115 111.341 484.24 107.093 481.394ZM119.837 518.909C121.652 520.178 121.687 523.196 122.989 521.927C122.029 520.315 121.241 519.047 119.837 518.909ZM106.853 484.069C109.182 482.525 102.673 478.753 103.05 475.735C104.797 476.73 105.551 481.977 107.743 480.125C105.208 476.696 106.51 478.616 105.859 476.421C103.495 475.015 103.324 473.712 100.618 469.117C99.1788 469.049 100.995 472.786 99.5557 471.38C99.5899 469.906 97.9798 469.803 98.8705 468.534C99.3158 468.843 100.755 468.637 100.995 467.265C98.6992 465.756 95.9928 459.241 92.978 457.526C93.6289 459.31 95.9585 462.156 95.4789 463.253C94.8965 463.562 94.3826 461.641 93.8002 461.813C93.9715 462.327 94.4169 463.047 94.0743 463.253C92.6354 461.058 93.9715 459.447 92.5669 458.521C93.0123 460.99 93.8345 463.39 94.8622 465.688C95.9585 467.985 97.3288 470.112 98.7334 472.238C100.172 474.295 101.611 476.353 102.982 478.307C104.386 480.296 105.756 482.182 106.853 484.069ZM104.078 499.088C104.215 500.529 105.859 501.317 106.75 500.7C105.825 499.671 104.831 498.265 104.078 499.088ZM109.319 457.801C107.572 457.252 107.504 451.491 105.243 451.765C106.236 453.857 106.681 458.555 108.908 458.795C108.394 457.663 109.662 458.795 109.319 457.801ZM105.482 448.679C105.756 449.399 105.277 449.262 104.763 449.056L106.27 451.971C107.195 451.697 107.572 451.114 107.127 450.051C106.51 450.359 106.065 448.542 105.482 448.679ZM102.159 237.233C102.913 236.102 104.249 235.313 103.907 233.77C102.913 232.295 100.549 237.13 102.159 237.233ZM94.4511 289.46C93.6974 289.22 93.4576 290.043 92.7382 289.838C92.3613 291.621 92.1558 293.232 93.4576 293.13C94.0058 292.444 94.2456 290.969 94.4511 289.46ZM103.53 451.182C104.146 450.805 104.729 450.702 105.277 451.011C103.838 447.616 102.879 444.392 105.619 443.467C104.592 441.066 103.941 442.369 103.221 443.192C103.393 441.992 99.6927 437.397 100.07 435.271C101.611 436.745 101.851 440.312 102.982 439.694C103.461 440.757 103.53 438.186 103.941 437.808C102.707 436.711 100.104 434.482 102.433 433.488C102.228 435.271 104.112 436.128 105.037 437.26C103.393 431.704 102.159 428.824 99.0418 422.96C99.4871 424.4 98.5622 424.777 97.9112 423.406C97.5001 422.24 99.0075 422.48 98.3566 421.142C97.2261 420.285 97.3288 421.862 96.6779 422.514C97.2946 424.777 98.2881 425.257 99.1103 426.458C97.7399 428.069 100.515 431.327 100.412 433.007C97.9112 427.692 96.9863 424.674 95.5131 419.496C94.7594 419.702 94.0743 419.565 93.5604 418.845C94.177 416.959 91.9845 415.45 92.2586 413.735C91.5734 413.941 91.0938 414.284 90.9225 414.901C90.1345 412.192 88.7299 412.089 87.4966 411.198C87.5651 411.712 87.4281 412.055 86.9142 412.089L87.9762 415.244C89.004 416.444 88.6614 414.112 89.3466 415.45C89.6549 416.65 90.2373 416.684 90.5799 417.816L89.0383 418.399C89.8947 420.559 91.1965 420.285 92.1215 422.205C91.4364 422.617 90.991 421.828 90.3401 422.171C92.9437 431.739 101.406 444.255 103.53 451.182ZM90.8197 481.737C95.4446 488.184 96.6437 488.595 101.611 496.345C101.269 496.585 100.892 496.139 100.549 496.208C103.461 499.5 104.489 497.991 103.632 494.905C102.296 493.293 99.5557 488.869 96.9177 485.406C94.2456 481.977 91.9502 479.336 90.8197 481.737ZM88.9355 488.184C87.6336 485.955 91.2308 488.904 89.929 486.675C89.2095 487.018 88.4558 484.72 87.7707 485.44C87.8049 485.955 87.4623 488.252 88.9355 488.184ZM89.7577 494.768C90.8197 494.665 92.0188 496.208 93.0808 496.105C91.7447 492.436 88.2503 491.647 87.4966 488.218C86.3318 489.384 90.2373 493.259 89.7577 494.768ZM81.4328 475.976C82.8717 479.062 85.2013 482.903 87.017 484.994C85.4753 478.89 81.2958 475.495 81.1245 471.346C79.5829 470.489 79.9597 472.889 81.4328 475.976ZM67.3525 448.61C69.5451 452.383 71.4978 456.84 73.3135 460.853C75.2663 464.796 77.082 468.328 78.6579 470.214C78.144 469.014 76.6024 467.128 78.007 467.197C73.6561 460.647 72.3885 451.937 67.3525 448.61ZM68.9284 456.086C67.284 451.937 66.5988 451.114 65.3313 447.102C64.509 447.136 63.8581 445.421 62.8989 446.553C64.7489 448.439 66.2905 451.731 67.8321 455.332C69.3738 458.932 71.0182 462.773 73.4506 465.482C73.9644 463.939 68.9627 451.422 68.9284 456.086ZM63.3785 442.232C62.6248 442.541 62.1452 440.552 61.323 441.478C62.111 443.912 63.0017 445.387 64.2007 444.324C63.0702 441.203 63.0702 439.009 64.3035 437.843C64.7831 439.694 64.7489 440.449 66.0507 441.135C65.6053 439.694 66.0849 438.974 66.1192 437.911C63.8924 434.585 62.1109 433.145 61.1174 428.001C58.9591 431.053 62.2822 436.265 63.3785 442.232ZM61.1174 446.519C61.0489 447.033 61.5971 450.222 62.5906 449.982C62.522 448.748 62.6248 446.484 61.1174 446.519ZM95.0335 504.815C94.4511 502.621 92.053 497.888 89.5864 496.722C90.203 498.025 92.5326 500.186 90.991 500.323C89.8947 498.128 87.942 496.071 85.3726 493.19C86.2976 492.71 87.2225 493.705 86.3318 491.647C84.7559 491.407 85.5096 489.075 84.3106 487.601C83.4541 487.601 84.0022 490.413 82.5634 488.698C82.8374 487.018 82.118 484.754 81.2615 482.422C79.3773 480.331 77.5959 478.033 75.9857 475.598C74.4441 473.164 73.0052 470.626 71.6691 468.157C68.9284 463.287 66.9072 458.589 65.0229 455.4C65.3313 456.223 64.7831 456.429 64.235 456.635C63.173 454.612 62.248 451.079 61.0147 451.457C61.2887 452.897 61.5285 454.303 62.1452 455.949C62.5563 456.841 63.0702 456.258 63.5156 456.978C65.6396 464.248 69.134 471.415 72.6969 478.102C75.8144 483.383 78.9662 488.321 82.118 492.573L81.0217 493.293C86.1948 500.289 87.9762 507.387 94.3141 512.874C94.4169 510.885 92.7039 508.073 90.6142 505.055C88.6271 502.003 86.3661 498.677 85.2013 496.002C87.5994 496.345 89.929 505.261 93.1493 507.079C90.7854 503.512 94.0743 506.187 95.0335 504.815ZM98.7677 508.587C99.5899 507.421 100.583 507.833 101.508 507.456C98.3223 504.164 97.1918 499.911 94.4169 498.848C96.1983 503.101 96.6094 505.021 98.7677 508.587ZM108.052 523.264C105.859 521.207 107.572 520.727 105.38 518.635C104.66 519.012 105.208 519.87 104.592 520.281C105.688 521.07 107.024 523.127 108.052 523.264ZM136.932 549.464C136.555 547.852 136.692 546.515 133.746 544.148C133.163 545.074 132.341 545.246 131.039 543.771C131.793 543.874 132.478 543.668 132.992 542.811C130.56 541.336 128.401 539.69 126.483 536.776C124.462 537.187 129.121 539.553 128.196 540.308C123.742 536.673 124.873 536.295 121.652 532.18C119.631 531.015 122.098 534.581 120.453 533.312C120.693 531.117 117.678 530.089 118.192 528.305C112.814 522.613 112.471 522.167 107.572 516.852C107.949 516.372 108.908 516.097 108.394 515.24C107.469 515.583 105.894 512.017 105.106 513.114C105.756 514.28 106.853 515.652 106.784 516.543C101.851 509.479 98.1168 507.01 99.4529 513.766C100.344 512.085 100.686 512.017 102.605 513.217C101.577 513.903 103.975 517.743 105.037 517.023C105.208 516.303 103.29 514.726 103.804 514.177C106.476 517.949 109.148 521.344 111.786 524.739C114.424 528.1 117.165 531.357 119.734 535.061C122.166 536.227 125.181 539.69 128.23 542.982C131.313 546.206 134.431 549.292 136.932 549.464ZM170.471 590.237C168.004 589.551 166.566 586.808 164.716 587.802C166.531 588.488 169.58 591.369 170.471 590.237ZM178.522 605.566C177.768 605.017 178.111 604.537 178.453 604.091C177.426 603.542 176.055 602.445 175.576 602.788C177.871 603.885 174.582 605.36 177.871 605.154C177.734 605.36 178.179 605.874 178.522 605.566ZM185.1 601.862L182.462 600.25C181.742 601.073 183.318 601.999 184.517 602.925L185.1 601.862ZM190.375 603.405C188.594 602.411 186.538 601.005 185.956 601.896C186.504 602.754 188.114 603.645 189.793 604.503L190.375 603.405ZM206.888 621.169C205.107 621.614 205.209 621.786 205.004 623.466C207.984 624.838 207.607 622.437 206.888 621.169ZM210.691 624.289C209.732 623.878 210.314 623.329 209.56 622.918C209.218 623.295 208.669 622.78 208.121 622.232C207.573 622.883 208.772 623.432 209.046 624.049C207.916 623.603 208.669 624.632 209.457 625.112C209.663 624.598 210.177 624.426 210.691 624.289ZM223.366 633.274C222.887 632.348 221.345 629.536 220.42 629.845C222.51 631.01 219.392 630.359 219.838 631.388C220.694 631.833 221.962 632.211 221.893 632.691C220.763 632.279 219.221 631.388 218.776 631.833C221.14 633.582 220.694 632.382 223.366 633.274ZM267.492 645.928C268.211 645.722 269.17 645.688 268.862 644.625C265.744 644.316 263.963 643.904 262.044 642.464C260.057 642.053 262.935 643.424 261.668 644.076C259.235 642.464 256.392 640.612 254.953 642.43C255.878 642.704 256.837 642.978 257.728 643.253C260.194 643.973 262.593 644.624 264.956 645.31C265.813 645.516 266.669 645.722 267.492 645.928ZM279.927 643.356L279.756 643.321L279.516 643.356H279.927ZM335.427 650.969L335.666 650.831C335.118 650.694 334.502 650.557 333.851 650.42L333.953 650.797C334.433 650.9 334.913 650.934 335.427 650.969ZM331.35 653.163C332.857 652.889 334.502 652.82 336.283 653.3C336.077 652.512 335.461 652.203 334.673 652.134C333.611 652.546 332.515 652.923 331.35 653.163ZM320.627 655.461C321.415 655.358 322.203 655.289 323.025 655.186C321.963 655.118 321.072 655.152 320.627 655.461ZM320.318 655.872C320.661 655.941 320.901 656.044 321.141 656.181C321.106 656.01 320.969 655.804 320.592 655.564L320.318 655.872ZM327.478 657.416C327.102 657.313 326.725 657.175 326.382 657.038C325.903 657.004 325.354 657.004 324.841 656.97L324.738 657.347C325.868 657.45 326.862 657.587 327.41 657.93L327.478 657.416ZM334.467 657.964C334.433 657.69 334.399 657.415 334.159 656.798C333.337 656.661 332.583 656.73 331.487 657.313C332.754 657.518 333.611 657.861 334.467 657.964ZM377.325 650.831C375.509 650.111 374.687 651.449 371.809 651.346C371.09 653.232 378.49 652.546 377.325 650.831ZM384.827 652.82C384.074 651.106 380.614 651.277 378.866 650.248C378.558 652.649 381.676 652.752 384.827 652.82ZM521.896 591.54L521.965 591.952C522.513 591.883 523.198 591.54 523.952 591.06C524.706 590.374 526.076 589.243 525.322 589.037C524.192 589.894 523.027 590.717 521.896 591.54ZM502.609 612.664C504.733 611.19 508.056 609.441 508.056 609.166L507.85 609.132C505.898 609.475 502.54 610.675 502.609 612.664ZM558.142 579.401C557.662 579.092 557.388 578.989 557.251 578.749C556.635 579.264 556.018 579.778 555.401 580.258C555.744 580.19 556.086 580.189 556.292 580.498C556.874 580.327 557.491 579.949 558.142 579.401ZM560.951 576.829C560.609 576.897 560.3 576.897 560.095 576.623C559.238 577.309 559.444 577.72 559.512 578.166C559.958 577.755 560.437 577.309 560.951 576.829ZM565.199 573.057L564.48 573.297C563.726 573.983 562.904 574.668 563.041 575.114C564.822 574.188 564.788 573.845 565.199 573.057ZM584.247 552.276C582.568 553.853 578.457 555.431 579.04 557.248C580.479 555.602 581.781 554.196 581.267 556.048C582.055 554.882 584.864 552.961 584.247 552.276ZM590.277 543.017C589.694 543.428 589.146 543.874 588.735 544.32C589.146 544.286 589.591 544.148 590.277 543.017ZM590.996 536.33C588.358 538.113 585.515 542.64 580.65 547.063C582.055 549.498 578.903 552.036 577.498 554.093C577.806 553.956 578.115 553.99 578.286 554.367C579.999 553.167 581.164 551.967 581.952 550.733L582.089 550.321L582.26 550.218C582.637 549.532 582.945 548.812 583.151 548.092C582.329 548.915 581.438 549.464 581.369 548.675L583.562 546.275L583.699 545.52C586.714 544.32 590.996 539.588 590.996 536.33ZM600.006 523.539C596.272 526.968 593.702 532.009 590.551 534.992L592.161 536.261C593.223 533.175 594.799 532.489 597.539 529.471C596.854 527.311 600.04 525.836 600.006 523.539ZM634.676 466.785C633.511 469.323 630.428 472.238 631.284 473.849C630.017 472.512 628.886 476.593 627.687 477.347C629.092 477.382 628.167 479.096 629.571 479.13C631.832 475.907 632.312 471.449 634.676 466.785ZM633.271 488.081C632.449 486.743 631.49 489.967 630.599 491.236C630.565 490.31 630.257 490.481 629.982 490.515L629.88 490.687L628.989 490.721C628.235 492.059 627.721 493.19 628.304 493.636C628.955 492.847 629.571 492.47 630.154 492.813C631.216 490.961 632.243 488.732 633.271 488.081ZM639.472 478.41C641.802 477.21 640.089 475.255 640.157 474.707L640.842 474.604C640.363 474.467 640.192 474.535 640.157 474.707C639.472 474.878 638.684 475.564 637.862 476.456C637.314 478.376 638.753 476.661 638.753 478.205C637.245 481.908 635.909 484.309 634.813 486.263C635.156 486.126 635.532 486.4 635.875 486.503C636.32 485.029 636.629 483.588 637.348 481.839C638.581 481.085 639.78 480.159 640.979 479.096C641.802 477.176 639.849 479.816 639.472 478.41ZM645.33 461.71L644.44 461.539L644.303 462.019C645.193 462.43 642.247 465.996 644.131 465.551C644.988 463.87 645.296 462.67 645.33 461.71ZM653.176 436.54L652.867 437.191L652.901 437.26L653.176 436.54ZM539.608 255.134V255.1L539.54 255.031L539.608 255.134ZM367.938 422.274H368.006V422.24L367.938 422.274ZM538.82 254.345L539.54 255.031C538.443 252.871 539.368 251.808 538.203 249.613C538.066 250.985 538.649 252.768 538.82 254.345ZM614.497 185.726L613.675 186.241C614.155 186.275 614.395 186.104 614.497 185.726ZM476.058 320.289C474.962 319.809 474.859 318.472 474.756 317.203C474.585 315.934 474.517 314.699 473.694 314.459C472.324 314.768 474.962 315.522 473.009 315.488C473.763 317.1 474.825 318.883 474.003 320.46C475.407 319.74 475.236 320.358 475.373 321.626C476.743 321.695 477.326 318.472 476.367 318.952C476.298 319.432 476.606 320.118 476.058 320.289ZM646.221 209.525C648.037 211.583 647.831 215.835 649.784 218.407C650.366 219.436 650.161 217.927 650.914 217.927C652.833 219.436 651.942 223.962 653.861 223.654C653.313 227.014 657.081 233.05 658.588 236.479C657.732 240.045 660.164 244.538 660.987 249.167C662.494 247.212 660.473 244.435 659.479 239.565C661.398 240.697 660.712 245.395 662.562 248.721C660.61 248.344 664.207 254.345 661.569 253.179C663.419 257.294 663.453 258.906 663.59 263.398C667.393 265.97 667.324 277.218 669.346 280.201C671.367 295.119 673.183 312.093 673.525 329.651C673.833 347.208 672.84 365.452 670.408 382.666L669.174 382.529C669.791 383.078 670.408 388.633 668.935 386.542C670.065 390.108 667.461 397.001 667.085 400.979C666.879 395.903 667.05 389.113 667.872 382.358C668.558 375.568 669.483 368.675 670.647 363.326C669.072 365.486 669.243 355.61 670.647 357.736C669.14 349.232 670.305 342.373 669.106 333.114C669.688 333.972 670.099 333.937 670.339 332.291C668.729 329.788 668.626 325.467 669.277 322.038C669.517 319.878 668.421 320.495 668.352 318.917C667.975 322.964 665.509 333.526 664.036 324.644C665.474 323.375 664.378 327.285 665.337 326.942C667.016 324.678 665.611 319.295 664.241 318.403C663.008 318.506 665.029 324.13 663.179 323.135C662.46 315.968 662.768 313.019 660.849 310.104C661.5 307.498 661.295 303.726 660.747 300.262C660.164 296.833 659.068 293.747 658.212 292.512C658.794 289.735 659.205 289.22 657.766 286.305C658.177 286.888 658.931 286.58 659.205 287.643C659.993 284.179 659.753 282.671 658.52 278.281C659.616 279.036 660.712 280.167 660.952 277.801C660.199 278.11 658.725 275.435 659.685 273.24C657.869 270.805 656.704 268.816 656.19 264.393C657.732 264.599 658.451 267.891 658.28 270.325C659 270.257 658.931 269.194 659.719 269.194C658.246 264.941 657.972 264.393 657.081 259.318C655.539 258.872 657.013 261.855 657.184 263.33C656.019 264.016 656.156 259.592 654.854 260.689C654.991 258.632 657.013 258.7 656.156 255.477C654.101 255.202 655.916 255.614 654.614 251.019C654.409 251.67 654.375 252.596 654.409 253.522C654.032 250.333 652.936 245.155 651.942 240.32C649.544 238.674 651.497 237.439 652.559 240.937C652.833 240.697 652.73 240.045 653.141 239.942C653.004 236.788 651.702 235.69 652.422 233.495C651.291 231.644 650.366 234.147 651.6 236.273C649.75 235.244 650.743 230.135 648.688 231.472C648.482 230.066 649.304 227.083 647.66 225.986C647.146 223.654 648.722 226.397 649.202 225.403C648.311 222.968 646.94 224.237 646.084 221.528C647.215 222.042 648.242 223.516 649.441 223.585C648.585 220.876 647.352 221.287 646.392 218.853C647.146 218.544 646.084 216.658 647.317 216.761C647.146 219.779 648.379 220.224 649.921 222.556C650.572 221.082 647.043 212.646 645.228 211.617C645.228 210.177 643.206 206.988 644.542 206.713C645.741 208.839 644.782 209.148 645.981 211.308C646.838 211.343 646.564 210.451 646.221 209.525ZM667.461 310.276C666.982 307.327 666.879 302.834 666.536 304.035C665.988 305.921 665.646 309.487 667.461 310.276ZM662.288 298.239C662.151 296.182 661.706 294.913 660.644 295.324C660.815 297.348 661.261 298.616 662.288 298.239ZM664.755 307.361C664.447 309.796 663.282 306.675 662.288 307.601C662.494 312.436 663.076 316.208 664.618 317.58C664.823 311.887 664.892 311.03 664.755 307.361ZM664.241 297.176C664.721 300.605 664.412 303.177 663.419 305.955C664.823 307.327 667.153 298.342 664.241 297.176ZM663.522 291.724C663.042 292.992 663.487 297.176 664.961 296.284C664.652 294.296 664.241 292.581 663.522 291.724ZM663.316 290.146C664.789 288.98 663.796 282.259 662.357 280.75C661.946 282.739 663.008 287.06 663.316 290.146ZM660.233 285.894C660.301 288.912 660.37 291.792 661.98 292.718C661.603 289.94 661.398 286.58 660.233 285.894ZM653.552 244.023C653.998 248.035 657.115 248.31 656.704 250.504C656.327 250.71 654.957 247.452 655.3 250.093C656.67 250.402 655.711 252.631 656.293 253.899L657.869 253.454C658.52 248.927 655.505 246.115 653.552 244.023ZM653.313 237.439C653.724 238.536 653.998 240.285 654.614 240.354C654.409 239.119 655.642 239.291 654.477 237.062L653.313 237.439ZM261.907 175.473C263.62 174.444 263.552 174.101 265.368 173.656C264.408 172.112 262.284 174.856 261.907 175.473ZM219.838 58.8454C218.639 60.56 211.205 62.9605 210.794 63.8178C211.616 63.7149 214.459 62.4804 216.789 61.3144C219.187 60.1828 221.071 59.0511 219.838 58.8454ZM288.732 141.935C290.582 140.769 291.575 140.975 293.151 141.49C292.877 140.358 291.473 141.009 291.164 139.946C289.52 140.255 289.383 141.215 288.732 141.935ZM307.163 112.753C308.02 112.204 309.595 111.141 307.369 111.038C307.54 111.724 307.163 112.135 306.546 112.444C306.958 111.107 303.909 111.141 303.703 112.135C305.553 111.587 305.313 113.336 307.163 112.753ZM367.287 84.8389C369.171 82.5756 378.729 84.976 369.856 82.9528C368.794 83.3986 367.424 83.6386 367.287 84.8389ZM371.193 73.1452C372.94 71.6707 375.989 75.0656 377.496 73.7968C375.578 73.1109 373.351 72.4251 371.261 71.9107C371.467 72.6308 370.268 72.9052 371.193 73.1452ZM382.292 2.70908C381.778 1.78319 377.77 2.33187 377.496 1.44027C382.635 0.377214 385.924 3.73785 391.097 4.18365C391.268 3.70356 391.097 3.01771 392.022 3.052C392.775 3.70356 393.221 4.45798 394.249 4.97237C399.73 4.66374 409.871 8.26442 414.495 6.75556C413.296 5.89826 408.637 5.38387 411.583 4.49228C407.609 3.60068 410.898 5.62392 408.877 5.6925C408.774 5.34958 408.295 5.10954 407.335 5.00666C408.774 3.36063 402.094 3.77214 399.456 2.43475C397.4 2.6405 400.758 3.90931 398.428 3.9436C396.818 2.26328 393.461 1.61173 393.598 3.25776C394.112 2.70908 387.123 2.67479 389.692 1.54315C381.093 0.754428 381.984 0 375.167 0C375.783 1.50886 375.201 1.02877 375.852 2.53762C379.072 1.92036 380.168 3.25776 382.292 2.70908ZM381.265 48.9692C378.729 48.8664 373.077 46.6374 373.659 47.7347C375.852 47.9748 379.003 49.9637 381.265 48.9692ZM380.305 77.4318C381.573 77.7061 381.881 78.4605 382.669 78.9406C382.532 77.7747 385.992 79.6607 385.889 78.5291C383.594 78.5634 381.162 76.8145 380.305 77.4318ZM426.178 106.1C427.993 107.3 430.734 108.089 432.241 108.295C429.98 107.094 427.754 106.203 426.178 106.1ZM474.551 64.9837C476.504 65.5324 479.176 67.1441 480.752 67.1441C479.176 66.1153 475.544 64.435 474.551 64.9837ZM504.493 66.4925C503.739 67.7614 500.622 65.258 499.114 65.3266C499.937 66.8355 505.863 68.3443 504.493 66.4925ZM525.254 54.1817C525.631 53.5987 527.275 55.1761 527.755 54.7989C526.556 54.2502 526.247 52.0212 527.926 52.9471C528.782 54.2502 529.81 53.3929 531.934 53.873C528.029 52.5356 522.376 48.592 520.629 49.3122C523.575 49.8951 527.104 53.3586 525.254 54.1817ZM432.276 228.66C432.995 231.541 435.633 230.409 437.243 233.461C438.168 232.467 436.901 231.747 437.414 230.786C433.578 231.472 431.796 226.328 428.37 226.123C429.329 226.911 430.597 229.106 432.276 228.66ZM526.898 94.8179C525.87 95.6409 527.343 96.8411 529.056 98.0414C528.68 96.0524 532.688 100.099 530.941 97.9385C529.468 96.8754 528.68 97.1841 528.885 95.8124C529.193 96.0524 529.742 96.0524 529.125 95.4694C528.543 95.6409 527.96 95.7438 527.241 95.5723C527.344 95.3666 527.446 95.1608 526.898 94.8179ZM543.102 109.564C544.85 110.901 545.912 110.249 547.967 112.821C548.858 112.17 547.556 110.97 546.631 109.906C543.89 108.706 533.99 102.465 534.915 99.9617C534.024 99.9617 532.859 99.3788 532.174 99.9274C535.429 104.008 539.677 110.249 543.925 110.832C543.548 110.387 542.863 109.906 543.102 109.564ZM565.062 88.3367C568.694 92.2803 569.653 93.7891 573.867 96.4982C573.661 95.538 574.346 94.8522 573.216 93.6177C574.072 93.7891 574.381 94.5436 576.402 96.0867C575.785 97.8356 576.47 99.8931 577.327 102.156C579.245 104.111 583.048 103.837 582.911 106.717C584.179 107.129 585.069 106.374 586.063 105.826C587.913 108.398 589.078 106.889 589.694 109.049C590.448 108.535 590.174 107.643 588.906 106.443C589.866 105.654 592.469 110.764 593.36 110.044C594.593 112.135 591.716 110.181 590.859 109.083C590.996 110.078 590.277 110.729 591.27 112.033C592.092 112.753 592.469 111.827 593.017 111.518C594.833 114.09 595.929 117.074 597.916 115.839C599.389 120.228 603.295 123.075 605.282 126.607C606.31 126.95 606.584 126.641 605.727 125.166C607.988 125.887 608.845 129.144 609.599 129.35C610.147 130.139 609.427 130.345 609.153 130.756C610.9 132.608 610.455 133.98 611.962 133.705C611.414 135.66 614.292 139.295 613.949 141.352C613.23 140.049 611.757 135.008 610.318 137.032C609.838 136.243 610.523 136.037 610.832 135.626C609.701 134.597 608.536 133.671 607.235 132.299C607.098 130.893 606.789 129.384 606.31 127.841C604.939 126.264 606.447 129.179 605.042 128.904C604.939 126.264 602.473 127.018 601.993 126.675L602.199 126.024C601.856 126.401 601.856 126.572 601.993 126.675C601.548 129.144 605.522 135.454 609.461 138.712C608.125 139.021 608.502 138.746 607.851 139.981C608.605 136.277 601.719 134.974 601.205 130.002C596.169 126.024 591.202 120.194 586.371 114.262C581.369 108.5 576.505 102.602 571.434 99.2073C572.154 99.0358 572.976 99.2416 573.695 99.0701C572.12 97.1841 571.297 97.3898 569.927 96.0867C570.03 93.069 561.842 88.5767 560.677 86.0734C562.013 87.9595 563.555 88.5081 565.062 88.3367ZM592.058 117.897C592.503 115.77 594.902 121.291 595.381 119.2C594.251 117.691 593.291 116.936 592.435 116.456C592.161 116.868 591.476 117.142 592.058 117.897ZM439.367 233.153C439.984 234.387 438.682 234.01 437.997 234.147C438.99 234.833 439.95 235.793 441.046 235.244C439.95 234.799 439.676 232.055 439.367 233.153ZM557.251 121.051C558.211 122.457 557.902 123.52 557.868 124.618C559.033 126.264 559.444 125.064 560.472 126.092C559.958 126.572 560.129 127.258 560.609 128.013C562.048 125.578 558.245 123.863 558.861 121.497C558.45 121.874 557.697 120.846 557.251 121.051ZM561.979 127.67C562.938 128.561 562.87 129.179 562.116 129.59C563.007 130.482 565.747 131.579 564.788 130.002C564.343 130.242 563.658 129.487 562.973 128.699C563.418 128.287 562.561 126.332 561.979 127.67ZM441.765 244.126C439.984 245.909 445.191 247.075 445.363 246.904C444.163 246.869 443.376 244.503 442.176 244.606L441.868 244.881L441.765 244.126ZM448.412 253.076C447.761 252.219 446.733 250.813 445.534 249.51C444.266 248.275 442.793 247.212 441.526 246.938C442.313 248.344 442.588 248.31 443.547 249.75C441.971 252.082 446.459 255.888 448.137 256.06C446.596 254.277 444.849 251.396 443.992 252.219C444.129 251.087 443.204 249.098 444.266 248.721C445.5 249.75 447.007 253.488 448.412 253.076ZM584.59 151.469L582.329 148.588C581.506 149.411 579.725 147.011 581.061 149.617C582.637 149.377 584.213 154.761 584.864 155.892C584.316 155.241 583.699 154.178 583.254 154.383C584.007 155.378 584.521 156.269 584.658 156.99C585.549 156.681 586.611 157.435 587.57 157.504C588.153 159.15 588.495 160.83 590.14 161.07C589.454 158.464 587.673 155.995 585.412 154.589C585.96 154.246 586.748 155.892 587.262 155.001C585.789 151.88 585.104 154.932 583.802 153.08C584.179 152.257 583.014 150.851 584.59 151.469ZM449.199 256.814C449.542 257.157 449.782 257.843 450.296 257.569C450.364 256.986 450.262 256.403 450.536 255.82C451.221 255.785 451.529 257.157 452.625 255.888C451.94 254.928 450.707 255.888 449.85 255.58C450.364 256.231 449.953 256.814 449.199 256.814ZM457.285 258.94C456.188 258.769 456.908 256.951 455.503 257.02C455.88 257.569 455.88 259.558 457.285 258.94ZM592.127 163.231C591.544 165.631 594.456 167.654 595.587 170.638C596.615 169.746 593.394 165.871 596.477 168.237L594.867 165.768C594.079 166.454 594.593 167.689 593.12 166.111C593.6 165.563 593.223 164.5 592.127 163.231ZM598.978 173.587C599.047 174.959 600.965 175.919 602.062 178.559C601.616 179.177 600.623 178.182 601.034 179.211C603.466 180.308 601.411 175.953 600.794 174.136C600.212 174.307 599.561 173.518 598.978 173.587ZM545.089 215.526C543.068 213.297 546.837 219.367 547.796 218.51C547.042 216.247 545.946 217.07 545.089 215.526ZM546.391 219.367C548.104 221.047 547.762 223.859 549.132 224.305C548.378 222.865 548.07 219.847 546.391 219.367ZM610.763 203.764L611.688 205.719C612.887 206.027 612.613 205.067 614.155 206.096C612.031 202.804 611.448 201.055 608.913 196.529C607.954 196.906 608.776 198.449 608.468 199.238C609.736 198.86 613.161 204.244 612.065 205.513C611.62 204.793 611.243 203.627 610.763 203.764ZM627.961 212.612C625.803 209.182 625.769 206.439 624.227 204.381C624.912 207.331 626.008 210.863 627.961 212.612ZM643.001 204.896C642.761 200.746 645.639 206.13 645.981 203.524C644.611 203.97 643.412 201.124 642.11 200.952C643.857 203.421 641.699 202.804 643.001 204.896ZM626.831 219.676L626.077 219.984C625.803 217.893 624.501 215.012 624.672 213.297C622.754 213.537 626.694 223.276 626.831 219.676ZM644.405 223.962C642.213 221.322 644.714 220.739 644.268 218.956C643.652 218.921 643.138 218.201 642.453 218.853C643.378 220.945 642.761 221.63 642.727 222.968C643.206 222.625 644.816 226.397 644.405 223.962ZM629.982 241.383C631.319 241.28 631.524 240.182 630.565 238.056C630.256 237.13 629.674 237.679 629.297 236.959C628.783 234.559 630.873 234.764 628.989 232.364C629.503 232.124 629.948 232.364 630.393 232.638C630.051 230.786 630.531 226.5 628.509 226.226C629.331 228.455 630.805 231.438 629.126 231.541C628.475 229.826 627.653 229.655 627.893 228.043C626.728 229.209 626.557 231.266 624.946 228.42C625.083 229.963 625.118 231.438 625.255 232.981C627.002 233.53 624.672 230.546 625.666 230.478C626.796 231.849 626.968 231.164 627.824 230.409C627.79 231.335 627.961 232.467 628.646 234.044L627.482 234.49C629.434 238.056 629.4 237.611 629.982 241.383ZM646.838 227.22C645.604 225.197 645.844 224.751 645.673 222.625C644.405 223.174 646.084 228.969 646.221 229.14C646.05 228.146 646.187 227.426 646.838 227.22ZM632.86 246.629C632.552 245.189 631.901 245.395 631.456 244.778C632.072 244.023 633.819 241.657 631.695 240.045C632.312 242.549 629.708 245.909 632.86 246.629ZM459.1 314.185C458.963 315.179 458.21 317.168 459.237 317.854C459.1 316.757 459.614 314.631 459.1 314.185ZM461.087 332.257C461.464 331.194 462.423 330.165 461.019 329.376C461.601 330.508 460.402 331.914 461.087 332.257ZM454.886 359.382L454.749 359.896C456.394 360.514 455.058 361.474 456.36 361.748C456.394 360.754 455.674 360.034 455.366 359.211C455.298 359.348 455.229 359.485 454.886 359.382ZM445.808 377.454C448.617 371.384 450.775 366.412 451.803 359.725C453.482 360.377 451.324 361.783 451.974 362.297C453.002 362.537 452.968 361.645 453.173 360.925C453.448 361.2 454.167 361.645 454.373 361.234C455.777 362.88 452.762 363.12 453.311 365.212C454.236 364.423 455.126 364.526 455.674 362.743C456.12 365.246 455.023 367.098 453.036 368.881C455.023 368.161 452.591 369.635 453.413 370.493C452.797 370.801 453.208 369.635 452.146 370.321L453.002 371.522C450.878 372.036 451.221 374.196 450.604 375.671C448.103 373.853 451.324 371.967 450.707 370.664C448.035 370.561 449.748 374.265 447.624 375.294C447.487 376.425 449.234 375.842 449.679 376.768C448.994 377.351 447.658 378.071 448.72 379.066C447.795 379.374 447.589 377.557 448.343 376.768C447.966 376.631 447.932 376.94 447.761 377.111C447.418 376.94 447.589 376.665 447.589 376.425C446.801 376.494 446.527 377.283 445.808 377.454ZM453.516 367.269C454.304 367.064 454.51 365.76 453.242 365.452C452.934 366.172 452.934 366.823 453.516 367.269ZM470.919 367.921C470.817 367.304 471.879 366.241 470.988 365.966C470.988 366.686 469.344 367.304 470.132 367.681C470.303 367.338 470.611 367.612 470.919 367.921ZM457.148 382.255C457.148 383.558 456.051 384.964 456.257 386.164C457.935 385.513 457.422 383.387 457.148 382.255ZM453.927 385.341C455.948 386.61 455.229 384.21 455.743 383.558C455.16 383.352 454.441 382.838 454.133 383.112C456.325 384.175 454.612 384.621 453.927 385.341ZM440.84 388.256C440.909 389.525 439.367 389.765 439.744 390.794C440.909 390.417 442.245 389.902 441.663 388.428C441.526 388.599 441.251 388.565 440.84 388.256ZM621.966 502.003C623.405 501.043 625.563 501.317 625.015 500.975C625.597 498.848 622.891 500.152 621.966 502.003ZM448.651 399.95C448.994 398.647 449.748 398.578 448.857 397.206C448.651 397.755 448.137 397.515 447.898 398.029C449.234 398.441 447.829 400.293 448.651 399.95ZM439.95 408.557C439.504 406.362 442.005 405.231 441.697 403.482C440.943 405.025 438.716 406.431 439.95 408.557ZM437.175 403.345C436.524 403.31 436.113 403.859 436.832 404.511C437.072 404.271 437.346 404.031 437.826 404.545L437.483 404.991C438.751 406.157 437.928 403.825 437.175 403.345ZM595.724 539.039C593.771 541.542 591.304 542.674 591.407 544.766C592.778 543.874 595.552 541.268 595.073 543.634C595.484 541.576 601.239 537.804 599.698 538.079C598.088 539.245 594.114 542.468 595.724 539.039ZM623.953 571.273C623.85 572.234 623.85 572.165 623.508 575.56C625.803 572.302 627.893 569.113 626.522 567.57C625.871 568.736 623.165 570.828 623.953 571.273ZM422.478 410.855C423.026 410.237 425.013 410.752 424.054 409.312C423.745 410.34 422.032 409.997 422.478 410.855ZM522.958 610.024C521.862 610.915 520.869 610.641 520.937 611.361C523.712 610.504 518.642 613.521 518.882 614.139C520.697 613.556 525.048 610.504 524.123 610.264C521.28 612.15 522.342 611.155 522.958 610.024ZM411.481 648.774C411.549 650.694 408.569 652.992 411.823 653.746C411.412 653.026 412.714 652.752 413.125 652.203C410.59 651.723 410.898 649.323 415.558 648.671C416.037 647.128 412.988 648.637 411.481 648.774ZM397.674 653.06C396.064 653.712 399.49 654.398 399.011 655.735L395.824 656.318L395.448 654.295C393.015 655.941 388.288 656.147 390.309 657.518C389.007 657.038 386.986 657.656 386.369 658.479C392.536 658.17 394.112 656.592 399.182 656.592C399.182 656.078 399.25 655.598 400.621 655.495C398.188 654.775 400.449 652.889 397.674 653.06ZM363.484 676.345C365.094 676.859 369.137 675.899 367.904 678.094C373.967 677.408 365.437 674.836 363.484 676.345ZM321.929 398.715C322.168 398.029 322.374 397.515 322.648 397.206C322.134 397.172 321.723 397.001 322.237 395.835C321.552 395.938 321.826 394.532 321.175 395.869C321.346 396.04 321.038 396.795 321.072 397.138C321.929 396.555 322.168 397.412 321.929 398.715ZM184.654 633.651C185.408 633.754 187.84 633.102 186.299 632.176C184.346 632.759 183.421 631.251 181.845 631.696C183.113 632.382 183.592 632.999 183.695 633.617C181.057 632.897 181.16 632.348 178.522 630.805C178.008 631.388 178.933 632.074 178.488 632.691C176.192 630.736 173.863 631.045 171.978 630.428C174.205 631.559 173.828 632.554 176.055 633.685C178.864 633.377 180.714 635.023 185.785 637.012C185.922 636.154 187.155 636.806 187.84 636.669C185.956 635.64 185.579 634.645 184.654 633.651ZM273.864 381.638C274.891 380.815 275.508 379.134 275.097 379.203C274.994 379.923 273.35 380.918 273.864 381.638ZM274.001 371.522C272.733 372.687 273.487 373.579 273.555 373.956C274.241 372.722 273.932 372.687 274.001 371.522ZM276.741 371.316C277.427 370.699 276.776 368.367 276.844 369.91C276.913 370.253 275.371 371.659 276.741 371.316ZM161.838 247.967C162.523 248.207 162.968 248.584 163.14 249.064C165.058 247.041 165.812 246.424 168.484 246.081C166.703 245.498 168.895 243.166 167.525 242.411C166.257 245.806 166.394 242.171 165.367 243.029C166.154 243.886 164.133 243.955 163.448 243.234C162.318 245.121 162.968 246.081 161.838 247.967ZM542.452 64.8465C545.295 67.0755 546.528 66.5268 548.618 67.4184C550.228 69.0988 550.297 70.5047 551.256 72.0479C552.832 72.6309 554.511 74.0711 556.395 75.7514C558.245 77.5003 560.335 79.455 562.801 80.9639C559.649 78.5634 559.855 76.986 559.135 75.1342C556.224 74.0711 555.264 72.1165 552.661 71.5678C553.174 70.9848 552.695 70.4704 551.633 70.2304C552.352 69.476 552.935 68.7215 551.564 67.5899C549.475 67.4184 546.426 65.2923 544.302 65.1209C543.959 64.195 543.925 63.3377 543.24 62.3432C542.965 62.8233 542.417 62.8576 541.869 62.8919C543.068 63.7149 543.171 64.3321 542.452 64.8465ZM630.051 216.658C629.4 214.875 628.509 215.321 627.79 214.36C628.818 216.109 627.55 216.041 627.516 216.932C628.646 218.716 629.366 223.757 630.805 222.865C629.845 220.224 628.167 217.001 630.051 216.658ZM251.116 650.214C249.129 648.259 245.669 645.825 241.661 643.836C237.618 641.847 232.959 640.441 228.574 640.167C228.265 643.596 224.977 643.802 220.66 642.841C221.619 640.99 216.755 639.721 216.309 638.04C215.932 639.824 213.192 637.938 213.294 638.966C213.089 638.246 212.472 637.526 211.479 636.84C210.931 638.829 206.306 635.983 203.325 635.023C202.777 636.463 203.702 636.497 202.332 637.286C205.346 640.064 212.952 643.63 215.316 645.207C219.255 645.55 223.195 648.054 227.477 650.763C231.76 653.438 236.453 656.147 241.387 657.21C248.101 658.581 252.418 655.838 251.116 650.214ZM263.381 139.912C260.434 141.078 258.619 143.41 258.721 144.336C258.413 144.576 257.831 144.747 258.002 145.125C260.811 143.65 261.085 141.524 263.381 139.912ZM296.372 150.474C297.468 149.857 298.427 149.205 299.112 148.382C297.673 148.828 295.926 149.137 296.372 150.474ZM279.688 84.6331C281.435 83.9816 283.285 83.3643 283.593 82.267L282.394 82.6099C282.291 82.3698 282.189 82.1641 281.675 82.3698C282.497 83.6043 279.619 83.6386 279.688 84.6331ZM291.507 82.8842C289.657 83.2957 288.492 83.9473 288.184 84.9417C290.034 84.4959 291.164 83.8444 291.507 82.8842ZM277.975 37.8586C280.339 37.0356 284.792 36.8298 285.82 35.6296C283.662 36.0411 280.03 36.3497 277.975 37.8586ZM301.373 81.2039C303.634 81.1353 304.183 79.7636 305.656 80.4495C305.587 79.1807 307.643 78.8034 308.362 77.8775C306.923 78.3919 303.771 78.1519 303.497 79.1464C305.656 79.5922 300.825 80.1751 301.373 81.2039ZM310.897 33.0577C310.76 32.2689 307.848 32.4404 305.176 32.8176C302.47 33.2291 300.003 34.0178 300.62 34.0864C305.142 33.332 308.259 33.1605 310.897 33.0577ZM330.87 75.3056C329.671 74.6541 327.341 75.3742 326.519 76.0601C327.787 75.7171 330.665 76.2315 330.87 75.3056ZM436.627 108.295C438.614 109.323 435.428 109.632 438.202 110.695C438.477 109.426 440.189 109.392 439.264 108.02C437.928 107.369 437.312 107.918 436.627 108.295ZM400.895 263.055C400.586 263.638 403.396 264.461 401.82 263.261C401.888 262.952 401.648 261.787 400.895 263.055ZM511.961 184.389L510.523 182.777C509.049 183.566 511.071 185.795 511.961 184.389ZM522.068 195.088C520.218 193.682 520.697 189.773 518.299 190.424C518.505 191.522 520.869 194.882 522.068 195.088ZM667.016 256.574L667.564 258.94C668.352 258.94 668.249 257.809 668.969 257.74C668.558 256.266 668.078 255.134 667.427 254.791C668.112 257.054 667.975 257.5 667.016 256.574ZM652.011 302.56C652.319 301.874 652.319 297.656 651.36 297.313C651.942 299.199 650.64 301.565 652.011 302.56ZM564.274 334.52C565.371 334.349 565.713 333.08 565.953 331.811C564.343 331.811 565.542 327.868 563.795 328.108C564.48 329.479 563.281 332.737 564.274 334.52ZM675.752 366.378C675.718 364.526 677.02 360.102 675.409 360.651C675.341 362.948 674.621 366.172 675.752 366.378ZM468.282 361.268C467.733 361.165 467.425 360.925 467.151 360.685C466.192 361.817 465.233 363.771 466.877 365.075C467.185 362.811 466.637 362.503 468.282 361.268ZM465.095 367.166L465.781 367.681C464.719 369.121 465.13 372.31 466.089 368.092C466.534 368.332 467.733 367.647 466.74 367.304C464.924 367.304 468.282 365.966 465.918 365.452C465.986 366.481 465.061 366.172 465.095 367.166ZM464.239 374.025C464.513 373.202 465.233 372.104 464.136 371.693C463.794 372.619 463.554 373.442 464.239 374.025ZM463.485 376.048C463.862 375.225 464.102 374.471 462.869 374.162C462.184 375.054 462.766 375.568 463.485 376.048ZM462.834 380.163C459.546 379.615 464.787 377.248 462.869 376.494C461.841 378.14 461.601 378.037 460.436 379.512C460.813 380.197 462.149 380.369 462.834 380.163ZM398.257 432.013C399.079 432.013 400.312 431.773 400.073 430.607C399.593 431.156 397.983 431.087 398.257 432.013ZM392.501 434.482C393.392 435.511 393.289 434.002 393.872 433.385C392.81 432.63 392.707 433.419 392.501 434.482ZM390.001 432.939C390.412 434.173 391.097 433.693 391.679 433.968L391.165 432.836C390.72 433.145 390.412 432.664 390.001 432.939ZM385.033 437.74L385.478 438.906C385.752 437.705 387.328 439.111 386.746 437.465C386.061 438.083 385.718 437.122 385.033 437.74ZM149.71 590.203C152.725 592.055 155.329 594.181 156.185 593.461C153.239 592.432 150.875 589.14 148.922 588.591C149.676 589.208 150.361 589.791 149.71 590.203ZM289.04 403.173C288.766 402.625 288.081 401.733 287.088 402.727C287.773 402.556 288.287 403.653 289.04 403.173ZM95.9928 537.804C94.6567 536.158 93.115 533.655 92.5326 535.507C93.8345 536.878 95.0335 537.942 95.9928 537.804ZM51.6278 477.039C48.5103 471.963 47.3797 469.22 44.9816 465.071C45.9751 468.946 47.8593 474.124 50.5315 476.696C50.0862 475.358 51.1139 476.833 51.6278 477.039ZM50.6686 468.534C52.2787 469.666 53.9574 472.203 55.6361 473.095C53.7518 469.94 53.0667 468.191 50.6686 468.534ZM48.2704 465.276C47.9279 464.385 47.2769 463.253 47.6538 462.91C49.2297 463.939 47.7566 466.477 49.9491 467.985C50.9084 467.643 51.3195 466.854 51.1482 465.619C49.7778 463.836 48.4075 462.224 47.0714 459.652C46.0436 460.887 46.1807 460.167 45.1529 461.436C44.7418 460.201 43.7483 459.687 44.0909 461.058C45.5298 461.504 46.8316 464.968 48.2704 465.276ZM38.4382 452.965C37.7873 457.698 38.0271 453.377 39.6373 455.983C40.5965 457.629 40.8021 460.51 42.652 460.853C40.6308 457.698 40.5965 455.709 38.4382 452.965ZM260.811 363.394C260.263 362.983 260.777 361.337 259.304 362.023C260.845 362.263 258.242 364.183 260.811 363.394ZM33.4707 437.5C32.3402 434.036 31.2096 430.95 29.8393 429.304C30.8328 431.841 33.1966 438.391 33.4707 437.5ZM30.1476 417.267C30.73 419.188 31.5522 419.428 31.2439 421.142C33.0253 421.417 31.4837 416.033 30.1476 417.267ZM34.1216 406.98C35.2522 409.449 34.704 410.306 35.766 411.438C35.9031 410.786 35.3549 405.882 34.1216 406.98ZM262.387 344.636C262.764 345.322 263.757 345.322 263.107 346.18C265.436 345.665 263.586 344.499 262.387 344.636ZM74.17 384.793C73.5876 382.084 72.5256 381.123 71.8061 378.997C72.183 381.089 71.6006 383.627 72.9709 385.067L74.17 384.793ZM54.9509 356.776C54.9166 357.359 54.6768 357.667 54.1972 357.599C54.2657 359.245 54.6083 360.274 55.3277 360.377C55.499 359.862 55.9101 356.844 54.9509 356.776ZM52.2102 353.45C52.9639 355.816 52.2787 357.29 53.0324 358.456C53.0667 357.873 53.3065 357.565 53.7861 357.633C53.6148 355.439 53.6491 352.867 52.2102 353.45ZM40.4252 344.842C39.0206 346.111 40.0484 342.305 39.0891 342.648C39.0206 343.505 38.678 343.882 38.3354 344.225C39.4317 347.414 39.466 348.58 40.4595 350.878C40.4937 347.448 40.0484 347.14 40.4252 344.842ZM81.5014 314.596C81.3301 313.225 82.4606 310.104 80.9532 310.653C80.9875 312.916 80.5421 314.288 80.1995 315.865C83.7282 315.762 78.9662 321.592 82.0837 322.449C81.8097 320.941 81.1588 317.58 83.0087 317.923C84.242 320.083 81.8439 324.61 84.105 324.404C83.7624 320.255 83.7624 317.477 84.8587 314.116C82.7689 316.826 83.2828 312.265 81.5014 314.596ZM261.736 324.233C261.77 323.581 264.922 323.753 263.415 322.93C262.387 323.684 260.88 322.484 260.126 322.827C262.079 323.204 259.407 324.198 261.736 324.233ZM253.891 315.625C254.028 317.717 255.467 316.071 256.118 317.34C256.974 316.654 255.946 316.757 255.946 315.934L253.891 315.625ZM261.154 314.185C260.503 313.431 259.578 312.813 258.653 312.127C257.728 312.436 256.597 312.608 254.85 312.265C255.056 313.979 249.951 313.773 251.904 315.282C252.418 313.739 254.919 314.974 256.083 315.042C255.638 314.425 255.57 313.636 255.124 313.019C255.638 313.122 255.707 312.848 256.358 313.019C256.495 314.631 258.995 315.385 259.578 316.723C259.715 315.797 260.332 315.831 259.407 315.145C260.4 315.145 261.188 314.974 261.154 314.185ZM247.382 311.819C249.06 312.265 249.266 311.442 251.082 312.025C251.013 311.476 250.362 311.099 250.122 310.619C249.883 312.196 247.382 310.001 247.382 311.819ZM72.9709 260.655C74.3413 257.5 71.3608 258.666 70.8812 257.294C70.4701 258.563 70.9497 258.906 70.5728 260.106C72.1145 259.866 72.3885 258.529 72.9709 260.655ZM53.6148 245.498C51.8334 244.298 51.388 247.418 51.8334 248.927C52.1417 246.595 53.3065 247.795 53.6148 245.498ZM50.2232 224.717C51.4908 222.693 51.8334 220.567 52.6213 218.201C52.9639 220.362 55.9786 213.537 55.8416 211.994C54.2314 212.714 52.5185 212.714 51.0111 214.326C51.6621 215.183 52.9639 215.492 52.5185 217.344C51.7306 217.893 48.6815 224.648 50.2232 224.717ZM98.2881 224.614C97.5001 224.991 95.2391 227.906 95.89 229.38C96.3696 227.7 98.802 225.745 98.2881 224.614ZM114.321 210.314C113.602 212.509 113.773 214.155 113.293 216.212C114.595 214.189 116.205 211.411 114.321 210.314ZM166.703 235.21C165.915 234.73 165.709 236.685 165.229 237.268L166.326 237.816C166.566 236.856 168.176 235.382 166.703 235.21ZM170.334 233.701C169.991 234.867 169.717 235.999 170.608 236.616C171.088 234.799 172.184 235.862 172.732 234.421C172.424 232.775 171.362 234.387 170.334 233.701ZM274.069 284.865C272.665 285.002 273.316 285.688 273.007 286.683C273.932 287.197 274.549 287.231 274.857 286.82C273.966 286.305 273.932 285.894 273.761 285.414C274.241 285.723 274.515 285.208 274.069 284.865ZM274.994 287.403C277.735 288.466 279.071 285.86 280.304 285.791C277.153 284.762 277.324 287.3 274.994 287.403ZM151.697 200.609C150.327 199.649 149.162 202.324 148.82 203.558C149.745 202.221 150.704 201.912 151.697 200.609ZM272.973 277.355C272.733 276.807 271.637 276.121 270.78 275.503C270.404 276.224 271.26 277.047 272.185 277.87C272.356 277.527 272.596 277.355 272.973 277.355ZM173.794 198.758C176.124 197.352 178.179 196.22 179.687 194.78C177.494 194.54 174.753 195.774 172.253 197.626C169.752 199.478 167.696 202.118 167.182 204.793C169.032 201.912 171.499 200.163 173.794 198.758ZM196.713 195.603C195.514 195.054 197.056 194.059 195.857 193.511C194.898 193.579 192.191 193.202 192.294 195.054C192.91 194.128 193.596 194.059 194.212 194.711C193.287 196.494 191.026 196.597 191.951 198.037C193.561 197.18 195.035 197.18 196.713 195.603ZM265.162 251.087C266.155 249.716 268.828 250.71 268.93 249.03C267.834 249.373 265.333 249.373 265.162 251.087ZM293.871 221.15C293.734 219.504 292.535 219.573 291.507 219.161C291.644 219.779 291.575 220.293 291.712 220.91C292.466 220.945 293.083 221.63 293.871 221.15ZM263.963 137.374C264.751 137.032 265.505 136.62 266.327 136.311C266.635 136.963 266.738 137.512 266.498 138.026C269.581 136.14 264.682 136.311 264.374 134.46C263.141 134.94 263.586 135.831 263.004 136.449C263.552 136.277 263.757 136.826 263.963 137.374ZM82.3921 492.436L82.118 492.607C82.906 493.636 83.6596 494.665 84.4476 495.625C83.7624 494.562 83.0772 493.499 82.3921 492.436ZM273.076 389.834L273.11 389.868H273.144L273.076 389.834ZM74.7181 337.058L74.7524 337.229L74.7867 337.058H74.7181ZM534.024 98.3843C536.045 100.065 537.895 101.265 537.553 100.065C535.497 99.7217 530.118 94.0292 529.193 94.0292C529.639 94.715 531.968 96.7383 534.024 98.3843ZM525.391 198.758C526.727 200.198 525.014 200.712 526.35 202.152C527.206 202.701 528.851 203.661 527.994 201.604C527.446 202.05 526.898 201.878 526.35 201.467C527.72 201.261 526.384 198.517 525.391 198.758ZM657.013 218.03C660.164 222.213 658.554 226.637 660.37 231.472C660.884 231.438 661.432 230.958 661.809 231.849C661.535 232.81 661.055 233.53 661.021 234.696C663.659 239.531 664.755 250.264 668.078 253.762C668.352 252.322 666.81 247.864 668.866 250.161C667.941 246.184 667.564 250.059 666.639 248.241C666.913 248.001 666.913 247.452 666.605 246.561C668.695 247.178 665.474 241.28 665.577 238.331C664.515 236.582 664.823 240.148 663.796 238.056C664.618 235.862 663.796 232.57 662.357 233.393C663.076 233.598 660.13 227.289 662.22 229.106C659.171 220.945 660.233 221.459 657.321 215.286C656.225 216.487 656.43 215.766 655.334 216.967C657.252 219.641 656.533 221.219 657.972 222.899C658.486 222.042 656.293 218.647 657.013 218.03ZM652.73 360.754C651.257 360.617 652.182 356.742 651.463 355.37C650.435 356.776 651.634 362.777 652.73 360.754ZM675.135 367.955C675.889 370.904 674.245 375.568 672.737 374.265C673.422 374.333 672.703 376.528 673.251 376.768C673.251 375.465 675.101 374.196 674.998 376.117C674.176 377.454 675.409 378.037 675.855 380.129C675.409 376.048 676.54 369.224 675.135 367.955ZM394.249 435.476C395.379 435.374 396.715 435.785 396.818 434.173C396.064 435.168 394.249 434.688 394.249 435.476ZM248.375 685.227C247.485 685.535 247.519 685.535 244.298 686.667C248.238 687.353 252.007 687.867 252.795 685.981C251.493 685.878 248.41 684.335 248.375 685.227ZM170.094 610.538C168.827 609.955 168.655 608.926 168.039 609.269C169.991 611.43 165.092 608.138 164.647 608.618C165.949 609.989 170.574 612.63 170.403 611.67C167.456 609.921 168.827 610.469 170.094 610.538ZM96.1298 543.051C96.5409 544.114 97.8427 545.554 97.3631 546.309C94.6224 543.565 92.8067 537.633 92.0873 540.171C93.6632 540.651 94.8965 544.251 94.8622 545.314C96.1641 545.417 102.296 550.424 100.686 548.778C97.6029 546.515 97.8085 543.463 96.1298 543.051ZM82.9745 528.785C83.4541 528.1 84.2763 529.163 84.9272 529.3C84.2763 526.797 86.6059 526.042 89.141 529.986C90.7169 529.746 88.079 527.654 87.2911 526.351C85.5781 527.208 82.255 525.493 82.9745 528.785ZM75.6774 518.052L73.7932 515.412L75.4718 514.211C72.9709 512.737 70.7441 508.519 70.3673 510.919C70.2302 509.548 68.8256 507.97 67.8321 507.764C70.7441 513.217 72.8682 513.937 75.0265 518.532C75.4718 518.292 75.9514 518.155 76.6366 519.355C76.2255 516.886 78.8634 518.121 77.5273 515.686C76.2598 514.52 77.082 517.915 75.6774 518.052ZM41.8298 494.768C42.0354 496.448 44.639 499.671 42.1381 499.5C45.3927 504.712 44.0566 495.899 41.8298 494.768ZM47.3112 455.194C47.5168 456.12 47.6538 457.012 47.5168 457.698C51.7648 465.448 48.1677 456.703 47.3112 455.194ZM44.9816 458.006C45.5298 457.081 44.9131 454.2 46.5918 455.537C45.2214 451.491 43.7483 449.365 42.2752 446.999C41.8641 449.776 40.0141 445.455 40.0826 447.033C40.9734 447.787 42.0011 450.325 41.8641 451.525C43.2002 452.074 42.8918 450.634 43.6798 451.628C42.8233 452.725 43.8511 456.292 44.9816 458.006ZM45.1187 446.038C44.1937 444.838 43.5085 441.615 42.652 440.003C41.727 440.517 41.0076 439.351 40.3224 438.357C41.0419 437.843 39.2947 434.996 39.8086 434.311C39.1919 433.625 38.3012 434.585 37.8901 432.459C36.8281 429.167 35.8003 426.08 34.9438 423.131C34.1559 420.182 33.4022 417.37 32.6485 414.695C31.1754 409.346 30.1134 404.408 29.1199 399.573C28.606 397.138 28.1264 394.772 27.6467 392.337C27.2356 389.902 26.8245 387.467 26.4134 384.93C26.0023 382.392 25.5912 379.786 25.1459 377.077C24.8033 374.333 24.4607 371.487 24.0838 368.47C21.4117 369.19 24.1181 365.726 22.782 364.595C20.8293 366.446 21.4802 368.161 21.2404 372.139C22.645 372.653 21.8228 369.944 22.5765 369.498C22.7135 370.596 22.9876 371.213 23.2959 371.83C21.4117 371.007 22.645 376.117 21.0691 373.819C22.1996 379.546 23.9811 385.719 25.4884 392.577C27.3384 399.367 28.9143 406.945 30.9356 415.347C31.6207 415.107 32.1004 415.621 32.5457 416.513C32.1004 418.673 32.7513 418.673 33.6763 422.034C32.2717 421.52 32.1004 422.034 32.1689 424.229C32.6485 424.194 33.2309 423.749 33.5735 424.606C34.841 428.549 37.1021 433.522 39.3632 437.74C41.3502 441.546 43.6113 444.633 45.1187 446.038ZM62.2137 329.959C62.248 325.467 60.8776 324.233 59.9184 320.152C60.1239 323.101 59.473 326.736 58.6166 323.684C58.2055 325.536 57.7943 327.868 58.9591 328.622C58.1027 331.228 55.499 332.737 56.2185 335.823C55.499 335.926 54.9166 335.72 54.5398 335.172C54.9166 337.504 56.0814 338.292 56.7323 340.076C56.5953 341.447 55.1564 340.727 55.6018 343.025C58.0684 344.362 58.4453 360.582 56.0129 358.833C57.4518 365.418 56.2527 373.27 59.8156 377.077C59.8499 376.22 59.9526 375.397 60.261 374.814C61.1174 375.568 61.0147 378.997 62.2137 378.791C59.7471 368.95 58.9249 355.541 58.3768 347.105C58.8906 347.414 59.3703 347.791 59.7128 348.409C59.9869 350.5 58.3768 352.044 60.0554 352.627C59.8499 350.432 60.2952 349.197 60.5008 347.62C59.199 347.037 58.8564 345.117 58.6851 343.093C58.5823 341.07 58.6508 338.944 57.9657 337.847C58.5138 338.738 59.5073 338.67 60.0212 337.744C59.6443 334.829 59.8499 330.748 61.0489 328.553C61.5628 328.759 61.6313 329.754 62.2137 329.959ZM74.4783 367.441C75.0607 368.915 74.5811 372.79 74.9579 375.602C76.1227 374.402 75.0265 370.733 75.9514 369.258C75.5403 368.915 74.5126 365.795 74.4783 367.441ZM276.844 336.201C276.776 336.441 275.953 336.475 275.645 336.646C276.502 337.195 275.851 337.812 274.583 338.121C275.303 338.018 275.851 338.018 276.262 338.121C276.056 337.641 276.056 337.229 277.358 337.161C276.947 336.612 278.352 336.235 276.844 336.201ZM40.8706 360.72C41.0076 362.023 41.4187 362.606 41.9669 362.846C40.8363 358.388 41.1104 355.987 40.1169 351.666C40.5622 356.57 38.8151 351.323 38.3697 350.295C39.603 353.998 40.528 357.153 39.7743 361.577C40.3224 361.577 40.5965 361.131 40.8706 360.72ZM39.9113 341.859C39.8428 340.556 39.9456 339.493 40.2197 338.807C38.9864 338.052 37.616 342.648 38.6438 341.173C38.8151 338.944 39.3289 342.27 39.9113 341.859ZM29.0856 337.847C29.2569 335.961 29.0171 333.389 29.3254 330.028C29.9763 329.959 30.73 330.097 30.5587 328.451C27.6125 327.73 29.7023 335.926 27.8523 337.126L28.6745 337.092C28.7087 337.572 28.743 338.018 29.0856 337.847ZM3.32309 313.876C2.84347 311.202 3.39161 311.064 3.66568 307.978C2.91199 307.738 2.70644 308.904 1.95275 308.767C2.7407 305.852 1.43886 303.897 1.19905 301.943C1.13054 304.446 0.0685173 304.515 0 307.018C1.50738 309.418 0.78795 311.819 1.16479 317.271C1.987 317.031 1.95275 318.437 2.36385 318.986C2.46663 316.826 3.18605 316.037 3.69993 314.768C3.93975 315.488 5.5499 317.408 5.7212 315.625C4.35085 314.116 5.34436 312.608 4.24808 311.407C4.17956 312.813 3.83697 313.533 3.32309 313.876ZM86.88 314.151C86.3661 315.831 85.2698 316.585 84.9957 318.574C85.8179 318.78 85.8522 317.717 86.2633 317.34C86.2633 317.683 86.5716 318.06 86.6744 317.34C85.7152 317.58 88.216 312.436 86.88 314.151ZM76.7737 301.085C75.369 303.109 77.7672 309.727 75.8487 307.018C75.5061 309.521 76.4996 310.104 77.219 311.099C76.9449 308.355 77.1162 305.715 77.219 303.349C77.3903 300.983 77.4246 298.856 76.8422 297.073C78.6579 295.53 78.7264 292.032 79.069 289.152C79.4116 286.271 79.8227 284.008 81.8439 285.002C81.2615 281.642 82.118 281.539 83.043 277.835C82.0837 277.835 81.5699 277.424 81.7069 276.258C82.906 273.823 83.6596 272.177 84.0365 269.297C85.8179 269.297 87.5651 264.941 85.6809 265.593C86.6744 268.714 84.0022 266.245 83.6596 267.17C83.4883 269.811 80.5764 272.76 81.2958 276.155C80.8504 277.012 79.7199 275.984 79.3773 277.184C81.7069 278.795 77.6301 281.539 79.994 283.356C78.7607 285.277 77.5959 288.74 76.9107 292.169C76.2598 295.359 75.7459 298.376 75.2663 299.919C75.6431 299.577 76.7394 300.571 76.7737 301.085ZM46.1807 281.333C46.4205 284.111 47.1057 286.34 46.5575 290.386C47.5168 290.798 47.6195 289.152 48.6815 289.872C48.339 291.964 48.339 293.61 48.9899 294.33C49.7093 289.906 47.7566 289.083 48.0306 285.311C49.401 286.1 50.2917 284.008 49.7436 282.533C48.476 281.196 49.0927 284.968 48.1677 284.557C48.3047 283.391 47.2084 283.836 47.7223 282.259C49.6751 284.076 48.5788 276.121 50.7028 274.475C51.4222 274.68 51.9704 275.16 52.0732 276.189C50.6 281.402 52.4157 279.104 52.8611 281.47C52.6898 283.768 51.4565 283.219 51.0454 284.934C52.9981 285.62 52.4843 289.495 51.7306 292.375C52.0389 295.53 53.0324 298.445 53.9574 301.223C54.9851 304.035 55.9101 306.675 55.9101 309.35C56.8008 304 55.5333 298.754 58.7536 295.942C59.6101 297.931 58.0342 299.645 58.0684 302.32C59.2332 301.874 58.7879 303.794 59.6101 303.863C59.336 301.531 60.2952 291.552 62.6248 294.913C62.5563 292.341 63.7896 291.278 63.2072 290.043C61.6313 288.775 62.6933 293.644 61.5628 293.404C61.0832 288.363 59.3017 287.574 58.7536 283.768C57.1434 288.534 59.6443 290.866 58.7193 293.13C56.5268 288.02 57.9314 280.236 59.9869 272.314C61.186 268.405 62.4193 264.393 63.5841 260.621C64.7831 256.883 65.9137 253.385 66.4275 250.299C66.0849 251.533 66.085 247.109 67.3868 245.361C64.3035 246.767 61.5628 254.379 57.7943 257.123C56.8694 260.141 55.7731 262.129 54.3342 263.124C54.0259 264.358 53.9231 265.387 54.0944 266.073C52.3472 266.279 50.6343 270.6 49.5038 274.646C48.2705 278.727 47.2427 282.43 46.1807 281.333ZM81.056 303.452C81.5356 300.537 82.4949 301.634 83.4198 301.017C82.5634 299.988 82.8032 299.577 81.4328 300.194C81.7754 301.84 80.1653 303.28 81.056 303.452ZM86.88 267.891C85.5096 270.703 84.9615 273.652 84.2763 276.052C85.8522 275.881 86.7087 268.542 86.88 267.891ZM69.8191 261.341C68.2432 263.81 67.3868 268.474 66.4618 272.829C67.8664 269.297 73.1422 262.678 69.8191 261.341ZM165.949 275.743C167.388 276.738 169.649 272.966 168.758 273.686C168.073 274.886 166.36 273.926 165.949 275.743ZM269.41 287.334C270.575 287.917 272.356 287.746 272.151 287.403C271.431 287.643 269.821 286.546 269.41 287.334ZM225.251 256.78C226.176 255.991 226.21 256.986 226.655 257.637C226.964 256.883 227.066 256.163 226.484 255.511C226.415 256.368 224.497 256.025 225.251 256.78ZM276.193 283.768C277.632 283.871 277.495 283.562 278.557 283.151C276.981 282.499 276.502 283.562 276.193 283.768ZM281.264 285.002C280.955 285.208 279.037 284.419 279.927 285.517C280.818 285.894 282.6 284.282 281.264 285.002ZM260.092 242.823C258.721 242.274 257.42 242.857 256.186 243.269C257.659 243.406 257.591 244.881 257.968 246.218C259.03 247.075 260.708 246.527 260.571 248.241C261.017 248.07 262.593 246.595 261.496 245.498C261.051 245.841 261.359 246.286 260.948 246.595C257.625 244.469 258.927 243.543 260.092 242.823ZM260.023 230.924C261.565 232.467 262.798 230.615 264.34 232.021C265.47 231.781 263.655 230.855 264.785 230.581C265.539 230.512 266.327 231.301 267.046 231.369C266.018 230.615 267.115 230.375 267.492 229.929C268.519 232.295 269.342 231.026 269.684 229.689C270.198 229.895 270.678 230.341 271.192 231.129C272.082 230.889 271.5 230.203 272.185 229.895C275.097 232.021 277.769 231.095 280.578 232.398C280.133 233.29 281.812 233.461 281.503 234.25C284.073 233.736 288.698 234.73 287.773 230.203C287.088 229.826 286.334 230.478 285.717 229.038C284.518 231.472 284.039 234.25 280.887 231.232C281.024 229.895 281.983 228.832 283.011 227.769C284.073 226.74 285.272 225.848 285.888 224.648C284.141 222.248 286.882 222.145 287.704 221.63C287.225 220.43 286.539 220.396 285.957 219.779C284.895 221.185 282.36 221.219 283.388 222.796C282.531 222.316 281.435 221.459 283.011 221.562C282.463 220.636 281.915 219.47 281.264 219.264C281.503 217.378 281.298 215.252 282.052 213.503C280.921 213.503 281.127 214.326 280.03 213.297C275.542 216.452 275.782 221.082 274.515 224.614C273.658 224.751 272.87 225.197 272.014 225.951C271.363 224.957 270.712 224.305 270.061 224.339C269.033 226.054 267.286 226.568 265.71 224.477C263.552 226.363 260.914 226.466 258.721 226.946C256.597 227.46 254.816 228.249 254.439 230.992C256.358 231.987 259.92 232.981 260.023 230.924ZM671.949 392.988C671.744 394.429 671.23 394.806 670.476 394.394C669.654 397.927 670.716 398.818 670.819 401.047C669.997 403.242 668.763 403.893 667.77 405.437C667.941 407.083 667.324 409.243 666.639 411.678C665.885 414.112 664.995 416.822 664.652 419.702C665.474 415.827 666.982 415.313 668.318 413.872C668.044 410.786 669.38 409.071 668.763 406.465C669.517 406.671 669.757 406.019 669.517 404.956C670.476 405.265 671.435 405.505 671.881 403.756C671.127 401.802 671.744 398.098 670.99 396.143C671.675 395.423 672.429 395.046 673.046 394.017C672.497 393.914 672.223 393.469 671.949 392.988ZM10.7915 351.255C12.847 351.323 11.922 346.385 13.2581 345.254C11.5109 345.665 12.0248 342.407 11.1341 342.956C11.7165 342.442 12.0933 341.584 12.2989 340.384C10.2776 340.761 10.86 335.343 10.4489 332.223C8.90725 332.36 9.2841 333.217 7.98227 332.326C6.78322 336.235 6.81747 344.636 6.40636 347.483C7.77671 351.186 7.22858 355.85 6.61192 360.891C6.06378 365.898 5.61842 371.316 6.74896 376.254C8.35912 382.872 12.71 385.616 17.1978 382.015C18.0886 379.409 18.808 375.225 18.9108 370.733C18.9793 366.241 18.2256 361.405 16.6155 357.325C13.4294 358.456 11.8192 355.576 10.7915 351.255Z" fill="url(#paint0_linear_1166_17944)" />
      <path d="M346.121 468.98C422.276 468.98 484.012 407.184 484.012 330.954C484.012 254.725 422.276 192.928 346.121 192.928C269.965 192.928 208.229 254.725 208.229 330.954C208.229 407.184 269.965 468.98 346.121 468.98Z" fill="url(#paint1_linear_1166_17944)" />
      <path d="M346.112 455.265C277.629 455.265 221.925 399.506 221.925 330.956C221.925 262.405 277.629 206.646 346.112 206.646C414.595 206.646 470.3 262.405 470.3 330.956C470.3 399.506 414.595 455.265 346.112 455.265ZM346.112 208.361C278.589 208.361 223.638 263.366 223.638 330.956C223.638 398.545 278.589 453.55 346.112 453.55C413.636 453.55 468.587 398.545 468.587 330.956C468.587 263.366 413.671 208.361 346.112 208.361Z" fill="white" />
      <path d="M346.117 441.824C407.287 441.824 456.875 392.187 456.875 330.957C456.875 269.727 407.287 220.09 346.117 220.09C284.947 220.09 235.358 269.727 235.358 330.957C235.358 392.187 284.947 441.824 346.117 441.824Z" fill="white" />
      <path d="M346.116 337.814C349.9 337.814 352.968 334.744 352.968 330.956C352.968 327.168 349.9 324.097 346.116 324.097C342.332 324.097 339.265 327.168 339.265 330.956C339.265 334.744 342.332 337.814 346.116 337.814Z" fill="white" />
      <path d="M242.489 330.955H243.105C243.105 302.492 254.651 276.705 273.287 258.05C291.924 239.395 317.686 227.838 346.121 227.838C374.556 227.838 400.318 239.395 418.955 258.05C437.592 276.705 449.137 302.492 449.137 330.955C449.137 359.417 437.592 385.205 418.955 403.86C400.318 422.515 374.556 434.071 346.121 434.071C317.686 434.071 291.924 422.515 273.287 403.86C254.651 385.205 243.105 359.417 243.105 330.955H242.489H241.872C241.872 388.6 288.532 435.306 346.121 435.306C403.71 435.306 450.37 388.6 450.37 330.955C450.37 273.31 403.71 226.604 346.121 226.604C288.532 226.604 241.872 273.31 241.872 330.955H242.489Z" fill="url(#paint2_linear_1166_17944)" />
      <path d="M250.024 330.953H250.641C250.641 304.549 261.329 280.681 278.596 263.364C295.862 246.08 319.74 235.381 346.119 235.381C372.499 235.381 396.343 246.08 413.643 263.364C430.91 280.647 441.598 304.549 441.598 330.953C441.598 357.358 430.91 381.226 413.643 398.543C396.377 415.827 372.499 426.526 346.119 426.526C319.74 426.526 295.896 415.827 278.596 398.543C261.329 381.26 250.641 357.358 250.641 330.953H250.024H249.407C249.407 384.415 292.71 427.76 346.119 427.76C399.529 427.76 442.832 384.415 442.832 330.953C442.832 277.492 399.529 234.147 346.119 234.147C292.71 234.147 249.407 277.492 249.407 330.953H250.024Z" fill="url(#paint3_linear_1166_17944)" />
      <path d="M257.564 330.952H258.181C258.181 306.639 268.013 284.623 283.943 268.712C299.873 252.766 321.833 242.924 346.123 242.924C370.412 242.924 392.406 252.766 408.302 268.712C424.232 284.658 434.065 306.639 434.065 330.952C434.065 355.265 424.232 377.281 408.302 393.192C392.372 409.138 370.412 418.98 346.123 418.98C321.833 418.98 299.839 409.138 283.943 393.192C268.013 377.247 258.181 355.265 258.181 330.952H257.564H256.947C256.947 380.264 296.859 420.215 346.123 420.215C395.386 420.215 435.298 380.23 435.298 330.952C435.298 281.64 395.352 241.69 346.123 241.69C296.859 241.69 256.947 281.674 256.947 330.952H257.564Z" fill="url(#paint4_linear_1166_17944)" />
      <path d="M265.099 330.955H265.716C265.716 308.734 274.726 288.605 289.286 274.03C303.846 259.456 323.955 250.437 346.155 250.437C368.355 250.437 388.465 259.456 403.024 274.03C417.584 288.605 426.594 308.734 426.594 330.955C426.594 353.177 417.584 373.306 403.024 387.88C388.465 402.455 368.355 411.473 346.155 411.473C323.955 411.473 303.846 402.455 289.286 387.88C274.726 373.306 265.716 353.177 265.716 330.955H265.099H264.482C264.482 376.084 301.036 412.708 346.155 412.708C391.239 412.708 427.828 376.118 427.828 330.955C427.828 285.827 391.274 249.203 346.155 249.203C301.071 249.203 264.482 285.793 264.482 330.955H265.099Z" fill="url(#paint5_linear_1166_17944)" />
      <path d="M272.601 330.954H273.218C273.218 310.79 281.371 292.581 294.561 279.344C307.75 266.142 325.976 257.98 346.12 257.98C366.264 257.98 384.456 266.142 397.679 279.344C410.869 292.547 419.023 310.79 419.023 330.954C419.023 351.118 410.869 369.327 397.679 382.564C384.49 395.766 366.264 403.928 346.12 403.928C325.976 403.928 307.785 395.766 294.561 382.564C281.371 369.361 273.218 351.118 273.218 330.954H272.601H271.984C271.984 371.933 305.181 405.162 346.12 405.162C387.059 405.162 420.256 371.933 420.256 330.954C420.256 289.975 387.059 256.746 346.12 256.746C305.181 256.746 271.984 289.975 271.984 330.954H272.601Z" fill="url(#paint6_linear_1166_17944)" />
      <path d="M280.14 330.953H280.757C280.757 312.881 288.088 296.523 299.907 284.693C311.727 272.862 328.068 265.523 346.122 265.523C364.177 265.523 380.518 272.862 392.337 284.693C404.156 296.523 411.488 312.881 411.488 330.953C411.488 349.025 404.156 365.382 392.337 377.213C380.518 389.044 364.177 396.382 346.122 396.382C328.068 396.382 311.727 389.044 299.907 377.213C288.088 365.382 280.757 349.025 280.757 330.953H280.14H279.523C279.523 367.782 309.328 397.617 346.122 397.617C382.916 397.617 412.721 367.782 412.721 330.953C412.721 294.123 382.916 264.289 346.122 264.289C309.328 264.289 279.523 294.123 279.523 330.953H280.14Z" fill="url(#paint7_linear_1166_17944)" />
      <path d="M287.676 330.951H288.293C288.293 314.971 294.768 300.5 305.217 290.006C315.7 279.513 330.157 273.066 346.122 273.066C362.086 273.066 376.543 279.547 387.026 290.006C397.51 300.5 403.95 314.971 403.95 330.951C403.95 346.932 397.475 361.403 387.026 371.896C376.543 382.39 362.086 388.837 346.122 388.837C330.157 388.837 315.7 382.355 305.217 371.896C294.734 361.403 288.293 346.932 288.293 330.951H287.676H287.06C287.06 363.598 313.507 390.071 346.122 390.071C378.736 390.071 405.183 363.598 405.183 330.951C405.183 298.305 378.736 271.832 346.122 271.832C313.507 271.832 287.06 298.305 287.06 330.951H287.676Z" fill="url(#paint8_linear_1166_17944)" />
      <defs>
        <linearGradient id="paint0_linear_1166_17944" x1="645.44" y1="226.636" x2="45.2981" y2="226.636" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint1_linear_1166_17944" x1="471.46" y1="283.957" x2="226.703" y2="283.957" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint2_linear_1166_17944" x1="440.881" y1="295.424" x2="255.839" y2="295.424" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint3_linear_1166_17944" x1="434.028" y1="297.991" x2="262.364" y2="297.991" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint4_linear_1166_17944" x1="427.181" y1="300.559" x2="268.895" y2="300.559" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint5_linear_1166_17944" x1="420.393" y1="303.119" x2="275.425" y2="303.119" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint6_linear_1166_17944" x1="413.508" y1="305.687" x2="281.917" y2="305.687" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint7_linear_1166_17944" x1="406.659" y1="308.254" x2="288.446" y2="308.254" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint8_linear_1166_17944" x1="399.807" y1="310.821" x2="294.972" y2="310.821" gradientUnits="userSpaceOnUse">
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
      xmlns="http://www.w3.org/2000/svg">
      <path
        d="M63.5064 0C28.9737 0 0.984375 28.0167 0.984375 62.5832C0.984375 97.1498 28.9737 125.166 63.5064 125.166C98.0391 125.166 126.028 97.1498 126.028 62.5832C126.028 28.0167 98.0391 0 63.5064 0ZM63.5064 109.564C37.5726 109.564 16.5378 88.5081 16.5378 62.5489C16.5378 36.5898 37.5726 15.5344 63.5064 15.5344C89.4402 15.5344 110.475 36.5898 110.475 62.5489C110.475 88.5081 89.4402 109.564 63.5064 109.564Z" fill="url(#paint0_linear_1166_22768)" />
      <path
        d="M63.5049 104.591C86.6826 104.591 105.472 85.7838 105.472 62.5835C105.472 39.3832 86.6826 20.5756 63.5049 20.5756C40.3273 20.5756 21.5381 39.3832 21.5381 62.5835C21.5381 85.7838 40.3273 104.591 63.5049 104.591Z"
        fill="url(#paint1_linear_1166_22768)" />
      <path
        d="M255.357 629.257C249.67 629.257 245.079 624.662 245.079 618.969V567.703C245.079 534.131 233.02 501.622 211.094 476.177L90.5039 336.23C65.3581 307.048 51.5176 269.772 51.5176 231.262V52.2567C51.5176 46.5642 56.1082 41.9691 61.7952 41.9691C67.4821 41.9691 72.0728 46.5642 72.0728 52.2567V231.262C72.0728 264.834 84.1318 297.343 106.057 322.788L226.648 462.734C251.794 491.917 265.634 529.192 265.634 567.703V618.969C265.634 624.628 261.044 629.257 255.357 629.257Z"
        fill="url(#paint2_linear_1166_22768)" />
      <path
        d="M255.124 560.813C254.234 560.813 253.48 560.093 253.411 559.202C252.658 546.308 250.26 533.517 246.217 521.24C245.909 520.349 246.423 519.388 247.313 519.08C248.204 518.771 249.163 519.286 249.472 520.177C253.583 532.728 256.084 545.793 256.837 559.03C256.906 559.99 256.186 560.779 255.227 560.848C255.193 560.813 255.159 560.813 255.124 560.813ZM230.938 487.188C230.39 487.188 229.841 486.914 229.499 486.399C225.902 480.878 221.893 475.563 217.577 470.556L205.107 456.085C204.49 455.365 204.559 454.302 205.278 453.65C205.997 453.033 207.059 453.102 207.71 453.822L220.181 468.293C224.6 473.403 228.677 478.855 232.377 484.513C232.891 485.302 232.685 486.365 231.863 486.879C231.589 487.119 231.246 487.188 230.938 487.188ZM180.817 427.005C180.338 427.005 179.858 426.799 179.516 426.422L153.924 396.725C153.308 396.005 153.376 394.942 154.096 394.291C154.815 393.673 155.877 393.742 156.528 394.462L182.119 424.159C182.736 424.879 182.667 425.942 181.948 426.594C181.605 426.868 181.228 427.005 180.817 427.005ZM129.669 367.645C129.19 367.645 128.71 367.44 128.367 367.063L102.776 337.365C102.159 336.645 102.228 335.582 102.947 334.931C103.667 334.279 104.729 334.382 105.38 335.102L130.971 364.799C131.588 365.519 131.519 366.582 130.8 367.234C130.457 367.508 130.08 367.645 129.669 367.645ZM80.9534 306.468C80.3367 306.468 79.7543 306.16 79.446 305.577C73.0054 294.02 68.0721 281.675 64.7833 268.884C64.5435 267.958 65.0916 267.032 66.0166 266.792C66.9416 266.552 67.8666 267.101 68.1064 268.027C71.2924 280.543 76.1229 292.614 82.4265 303.896C82.8719 304.719 82.5978 305.782 81.7756 306.228C81.5358 306.4 81.2274 306.468 80.9534 306.468ZM61.8028 231.368C60.8435 231.368 60.0898 230.614 60.0898 229.654V190.458C60.0898 189.498 60.8435 188.743 61.8028 188.743C62.762 188.743 63.5157 189.498 63.5157 190.458V229.654C63.5157 230.58 62.762 231.368 61.8028 231.368ZM61.8028 152.976C60.8435 152.976 60.0898 152.222 60.0898 151.262V112.066C60.0898 111.106 60.8435 110.351 61.8028 110.351C62.762 110.351 63.5157 111.106 63.5157 112.066V151.262C63.5157 152.188 62.762 152.976 61.8028 152.976Z"
        fill="white" />
      <path
        d="M255.363 620.691C254.404 620.691 253.65 619.937 253.65 618.976V598.401C253.65 597.441 254.404 596.686 255.363 596.686C256.323 596.686 257.076 597.441 257.076 598.401V618.976C257.076 619.902 256.323 620.691 255.363 620.691Z"
        fill="white" />
      <path
        d="M265.908 663.551H246.21C241.653 663.551 237.919 659.847 237.919 655.252V600.968C237.919 596.407 241.619 592.669 246.21 592.669H265.908C270.465 592.669 274.199 596.372 274.199 600.968V655.252C274.199 659.813 270.499 663.551 265.908 663.551Z" fill="url(#paint3_linear_1166_22768)" />
      <path
        d="M270.191 598.09H250.493C245.936 598.09 242.202 601.793 242.202 606.388V659.541H244.223V608.377C244.223 603.817 247.923 600.079 252.514 600.079H272.213C273.994 600.079 275.639 600.662 276.975 601.588C275.467 599.496 273.001 598.09 270.191 598.09Z"
        fill="white" />
      <path
        d="M33.9745 67.7296C33.9745 47.9087 50.0075 31.86 69.809 31.86C76.9691 31.86 83.6153 33.9861 89.1994 37.5867C82.6903 30.8655 73.6118 26.7161 63.5055 26.7161C43.704 26.7161 27.6709 42.7649 27.6709 62.5858C27.6709 75.2396 34.2143 86.3159 44.1151 92.6943C37.8457 86.2474 33.9745 77.4343 33.9745 67.7296Z"
        fill="white" />
      <defs>
        <linearGradient id="paint0_linear_1166_22768" x1="120.337" y1="41.274" x2="9.36077" y2="41.274" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint1_linear_1166_22768" x1="101.652" y1="48.28" x2="27.1606" y2="48.28" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint2_linear_1166_22768" x1="255.889" y1="235.629" x2="65.8607" y2="235.629" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
        <linearGradient id="paint3_linear_1166_22768" x1="272.548" y1="616.042" x2="240.349" y2="616.042" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>
  )
}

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
      xmlns="http://www.w3.org/2000/svg">
      <rect
        width="980"
        height="150"
        rx="75"
        fill="url(#paint0_linear_1166_22785)" />
      <defs>
        <linearGradient id="paint0_linear_1166_22785" x1="935.397" y1="49.463" x2="65.6478" y2="49.463" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>

  )
}

/**
// #region Round Rectangle Icon
 */

export const RoundRectangleIcon = () => {
  return (
    <svg
      width="176"
      height="176"
      viewBox="0 0 176 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <g
        filter="url(#filter0_d_1166_22791)">
        <rect x="24" y="10" width="128" height="128" rx="64" fill="url(#paint0_linear_1166_22791)" />
        <rect x="26" y="12" width="124" height="124" rx="62" stroke="white" stroke-width="4" />
      </g>
      <path
        d="M87.9539 33.5681C86.7718 33.5681 85.5895 33.833 84.6738 34.3628L55.4359 51.2755C53.6041 52.3351 53.6041 54.0107 55.4359 55.0703L84.6738 71.983C86.5055 73.0426 89.4021 73.0426 91.2336 71.983L120.472 55.0703C122.303 54.0109 122.303 52.3351 120.472 51.2757L91.2336 34.363C90.3178 33.8328 89.1358 33.5681 87.9539 33.5681ZM87.7962 43.7337C89.5214 43.7523 91.0724 44.1474 92.4493 44.9189C93.391 45.4467 94.0077 46.0488 94.2994 46.7254C94.5814 47.3967 94.598 48.2813 94.3492 49.3792L94.0429 50.4714C93.84 51.253 93.7979 51.8151 93.9166 52.1577C94.0256 52.4952 94.2962 52.7851 94.7285 53.0274L95.3774 53.3907L89.016 56.9547L88.3091 56.5591C87.5211 56.1177 87.0181 55.6188 86.8003 55.0623C86.5729 54.5006 86.6108 53.607 86.914 52.3816L87.2057 51.2814C87.3754 50.6262 87.392 50.0891 87.2554 49.6702C87.1304 49.2445 86.8469 48.9078 86.4048 48.6601C85.732 48.2832 84.9262 48.1477 83.9874 48.2538C83.0389 48.3546 82.0595 48.6879 81.0493 49.2539C80.0977 49.787 79.2332 50.4544 78.4557 51.256C77.6688 52.0526 76.9933 52.9642 76.4293 53.9908L71.9026 51.4543C72.9205 50.4322 73.9206 49.5381 74.903 48.7721C75.8856 48.0065 76.9231 47.3174 78.0157 46.7049C80.8822 45.0989 83.5478 44.1439 86.0126 43.8401C86.6042 43.7643 87.2002 43.7287 87.7966 43.7335L87.7962 43.7337ZM97.5114 54.5864L102.644 57.4621L96.2826 61.0261L91.1498 58.1506L97.5114 54.5864ZM53.4835 58.2741C52.3824 58.2444 51.6338 59.104 51.6338 60.6245V90.8085C51.6338 92.924 53.0827 95.4335 54.9145 96.4914L83.0378 112.732C84.8696 113.79 86.3185 112.953 86.3185 110.838V80.6533C86.3185 78.5379 84.8696 76.0289 83.0378 74.9708L54.9145 58.7306C54.3996 58.4329 53.9144 58.2852 53.4835 58.2737V58.2741ZM122.538 58.2745C122.107 58.2859 121.622 58.4333 121.107 58.731L92.9829 74.9712C91.1511 76.0291 89.7022 78.5386 89.7022 80.6541V110.839C89.7022 112.954 91.1511 113.79 92.9829 112.732L121.107 96.4922C122.939 95.4343 124.387 92.9251 124.387 90.8097V60.6249C124.387 59.1048 123.639 58.2454 122.538 58.2748V58.2745ZM60.992 70.477C62.2464 70.7386 63.3919 71.0584 64.4285 71.4365C65.4677 71.8159 66.4719 72.285 67.4298 72.8386C69.9589 74.299 71.8869 75.9631 73.2137 77.8308C74.5405 79.6875 75.2039 81.6679 75.2039 83.7721C75.2039 84.8516 75.0018 85.7042 74.5976 86.33C74.1932 86.9448 73.5039 87.4612 72.5296 87.8793L71.5343 88.2468C70.8294 88.5228 70.3681 88.8073 70.1504 89.1004C69.9329 89.382 69.8241 89.7707 69.8241 90.2665V91.0101L64.2111 87.769V86.9594C64.211 86.0559 64.382 85.356 64.7241 84.8596C65.0662 84.3521 65.7866 83.8757 66.8854 83.4304L67.8807 83.0464C68.4715 82.8148 68.9017 82.5235 69.1712 82.1723C69.4508 81.8272 69.5906 81.4013 69.5908 80.8945C69.5908 80.1236 69.3419 79.3797 68.8443 78.6627C68.3467 77.9347 67.6523 77.3132 66.7608 76.7984C65.9212 76.3137 65.0141 75.9774 64.0396 75.7893C63.0652 75.5902 62.0494 75.5491 60.992 75.6658V70.477ZM112.584 72.1244C112.875 72.1244 113.145 72.1559 113.394 72.2188C114.721 72.5433 115.384 73.7577 115.384 75.862C115.384 76.9415 115.182 78.0276 114.778 79.1203C114.373 80.2019 113.684 81.5142 112.71 83.0572L111.714 84.5739C111.009 85.6639 110.548 86.481 110.33 87.0252C110.113 87.5583 110.004 88.0728 110.004 88.5685V89.3121L104.391 92.553V91.7434C104.391 90.8399 104.562 89.9424 104.904 89.0508C105.246 88.1483 105.967 86.8401 107.065 85.1263L108.061 83.5931C108.652 82.6789 109.082 81.8907 109.351 81.2285C109.631 80.5601 109.771 79.9725 109.771 79.4656C109.771 78.6946 109.522 78.2379 109.025 78.0955C108.527 77.9423 107.832 78.1228 106.941 78.6372C106.101 79.1222 105.194 79.8333 104.22 80.7704C103.246 81.6967 102.23 82.8286 101.172 84.166V78.977C102.427 77.7902 103.572 76.7874 104.608 75.9684C105.645 75.1496 106.645 74.462 107.609 73.9056C109.665 72.7189 111.323 72.1251 112.584 72.1242L112.584 72.1244ZM64.2109 90.2152L69.8241 93.4557V99.3387L64.2111 96.0982V90.2154L64.2109 90.2152ZM110.004 91.7579V97.6408L104.391 100.881V94.9988L110.004 91.7579Z"
        fill="white" />
      <defs>
        <filter id="filter0_d_1166_22791" x="0" y="0" width="176" height="176" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="14" />
          <feGaussianBlur stdDeviation="12" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1166_22791" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1166_22791" result="shape" />
        </filter>
        <linearGradient id="paint0_linear_1166_22791" x1="146.174" y1="52.2084" x2="32.5744" y2="52.2084" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/**
// #region Round Play Icon
 */

export const RoundPlayIcon = () => {
  return (
    <svg width="176" height="176" viewBox="0 0 176 176" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_d_1166_28416)">
        <rect x="24" y="10" width="128" height="128" rx="64" fill="url(#paint0_linear_1166_28416)" />
        <rect x="26" y="12" width="124" height="124" rx="62" stroke="white" stroke-width="4" />
      </g>
      <path d="M112.692 77.0315C111.425 81.8439 105.439 85.2445 93.4674 92.046C81.8943 98.6207 76.108 101.908 71.4447 100.587C69.5168 100.04 67.7602 99.0031 66.3435 97.5737C62.917 94.1165 62.917 87.411 62.917 74C62.917 60.589 62.917 53.8835 66.3435 50.4264C67.7602 48.9971 69.5168 47.9595 71.4447 47.4132C76.108 46.0917 81.8943 49.3792 93.4674 55.9541C105.439 62.7554 111.425 66.1561 112.692 70.9685C113.214 72.9551 113.214 75.0449 112.692 77.0315Z" stroke="white" stroke-width="4" stroke-linejoin="round" />
      <defs>
        <filter id="filter0_d_1166_28416" x="0" y="0" width="176" height="176" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="14" />
          <feGaussianBlur stdDeviation="12" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1166_28416" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1166_28416" result="shape" />
        </filter>
        <linearGradient id="paint0_linear_1166_28416" x1="146.174" y1="52.2084" x2="32.5744" y2="52.2084" gradientUnits="userSpaceOnUse">
          <stop stop-color="#24AFD5" />
          <stop offset="0.510417" stop-color="#3E41F1" />
          <stop offset="1" stop-color="#E2335E" />
        </linearGradient>
      </defs>
    </svg>

  )
}

