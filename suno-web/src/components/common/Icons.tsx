'use client';

interface IIcon {
  gradient?: boolean;
  size?: number;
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
