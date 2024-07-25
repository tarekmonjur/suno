
import { EditIcon, LikeIcon, PlayIcon } from '../ui/icons';



const MusicSection = ({ isEdit = false }) => {
  return (
    <div className=" bg-gradient-to-r from-[#E2335E] via-[#3E41F1] to-[#24AFD4] rounded-lg shadow-md p-4 flex items-center fl">
      <div>
        <img
          src="/assets/img/musicLyrics.jpeg"
          alt="cover"
          className="w-[120px] h-[88px] rounded"
        />
        <div>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_603_36328)">
              <path d="M8.00016 14.6666C11.6821 14.6666 14.6668 11.6818 14.6668 7.99992C14.6668 4.31802 11.6821 1.33325 8.00016 1.33325C4.31826 1.33325 1.3335 4.31802 1.3335 7.99992C1.3335 11.6818 4.31826 14.6666 8.00016 14.6666Z" stroke="white" stroke-width="1.5" />
              <path d="M8 5.33325V7.99992L9.33333 9.33325" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </g>
            <defs>
              <clipPath id="clip0_603_36328">
                <rect width="16" height="16" fill="white" />
              </clipPath>
            </defs>
          </svg>
          <span>03:09</span>
        </div>
      </div>


      <div className="ml-4">
        <div className=" relative left-[45%] sm:left-[65%] top-[1.5rem] mr-[40px] md:mr-[6rem] md:relative md:left-[11rem]">
          <LikeIcon />
        </div>
        <h4 className="text-white">Whispers in the Wind</h4>

        <p className="text-white text-sm">
          bossa nova, uk drill, electric piano, male singer, lofi song, best
          song
        </p>
      </div>
      <div className="ml-auto flex space-x-2 items-center">
        {/* <span className="text-white">03:09</span> */}
        {isEdit && (<button className="text-white">
          <EditIcon />

        </button>)}
        <button className="text-white relative bottom-8 left-12">
          <svg
            width="24"
            height="5"
            viewBox="0 0 24 5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse cx="2.6087" cy="2.5" rx="2.6087" ry="2.5" fill="white" />
            <ellipse cx="12.0003" cy="2.5" rx="2.6087" ry="2.5" fill="white" />
            <ellipse cx="21.3909" cy="2.5" rx="2.6087" ry="2.5" fill="white" />
          </svg>
        </button>
        <button>
          <PlayIcon />
        </button>

      </div>
    </div>
  );
};

export default MusicSection;
