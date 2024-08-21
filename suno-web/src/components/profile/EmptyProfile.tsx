'use client';
import { LightIcon, AddPlaylistIcon } from '@/components/common/Icons';
import { useRouter } from 'next/navigation';

const EmptyProfile = ({ ownProfile = false }: { ownProfile?: boolean }) => {
  const route = useRouter();
  return (
    <div className="relative flex w-full justify-center">
      <div className="absolute grid w-full translate-y-1/2 items-center justify-center text-center xs:top-24 sm:top-24 md:top-28">
        <p className="text-2xl font-light xs:text-base sm:text-base md:text-lg lg:text-2xl">
          The Profile is Empty Now.
        </p>

        <div className="mt-5 flex justify-center gap-4">
          {ownProfile ? (
            <button
              className="flex items-center gap-1 rounded bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-4 py-2 text-white"
              onClick={() => route.push(`/create`)}
            >
              <LightIcon />
              <span>Create</span>
            </button>
          ) : (
            <button
              className="flex items-center gap-1 rounded bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-4 py-2 text-white"
              onClick={() => route.push(`/song`)}
            >
              <LightIcon />
              <span>Songs</span>
            </button>
          )}

          {ownProfile ? (
            <button
              className="flex items-center gap-1 rounded bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-4 py-2 text-white"
              onClick={() => route.push(`/playlists`)}
            >
              <AddPlaylistIcon size={24} />
              <span>Playlists</span>
            </button>
          ) : (
            <button
              className="flex items-center gap-1 rounded bg-gradient-to-r from-custom-pink via-custom-purple to-custom-blue bg-cover px-4 py-2 text-white"
              onClick={() => route.push(`/playlist`)}
            >
              <AddPlaylistIcon size={24} />
              <span>Playlists</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmptyProfile;
