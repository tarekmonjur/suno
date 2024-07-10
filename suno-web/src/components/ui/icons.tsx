/**
 * CREATE ICONS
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
 * LINK ICON
 * @param param0
 * @returns
 */
export const LikeIcon = ({ width = 58, height = 24 }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 58 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M45.1002 3C41.4506 3.00657 39.5394 3.09617 38.3181 4.31754C37 5.63559 37 7.75698 37 11.9997C37 16.2425 37 18.3639 38.3181 19.6819C39.6361 21 41.7575 21 46.0003 21C50.243 21 52.3644 21 53.6825 19.6819C54.9038 18.4606 54.9934 16.5494 55 12.8998"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M54.9995 6.02505L54 6.02252C50.2634 6.01307 48.3951 6.00834 47.0817 6.95241C46.6452 7.26614 46.2622 7.6482 45.9474 8.08388C45 9.39491 45 11.2632 45 14.9998M54.9995 6.02505C55.0062 5.86242 54.9481 5.69881 54.8251 5.55309C54.0599 4.64662 52.0711 2.99976 52.0711 2.99976M54.9995 6.02505C54.9934 6.17087 54.9352 6.31591 54.8249 6.44657C54.0596 7.35286 52.0711 8.99976 52.0711 8.99976"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M2 12.5C2 11.3954 2.89543 10.5 4 10.5C5.65685 10.5 7 11.8431 7 13.5L7 17.5C7 19.1569 5.65685 20.5 4 20.5C2.89543 20.5 2 19.6046 2 18.5L2 12.5Z"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M15.4787 7.80626L15.2124 8.66634C14.9942 9.37111 14.8851 9.72349 14.969 10.0018C15.0369 10.2269 15.1859 10.421 15.389 10.5487C15.64 10.7065 16.0197 10.7065 16.7791 10.7065L17.1831 10.7065C19.7532 10.7065 21.0382 10.7065 21.6452 11.4673C21.7145 11.5542 21.7762 11.6467 21.8296 11.7437C22.2965 12.5921 21.7657 13.7351 20.704 16.0211C19.7297 18.1189 19.2425 19.1678 18.338 19.7852C18.2505 19.8449 18.1605 19.9013 18.0683 19.9541C17.116 20.5 15.9362 20.5 13.5764 20.5L13.0646 20.5C10.2057 20.5 8.77628 20.5 7.88814 19.6395C7 18.7789 7 17.3939 7 14.6239L7 13.6503C7 12.1946 7 11.4668 7.25834 10.8006C7.51668 10.1344 8.01135 9.58664 9.00069 8.49112L13.0921 3.96056C13.1947 3.84694 13.246 3.79012 13.2913 3.75075C13.7135 3.38328 14.3652 3.42464 14.7344 3.84235C14.774 3.8871 14.8172 3.94991 14.9036 4.07554C15.0388 4.27205 15.1064 4.37031 15.1654 4.46765C15.6928 5.33913 15.8524 6.37436 15.6108 7.35715C15.5838 7.46692 15.5488 7.5801 15.4787 7.80626Z"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

/**
 * SEARCH ICON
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
 * CROSS ICON
 * @returns
 */
export const CrossIcon = ({ size = 24, color = '#4D4D4D' }) => {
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
 * SORT-BY ICON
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
 * ADD PLAYLIST ICON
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
 * SHARE ICON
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
 * OPTIONS MENU ICON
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
 * PROFILE AVATAR ICON
 * @returns
 */
export const ProfileAvatarIcon = ({ size = 54, color = '#F0F0F0' }) => {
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
 * ADD FOLLOWERS ICON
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
 * SUBSTRACT FOLLOWER ICON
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
