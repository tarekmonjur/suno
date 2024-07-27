const CreateSection = () => {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Create Section UI</title>
      <link
        href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css"
        rel="stylesheet"
      />
      <div className="flex flex-col align-top md:flex-row md:justify-between bg-gray-100 flex-shrink">
        <div className="w-[230px] h-[424px] mt-[50px] md:w-1/4 lg:w-[320px] p-4 bg-gray-100 rounded-lg shadow-md overflow-y-auto max-h-screen">
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              {/* <input type="checkbox" className="form-checkbox" /> */}
              <svg
                width="33"
                height="33"
                viewBox="0 0 33 33"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.9998 21.3125C10.3268 21.3102 9.66175 21.1665 9.04777 20.8909C8.43379 20.6153 7.88454 20.2138 7.43555 19.7124C6.98657 19.2111 6.64786 18.621 6.44135 17.9805C6.23485 17.34 6.16515 16.6632 6.23677 15.994C6.36016 14.8153 6.91464 13.7237 7.79375 12.9288C8.67286 12.134 9.81461 11.6919 10.9998 11.6875C11.6728 11.6898 12.3378 11.8335 12.9518 12.1091C13.5657 12.3847 14.115 12.7862 14.564 13.2876C15.013 13.7889 15.3517 14.379 15.5582 15.0195C15.7647 15.66 15.8344 16.3368 15.7628 17.006C15.6394 18.1847 15.0849 19.2763 14.2058 20.0712C13.3267 20.866 12.1849 21.3081 10.9998 21.3125Z"
                  fill="#232323"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M11.1016 25.7812H21.8981C24.3596 25.7812 26.7203 24.8034 28.4609 23.0628C30.2015 21.3223 31.1793 18.9615 31.1793 16.5C31.1793 14.0385 30.2015 11.6777 28.4609 9.93717C26.7203 8.19659 24.3596 7.21875 21.8981 7.21875H11.1016C8.64002 7.21875 6.2793 8.19659 4.53873 9.93717C2.79816 11.6777 1.82031 14.0385 1.82031 16.5C1.82031 18.9615 2.79816 21.3223 4.53873 23.0628C6.2793 24.8034 8.64002 25.7812 11.1016 25.7812ZM11.1016 23.7188C9.18703 23.7188 7.35091 22.9582 5.99714 21.6044C4.64336 20.2506 3.88281 18.4145 3.88281 16.5C3.88281 14.5855 4.64336 12.7494 5.99714 11.3956C7.35091 10.0418 9.18703 9.28125 11.1016 9.28125H21.8981C23.8126 9.28125 25.6487 10.0418 27.0025 11.3956C28.3563 12.7494 29.1168 14.5855 29.1168 16.5C29.1168 18.4145 28.3563 20.2506 27.0025 21.6044C25.6487 22.9582 23.8126 23.7188 21.8981 23.7188H11.1016Z"
                  fill="#232323"
                />
              </svg>

              <span className="ml-2 text-gray-700">Custom</span>
            </label>
            <div className="text-gray-700">
              <svg
                width="48"
                height="30"
                viewBox="0 0 48 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M28.9 9.5V7.42H33.06V22H30.76V9.5H28.9ZM36.1922 14.52C36.1922 12.2133 36.5789 10.4133 37.3522 9.12C38.1389 7.81333 39.4855 7.16 41.3922 7.16C43.2989 7.16 44.6389 7.81333 45.4122 9.12C46.1989 10.4133 46.5922 12.2133 46.5922 14.52C46.5922 16.8533 46.1989 18.68 45.4122 20C44.6389 21.3067 43.2989 21.96 41.3922 21.96C39.4855 21.96 38.1389 21.3067 37.3522 20C36.5789 18.68 36.1922 16.8533 36.1922 14.52ZM44.3522 14.52C44.3522 13.44 44.2789 12.5267 44.1322 11.78C43.9989 11.0333 43.7189 10.4267 43.2922 9.96C42.8655 9.48 42.2322 9.24 41.3922 9.24C40.5522 9.24 39.9189 9.48 39.4922 9.96C39.0655 10.4267 38.7789 11.0333 38.6322 11.78C38.4989 12.5267 38.4322 13.44 38.4322 14.52C38.4322 15.64 38.4989 16.58 38.6322 17.34C38.7655 18.1 39.0455 18.7133 39.4722 19.18C39.9122 19.6467 40.5522 19.88 41.3922 19.88C42.2322 19.88 42.8655 19.6467 43.2922 19.18C43.7322 18.7133 44.0189 18.1 44.1522 17.34C44.2855 16.58 44.3522 15.64 44.3522 14.52Z"
                  fill="#232323"
                />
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
            </div>
          </div>
          <button className="w-[150px] mt-6 ml-9 text-gray-500 flex items-center justify-between">
            Upload Audio
            <svg
              width="21"
              height="24"
              viewBox="0 0 21 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.875 23.5H20.125V20.75H0.875V23.5ZM0.875 9.75H6.375V18H14.625V9.75H20.125L10.5 0.125L0.875 9.75Z"
                fill="#232323"
              />
            </svg>
          </button>

          <div className="mt-6">
            <h3 className="text-gray-700 font-semibold">Style</h3>
            <input
              type="text"
              placeholder="Enter Style Of Music..."
              className="w-full mt-2 p-2 border rounded"
            />
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button className="py-1 px-2 bg-gray-200 rounded">Jazz</button>
              <button className="py-1 px-2 bg-gray-200 rounded">Rock</button>
              <button className="py-1 px-2 bg-gray-200 rounded">Beat</button>
              <button className="py-1 px-2 bg-gray-200 rounded">
                Vocaloid
              </button>
              <button className="py-1 px-2 bg-gray-200 rounded">
                Acoustic
              </button>
            </div>
          </div>
          <div className="mt-6">
            <h3 className="text-gray-700 font-semibold">Title</h3>
            <input
              type="text"
              placeholder="Give Your Song A Beautiful Title..."
              className="w-full mt-2 p-2 border rounded"
            />
            <button className="w-full mt-4 py-2 bg-blue-500 text-white rounded">
              Generate Random
            </button>
          </div>
          <div className="mt-6 text-center">
            <p className="text-gray-700">Credits Left: 233/500</p>
            <div className="mt-4 flex justify-center space-x-4">
              <a href="#" className="text-blue-600">
                <i className="fab fa-facebook-f" />
              </a>
              <a href="#" className="text-blue-400">
                <i className="fab fa-twitter" />
              </a>
              <a href="#" className="text-pink-600">
                <i className="fab fa-instagram" />
              </a>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full md:w-3/4 p-4 md:mt-5 overflow-y-auto h-[490px]">
          {/* Create Section */}
          <div className="bg-gray-300 mt-[30px] rounded-lg shadow-md p-4 flex items-center">
            <input
              type="text"
              placeholder="An electronic ballad song about wanting to be with you"
              className="flex-1 p-2 border rounded"
            />
            <button className="ml-4 py-2 px-4 bg-gradient-to-r from-blue-400 to-purple-600 text-white rounded flex items-center">
              Create
              <svg
                width="33"
                height="33"
                viewBox="0 0 33 33"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15.125 9.81308V23.375M15.125 9.81308C17.7276 12.1234 20.0346 13.7558 22.0087 14.6875C22.9538 15.1335 23.8102 15.2188 24.7772 14.7884C27.1908 13.7145 28.875 11.2837 28.875 8.45687C26.2233 10.325 22.9454 9.311 20.1915 7.57004C17.9374 6.14513 16.8105 5.43266 16.3032 5.50501C15.9199 5.55968 15.7139 5.67078 15.4605 5.95954C15.125 6.34172 15.125 7.49884 15.125 9.81308Z"
                  stroke="#F0F0F0"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M15.125 23.375C15.125 26.4125 12.6626 28.875 9.625 28.875C6.58743 28.875 4.125 26.4125 4.125 23.375C4.125 20.3375 6.58743 17.875 9.625 17.875C12.6626 17.875 15.125 20.3375 15.125 23.375Z"
                  stroke="#F0F0F0"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
          {/* Recent Creations */}
          <div className="mt-6 ">
            {/* <h3 className="text-gray-700 font-semibold">Recent Creation</h3> */}
            <div className="mt-4 space-y-4">
              <div className="bg-gradient-to-r from-blue-400 to-purple-600 rounded-lg shadow-md p-4 flex items-center">
                <img
                  src="https://s3-alpha-sig.figma.com/img/8f3a/7b51/71172a0a5a6735fa66f19499fb9dab54?Expires=1721001600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M1ZuDrKQJqX0Aop9ppC43uCUNcGpJxFWcoz05FeQELPkqFBupGFTDSDiqXyzGL1-fL3Hcxv-1SDPUxCJZRJHsteiDBEvcJ2XKKstMo4b07zkPewJtUZFlgGjFzXrlV3dtzclsXUQL2SCvugaovmUgRSuKpDWYcjZNgXmXTfR9FyLQJ7UyvwkNpBr0TnSqTyqxEisjpWQWhXRCASQJSpXzMgbPFR96EwHV3WMRWjv2M2j3WkoD2EY4GUHqIWbyxPRFyO4DNAW6qPTFSSfzqTX25cAb1OnGOpQXKvBJmpAkll95AG7NO778ljs4mTRvavHSiQ09OMVwOHM06cqEQ8FtA__"
                  alt="cover"
                  className="w-12 h-12 rounded"
                />
                <div className="ml-4">
                  <h4 className="text-white">Whispers in the Wind</h4>
                  <p className="text-white text-sm">
                    bossa nova, uk drill, electric piano, male singer, lofi
                    song, best song
                  </p>
                </div>
                <div className="ml-auto flex space-x-2 items-center">
                  <span className="text-white">03:09</span>
                  <button className="text-white">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                      />
                    </svg>
                  </button>
                  <button className="text-white">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                      />
                    </svg>
                  </button>
                  <button className="text-white">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              {/* Repeat the above div for more recent creations */}
            </div>
          </div>
          <div className="overflow-y max-h-screen">
            <div className="mt-6">
              <h3 className="text-gray-700 font-semibold">Recent Creation</h3>
              <div className="mt-4 space-y-4">
                <div className="bg-gradient-to-r from-blue-400 to-purple-600 rounded-lg shadow-md p-4 flex items-center">
                  <img
                    src="https://s3-alpha-sig.figma.com/img/8f3a/7b51/71172a0a5a6735fa66f19499fb9dab54?Expires=1721001600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M1ZuDrKQJqX0Aop9ppC43uCUNcGpJxFWcoz05FeQELPkqFBupGFTDSDiqXyzGL1-fL3Hcxv-1SDPUxCJZRJHsteiDBEvcJ2XKKstMo4b07zkPewJtUZFlgGjFzXrlV3dtzclsXUQL2SCvugaovmUgRSuKpDWYcjZNgXmXTfR9FyLQJ7UyvwkNpBr0TnSqTyqxEisjpWQWhXRCASQJSpXzMgbPFR96EwHV3WMRWjv2M2j3WkoD2EY4GUHqIWbyxPRFyO4DNAW6qPTFSSfzqTX25cAb1OnGOpQXKvBJmpAkll95AG7NO778ljs4mTRvavHSiQ09OMVwOHM06cqEQ8FtA__"
                    alt="cover"
                    className="w-12 h-12 rounded"
                  />
                  <div className="ml-4">
                    <h4 className="text-white">Whispers in the Wind</h4>
                    <p className="text-white text-sm">
                      bossa nova, uk drill, electric piano, male singer, lofi
                      song, best song
                    </p>
                  </div>
                  <div className="ml-auto flex space-x-2 items-center">
                    <span className="text-white">03:09</span>
                    <button className="text-white">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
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
                    </button>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
            <div className="mt-6">
              <div className="mt-4 space-y-4">
                <div className="bg-gradient-to-r from-blue-400 to-purple-600 rounded-lg shadow-md p-4 flex items-center">
                  <img
                    src="https://s3-alpha-sig.figma.com/img/8f3a/7b51/71172a0a5a6735fa66f19499fb9dab54?Expires=1721001600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M1ZuDrKQJqX0Aop9ppC43uCUNcGpJxFWcoz05FeQELPkqFBupGFTDSDiqXyzGL1-fL3Hcxv-1SDPUxCJZRJHsteiDBEvcJ2XKKstMo4b07zkPewJtUZFlgGjFzXrlV3dtzclsXUQL2SCvugaovmUgRSuKpDWYcjZNgXmXTfR9FyLQJ7UyvwkNpBr0TnSqTyqxEisjpWQWhXRCASQJSpXzMgbPFR96EwHV3WMRWjv2M2j3WkoD2EY4GUHqIWbyxPRFyO4DNAW6qPTFSSfzqTX25cAb1OnGOpQXKvBJmpAkll95AG7NO778ljs4mTRvavHSiQ09OMVwOHM06cqEQ8FtA__"
                    alt="cover"
                    className="w-12 h-12 rounded"
                  />
                  <div className="ml-4">
                    <h4 className="text-white">Whispers in the Wind</h4>
                    <p className="text-white text-sm">
                      bossa nova, uk drill, electric piano, male singer, lofi
                      song, best song
                    </p>
                  </div>
                  <div className="ml-auto flex space-x-2 items-center">
                    <span className="text-white">03:09</span>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
          </div>
          <div className="overflow-y max-h-screen">
            <div className="mt-6">
              <h3 className="text-gray-700 font-semibold">Recent Creation</h3>
              <div className="mt-4 space-y-4">
                <div className="bg-gradient-to-r from-blue-400 to-purple-600 rounded-lg shadow-md p-4 flex items-center">
                  <img
                    src="https://s3-alpha-sig.figma.com/img/8f3a/7b51/71172a0a5a6735fa66f19499fb9dab54?Expires=1721001600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M1ZuDrKQJqX0Aop9ppC43uCUNcGpJxFWcoz05FeQELPkqFBupGFTDSDiqXyzGL1-fL3Hcxv-1SDPUxCJZRJHsteiDBEvcJ2XKKstMo4b07zkPewJtUZFlgGjFzXrlV3dtzclsXUQL2SCvugaovmUgRSuKpDWYcjZNgXmXTfR9FyLQJ7UyvwkNpBr0TnSqTyqxEisjpWQWhXRCASQJSpXzMgbPFR96EwHV3WMRWjv2M2j3WkoD2EY4GUHqIWbyxPRFyO4DNAW6qPTFSSfzqTX25cAb1OnGOpQXKvBJmpAkll95AG7NO778ljs4mTRvavHSiQ09OMVwOHM06cqEQ8FtA__"
                    alt="cover"
                    className="w-12 h-12 rounded"
                  />
                  <div className="ml-4">
                    <h4 className="text-white">Whispers in the Wind</h4>
                    <p className="text-white text-sm">
                      bossa nova, uk drill, electric piano, male singer, lofi
                      song, best song
                    </p>
                  </div>
                  <div className="ml-auto flex space-x-2 items-center">
                    <span className="text-white">03:09</span>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
            <div className="mt-6">
              <div className="mt-4 space-y-4">
                <div className="bg-gradient-to-r from-blue-400 to-purple-600 rounded-lg shadow-md p-4 flex items-center">
                  <img
                    src="https://via.placeholder.com/50"
                    alt="cover"
                    className="w-12 h-12 rounded"
                  />
                  <div className="ml-4">
                    <h4 className="text-white">Whispers in the Wind</h4>
                    <p className="text-white text-sm">
                      bossa nova, uk drill, electric piano, male singer, lofi
                      song, best song
                    </p>
                  </div>
                  <div className="ml-auto flex space-x-2 items-center">
                    <span className="text-white">03:09</span>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                    <button className="text-white">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                {/* Repeat the above div for more recent creations */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Player */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-pink-500 to-purple-600 p-4 flex items-center justify-between">
        <div className="flex items-center">
          <img
            src="https://s3-alpha-sig.figma.com/img/8f3a/7b51/71172a0a5a6735fa66f19499fb9dab54?Expires=1721001600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M1ZuDrKQJqX0Aop9ppC43uCUNcGpJxFWcoz05FeQELPkqFBupGFTDSDiqXyzGL1-fL3Hcxv-1SDPUxCJZRJHsteiDBEvcJ2XKKstMo4b07zkPewJtUZFlgGjFzXrlV3dtzclsXUQL2SCvugaovmUgRSuKpDWYcjZNgXmXTfR9FyLQJ7UyvwkNpBr0TnSqTyqxEisjpWQWhXRCASQJSpXzMgbPFR96EwHV3WMRWjv2M2j3WkoD2EY4GUHqIWbyxPRFyO4DNAW6qPTFSSfzqTX25cAb1OnGOpQXKvBJmpAkll95AG7NO778ljs4mTRvavHSiQ09OMVwOHM06cqEQ8FtA__"
            alt="cover"
            className="w-12 h-12 rounded"
          />
          <div className="ml-4 text-white">
            <h4>Magenta Riddim</h4>
            <p>DJ Snake</p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.3335 4.75794V11.3334M7.3335 4.75794C8.59536 5.87807 9.7139 6.66955 10.671 7.12128C11.1293 7.33755 11.5445 7.37888 12.0134 7.17022C13.1836 6.64954 14.0002 5.47094 14.0002 4.10038C12.7145 5.00616 11.1252 4.5145 9.78996 3.6704C8.6971 2.97954 8.1507 2.6341 7.90476 2.66918C7.7189 2.69568 7.61903 2.74955 7.49616 2.88956C7.3335 3.07486 7.3335 3.63588 7.3335 4.75794Z"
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
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="text-white">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
              />
            </svg>
          </button>
          {/* <button className="text-white">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
              />
            </svg>
          </button> */}
          <svg
            width="511"
            height="32"
            viewBox="0 0 511 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M174.761 16H424"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <ellipse cx="180.979" cy="16" rx="6.97871" ry="7" fill="white" />
            <path
              d="M434.992 16.096C434.992 14.2613 435.291 12.832 435.888 11.808C436.485 10.7733 437.531 10.256 439.024 10.256C440.507 10.256 441.547 10.7733 442.144 11.808C442.741 12.832 443.04 14.2613 443.04 16.096C443.04 17.9627 442.741 19.4133 442.144 20.448C441.547 21.4827 440.507 22 439.024 22C437.531 22 436.485 21.4827 435.888 20.448C435.291 19.4133 434.992 17.9627 434.992 16.096ZM441.6 16.096C441.6 15.168 441.536 14.384 441.408 13.744C441.291 13.0933 441.04 12.5707 440.656 12.176C440.283 11.7813 439.739 11.584 439.024 11.584C438.299 11.584 437.744 11.7813 437.36 12.176C436.987 12.5707 436.736 13.0933 436.608 13.744C436.491 14.384 436.432 15.168 436.432 16.096C436.432 17.056 436.491 17.8613 436.608 18.512C436.736 19.1627 436.987 19.6853 437.36 20.08C437.744 20.4747 438.299 20.672 439.024 20.672C439.739 20.672 440.283 20.4747 440.656 20.08C441.04 19.6853 441.291 19.1627 441.408 18.512C441.536 17.8613 441.6 17.056 441.6 16.096ZM452.415 11.696H446.799V15.344C447.044 15.0027 447.407 14.7253 447.887 14.512C448.367 14.288 448.884 14.176 449.439 14.176C450.324 14.176 451.044 14.3627 451.599 14.736C452.154 15.0987 452.548 15.5733 452.783 16.16C453.028 16.736 453.151 17.3493 453.151 18C453.151 18.768 453.007 19.456 452.719 20.064C452.431 20.672 451.988 21.152 451.391 21.504C450.804 21.856 450.074 22.032 449.199 22.032C448.079 22.032 447.172 21.744 446.479 21.168C445.786 20.592 445.364 19.824 445.215 18.864H446.639C446.778 19.472 447.071 19.9467 447.519 20.288C447.967 20.6293 448.532 20.8 449.215 20.8C450.058 20.8 450.692 20.5493 451.119 20.048C451.546 19.536 451.759 18.864 451.759 18.032C451.759 17.2 451.546 16.56 451.119 16.112C450.692 15.6533 450.063 15.424 449.231 15.424C448.666 15.424 448.17 15.5627 447.743 15.84C447.327 16.1067 447.023 16.4747 446.831 16.944H445.455V10.416H452.415V11.696ZM455.79 22.096C455.512 22.096 455.278 22 455.086 21.808C454.894 21.616 454.798 21.3813 454.798 21.104C454.798 20.8267 454.894 20.592 455.086 20.4C455.278 20.208 455.512 20.112 455.79 20.112C456.056 20.112 456.28 20.208 456.462 20.4C456.654 20.592 456.75 20.8267 456.75 21.104C456.75 21.3813 456.654 21.616 456.462 21.808C456.28 22 456.056 22.096 455.79 22.096ZM455.79 15.248C455.512 15.248 455.278 15.152 455.086 14.96C454.894 14.768 454.798 14.5333 454.798 14.256C454.798 13.9787 454.894 13.744 455.086 13.552C455.278 13.36 455.512 13.264 455.79 13.264C456.056 13.264 456.28 13.36 456.462 13.552C456.654 13.744 456.75 13.9787 456.75 14.256C456.75 14.5333 456.654 14.768 456.462 14.96C456.28 15.152 456.056 15.248 455.79 15.248ZM458.316 20.832C459.671 19.744 460.732 18.8533 461.5 18.16C462.268 17.456 462.913 16.7253 463.436 15.968C463.969 15.2 464.236 14.448 464.236 13.712C464.236 13.0187 464.065 12.4747 463.724 12.08C463.393 11.6747 462.855 11.472 462.108 11.472C461.383 11.472 460.817 11.7013 460.412 12.16C460.017 12.608 459.804 13.2107 459.772 13.968H458.364C458.407 12.7733 458.769 11.8507 459.452 11.2C460.135 10.5493 461.015 10.224 462.092 10.224C463.191 10.224 464.06 10.528 464.7 11.136C465.351 11.744 465.676 12.5813 465.676 13.648C465.676 14.5333 465.409 15.3973 464.876 16.24C464.353 17.072 463.756 17.808 463.084 18.448C462.412 19.0773 461.553 19.8133 460.508 20.656H466.012V21.872H458.316V20.832ZM467.343 19.424V18.32L472.959 10.544H474.703V18.16H476.303V19.424H474.703V22H473.263V19.424H467.343ZM473.327 12.064L469.023 18.16H473.327V12.064Z"
              fill="white"
            />
            <path
              d="M120.992 16.096C120.992 14.2613 121.291 12.832 121.888 11.808C122.485 10.7733 123.531 10.256 125.024 10.256C126.507 10.256 127.547 10.7733 128.144 11.808C128.741 12.832 129.04 14.2613 129.04 16.096C129.04 17.9627 128.741 19.4133 128.144 20.448C127.547 21.4827 126.507 22 125.024 22C123.531 22 122.485 21.4827 121.888 20.448C121.291 19.4133 120.992 17.9627 120.992 16.096ZM127.6 16.096C127.6 15.168 127.536 14.384 127.408 13.744C127.291 13.0933 127.04 12.5707 126.656 12.176C126.283 11.7813 125.739 11.584 125.024 11.584C124.299 11.584 123.744 11.7813 123.36 12.176C122.987 12.5707 122.736 13.0933 122.608 13.744C122.491 14.384 122.432 15.168 122.432 16.096C122.432 17.056 122.491 17.8613 122.608 18.512C122.736 19.1627 122.987 19.6853 123.36 20.08C123.744 20.4747 124.299 20.672 125.024 20.672C125.739 20.672 126.283 20.4747 126.656 20.08C127.04 19.6853 127.291 19.1627 127.408 18.512C127.536 17.8613 127.6 17.056 127.6 16.096ZM131.039 16.096C131.039 14.2613 131.338 12.832 131.935 11.808C132.532 10.7733 133.578 10.256 135.071 10.256C136.554 10.256 137.594 10.7733 138.191 11.808C138.788 12.832 139.087 14.2613 139.087 16.096C139.087 17.9627 138.788 19.4133 138.191 20.448C137.594 21.4827 136.554 22 135.071 22C133.578 22 132.532 21.4827 131.935 20.448C131.338 19.4133 131.039 17.9627 131.039 16.096ZM137.647 16.096C137.647 15.168 137.583 14.384 137.455 13.744C137.338 13.0933 137.087 12.5707 136.703 12.176C136.33 11.7813 135.786 11.584 135.071 11.584C134.346 11.584 133.791 11.7813 133.407 12.176C133.034 12.5707 132.783 13.0933 132.655 13.744C132.538 14.384 132.479 15.168 132.479 16.096C132.479 17.056 132.538 17.8613 132.655 18.512C132.783 19.1627 133.034 19.6853 133.407 20.08C133.791 20.4747 134.346 20.672 135.071 20.672C135.786 20.672 136.33 20.4747 136.703 20.08C137.087 19.6853 137.338 19.1627 137.455 18.512C137.583 17.8613 137.647 17.056 137.647 16.096ZM141.79 22.096C141.512 22.096 141.278 22 141.086 21.808C140.894 21.616 140.798 21.3813 140.798 21.104C140.798 20.8267 140.894 20.592 141.086 20.4C141.278 20.208 141.512 20.112 141.79 20.112C142.056 20.112 142.28 20.208 142.462 20.4C142.654 20.592 142.75 20.8267 142.75 21.104C142.75 21.3813 142.654 21.616 142.462 21.808C142.28 22 142.056 22.096 141.79 22.096ZM141.79 15.248C141.512 15.248 141.278 15.152 141.086 14.96C140.894 14.768 140.798 14.5333 140.798 14.256C140.798 13.9787 140.894 13.744 141.086 13.552C141.278 13.36 141.512 13.264 141.79 13.264C142.056 13.264 142.28 13.36 142.462 13.552C142.654 13.744 142.75 13.9787 142.75 14.256C142.75 14.5333 142.654 14.768 142.462 14.96C142.28 15.152 142.056 15.248 141.79 15.248ZM144.492 16.096C144.492 14.2613 144.791 12.832 145.388 11.808C145.985 10.7733 147.031 10.256 148.524 10.256C150.007 10.256 151.047 10.7733 151.644 11.808C152.241 12.832 152.54 14.2613 152.54 16.096C152.54 17.9627 152.241 19.4133 151.644 20.448C151.047 21.4827 150.007 22 148.524 22C147.031 22 145.985 21.4827 145.388 20.448C144.791 19.4133 144.492 17.9627 144.492 16.096ZM151.1 16.096C151.1 15.168 151.036 14.384 150.908 13.744C150.791 13.0933 150.54 12.5707 150.156 12.176C149.783 11.7813 149.239 11.584 148.524 11.584C147.799 11.584 147.244 11.7813 146.86 12.176C146.487 12.5707 146.236 13.0933 146.108 13.744C145.991 14.384 145.932 15.168 145.932 16.096C145.932 17.056 145.991 17.8613 146.108 18.512C146.236 19.1627 146.487 19.6853 146.86 20.08C147.244 20.4747 147.799 20.672 148.524 20.672C149.239 20.672 149.783 20.4747 150.156 20.08C150.54 19.6853 150.791 19.1627 150.908 18.512C151.036 17.8613 151.1 17.056 151.1 16.096ZM154.539 16.096C154.539 14.2613 154.838 12.832 155.435 11.808C156.032 10.7733 157.078 10.256 158.571 10.256C160.054 10.256 161.094 10.7733 161.691 11.808C162.288 12.832 162.587 14.2613 162.587 16.096C162.587 17.9627 162.288 19.4133 161.691 20.448C161.094 21.4827 160.054 22 158.571 22C157.078 22 156.032 21.4827 155.435 20.448C154.838 19.4133 154.539 17.9627 154.539 16.096ZM161.147 16.096C161.147 15.168 161.083 14.384 160.955 13.744C160.838 13.0933 160.587 12.5707 160.203 12.176C159.83 11.7813 159.286 11.584 158.571 11.584C157.846 11.584 157.291 11.7813 156.907 12.176C156.534 12.5707 156.283 13.0933 156.155 13.744C156.038 14.384 155.979 15.168 155.979 16.096C155.979 17.056 156.038 17.8613 156.155 18.512C156.283 19.1627 156.534 19.6853 156.907 20.08C157.291 20.4747 157.846 20.672 158.571 20.672C159.286 20.672 159.83 20.4747 160.203 20.08C160.587 19.6853 160.838 19.1627 160.955 18.512C161.083 17.8613 161.147 17.056 161.147 16.096Z"
              fill="white"
            />
            <path
              d="M503.388 7L504.391 7.97574C504.839 8.41165 505.063 8.62961 504.984 8.81481C504.906 9 504.589 9 503.955 9H496.194C492.221 9 489 12.134 489 16C489 17.4872 489.477 18.8662 490.289 20"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M494.612 25L493.609 24.0243C493.161 23.5883 492.937 23.3704 493.016 23.1852C493.094 23 493.411 23 494.045 23H501.806C505.779 23 509 19.866 509 16C509 14.5128 508.523 13.1338 507.711 12"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8.06492 16.6258C8.31931 17.8374 9.67295 18.7077 12.3802 20.4481C15.3247 22.3411 16.797 23.2876 17.9895 22.9229C18.3934 22.7994 18.7654 22.5823 19.0777 22.2876C20 21.4178 20 19.6118 20 16C20 12.3882 20 10.5822 19.0777 9.71235C18.7654 9.41773 18.3934 9.20057 17.9895 9.07707C16.797 8.71243 15.3247 9.6589 12.3802 11.5519C9.67295 13.2923 8.31931 14.1626 8.06492 15.3742C7.97836 15.7865 7.97836 16.2135 8.06492 16.6258Z"
              stroke="white"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              d="M4 8V24"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <path
              d="M91.9351 16.6258C91.6807 17.8374 90.327 18.7077 87.6198 20.4481C84.6753 22.3411 83.203 23.2876 82.0105 22.9229C81.6066 22.7994 81.2346 22.5823 80.9223 22.2876C80 21.4178 80 19.6118 80 16C80 12.3882 80 10.5822 80.9223 9.71235C81.2346 9.41773 81.6066 9.20057 82.0105 9.07707C83.203 8.71243 84.6753 9.6589 87.6198 11.5519C90.327 13.2923 91.6807 14.1626 91.9351 15.3742C92.0216 15.7865 92.0216 16.2135 91.9351 16.6258Z"
              stroke="white"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              d="M96 9V23"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <circle cx="50" cy="16" r="16" fill="white" />
            <path
              d="M42 11C42 9.58579 42 8.87868 42.4393 8.43934C42.8787 8 43.5858 8 45 8C46.4142 8 47.1213 8 47.5607 8.43934C48 8.87868 48 9.58579 48 11V21C48 22.4142 48 23.1213 47.5607 23.5607C47.1213 24 46.4142 24 45 24C43.5858 24 42.8787 24 42.4393 23.5607C42 23.1213 42 22.4142 42 21V11Z"
              stroke="#753DC1"
              stroke-width="1.5"
            />
            <path
              d="M52 11C52 9.58579 52 8.87868 52.4393 8.43934C52.8787 8 53.5858 8 55 8C56.4142 8 57.1213 8 57.5607 8.43934C58 8.87868 58 9.58579 58 11V21C58 22.4142 58 23.1213 57.5607 23.5607C57.1213 24 56.4142 24 55 24C53.5858 24 52.8787 24 52.4393 23.5607C52 23.1213 52 22.4142 52 21V11Z"
              stroke="#753DC1"
              stroke-width="1.5"
            />
          </svg>

          <div className="text-white">05:24</div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="text-white">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
              />
            </svg>
          </button>
          <button className="text-white">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.752 11.168l-2.44 4.485a1.5 1.5 0 01-2.624 0l-2.44-4.485a1.5 1.5 0 011.312-2.335h4.88a1.5 1.5 0 011.312 2.335z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 6h.01M9 2h6v6a2 2 0 11-4 0V2z"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};

export default CreateSection;
