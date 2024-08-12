'use client';

import { AddPlaylistIcon } from '@/components/common/Icons';
import { Loading } from '@/components/common/Loading';

const AddPlaylistButton = ({
  onClick,
  isLoading = false,
}: {
  onClick: () => void;
  isLoading: boolean;
}) => {
  return (
    <button
      className="expert-text-gradient flex w-full flex-col items-center justify-center rounded-lg p-10 text-gray-200 shadow-lg xs:pb-5 xs:pt-5 md:h-full"
      onClick={onClick}
      disabled={isLoading}
    >
      <div className="fa-solid fa-circle-plus text-4xl">
        {!isLoading ? <AddPlaylistIcon /> : <Loading type="btn" size={10} />}
      </div>

      <p className="font-poppins text-xl font-medium">
        {isLoading ? 'Creating...' : 'Create Playlist'}
      </p>
    </button>
  );
};

export default AddPlaylistButton;
