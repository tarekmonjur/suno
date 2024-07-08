import { TestTube } from 'lucide-react';
import React from 'react';

interface iconName {
  iconName?:
    | 'Pop'
    | 'Rock'
    | 'Hip-Hop'
    | 'Jazz'
    | 'Classical'
    | 'Electronic'
    | 'Country'
    | 'R&B/Soul';
  color?:
    | 'pink'
    | 'orange'
    | 'yellow'
    | 'green'
    | 'blue'
    | 'purple'
    | 'light-orange'
    | 'light-blue';
}
export default function BrowsCatCard({ iconName, color }: iconName) {
  const iconList: Record<string, JSX.Element> = {
    Pop: (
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
            <path
              d="M24.188 4.89001H26.188V12.89H24.188V4.89001Z"
              fill="white"
            />
          </g>
          <g filter="url(#filter4_d_632_892)">
            <path
              d="M27.188 6.89001H29.188V10.89H27.188V6.89001Z"
              fill="white"
            />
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
    ),
    Rock: (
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
    ),
    'Hip-Hop': (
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
    ),
    Jazz: (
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
    ),
    Classical: (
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
    ),
    Electronic: (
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
    ),
    Country: (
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
    ),
    'R&B/Soul': (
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
    ),
  };

  const gradientList: Record<string, string> = {
    pink: 'from-[#FE84FE] to-[#984F98]',
    orange: 'from-[#FF8900] to-[#99754B]',
    yellow: 'from-[#FFFF72] to-[#999944]',
    green: 'from-[#68FF89] to-[#3E9952]',
    blue: 'from-[#4FB2FF] to-[#2F6B99]',
    purple: 'from-[#C57AFF] to-[#764999]',
    'light-orange': 'from-[#FFB172] to-[#996A44]',
    'light-blue': 'from-[#63B0FF] to-[#3B6999]',
  };
  let icon: JSX.Element = iconList.Pop;
  let gradient: string = gradientList.purple;

  if (iconList.hasOwnProperty((iconName as string) || '')) {
    icon = iconList[iconName as string];
  }
  if (gradientList.hasOwnProperty((color as string) || '')) {
    gradient = gradientList[color as string];
  }

  return (
    <div
    className={`bg-gradient-to-b ${gradient} max-w-[280px] min-w-[280px] max-h-[100px] min-h-[100px]
      flex justify-center
      rounded-lg relative
      `}
  >
    <img
      src="browse-cat-card.png"
      className={`object-cover rounded-lg mix-blend-overlay`} // if the card sharpness is too much then add the opacity-60 in className of image to make it lighter
      alt=""
    />
            <span className="absolute top-[32px] flex gap-3 items-center text-[#F0F0F0]  mr-4">
            {icon}
            <p className="text-[24px]">{iconName || 'Default'}</p>
            </span>
    
  </div>
  );
}


