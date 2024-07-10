import { LikeIcon } from "../ui/icons"


const MusicSection = () => {

    return(
        <div className="bg-gradient-to-r from-blue-400 to-purple-600 rounded-lg shadow-md p-4 flex items-center">
                <img
                  src="https://s3-alpha-sig.figma.com/img/8f3a/7b51/71172a0a5a6735fa66f19499fb9dab54?Expires=1721001600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M1ZuDrKQJqX0Aop9ppC43uCUNcGpJxFWcoz05FeQELPkqFBupGFTDSDiqXyzGL1-fL3Hcxv-1SDPUxCJZRJHsteiDBEvcJ2XKKstMo4b07zkPewJtUZFlgGjFzXrlV3dtzclsXUQL2SCvugaovmUgRSuKpDWYcjZNgXmXTfR9FyLQJ7UyvwkNpBr0TnSqTyqxEisjpWQWhXRCASQJSpXzMgbPFR96EwHV3WMRWjv2M2j3WkoD2EY4GUHqIWbyxPRFyO4DNAW6qPTFSSfzqTX25cAb1OnGOpQXKvBJmpAkll95AG7NO778ljs4mTRvavHSiQ09OMVwOHM06cqEQ8FtA__"
                  alt="cover"
                  className="w-12 h-12 rounded"
                />
                <div className="ml-4">
                  <div className=" relative left-[45%] top-[1.5rem] mr-[40px]">
                   <LikeIcon />
                  </div>
                  <h4 className="text-white">Whispers in the Wind</h4>

                  <p className="text-white text-sm">
                    bossa nova, uk drill, electric piano, male singer, lofi
                    song, best song
                  </p>
                </div>
                <div className="ml-auto flex space-x-2 items-center">
                  {/* <span className="text-white">03:09</span> */}
                  <button className="text-white"></button>
                  <button className="text-white relative bottom-8 left-12">
                    <svg
                      width="24"
                      height="5"
                      viewBox="0 0 24 5"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <ellipse
                        cx="2.6087"
                        cy="2.5"
                        rx="2.6087"
                        ry="2.5"
                        fill="white"
                      />
                      <ellipse
                        cx="12.0003"
                        cy="2.5"
                        rx="2.6087"
                        ry="2.5"
                        fill="white"
                      />
                      <ellipse
                        cx="21.3909"
                        cy="2.5"
                        rx="2.6087"
                        ry="2.5"
                        fill="white"
                      />
                    </svg>
                  </button>
                  <button className="text-white">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="20" cy="20" r="20" fill="white" />
                      <path
                        d="M26.8906 20.846C26.5371 22.189 24.8667 23.138 21.5257 25.0361C18.296 26.8709 16.6812 27.7884 15.3798 27.4196C14.8418 27.2671 14.3516 26.9776 13.9562 26.5787C13 25.6139 13 23.7426 13 20C13 16.2574 13 14.3861 13.9562 13.4213C14.3516 13.0225 14.8418 12.7329 15.3798 12.5804C16.6812 12.2117 18.296 13.1291 21.5257 14.9639C24.8667 16.862 26.5371 17.811 26.8906 19.154C27.0365 19.7084 27.0365 20.2916 26.8906 20.846Z"
                        stroke="url(#paint0_linear_603_36332)"
                        stroke-width="2"
                        stroke-linejoin="round"
                      />
                      <defs>
                        <linearGradient
                          id="paint0_linear_603_36332"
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
                  </button>
                </div>
              </div>
    )
}

export default MusicSection