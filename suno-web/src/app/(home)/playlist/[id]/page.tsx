import { Metadata, ResolvingMetadata } from 'next/types';
import PlaylistDetails from './PlaylistDetails';
import { API_BASE_URL } from '@/shared/const';
import { IPlaylistData } from '@/shared/types';

type TProps = {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata(
  { params, searchParams }: TProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  // read route params
  const id = params.id;
  const source = searchParams?.source ?? '';

  // fetch data
  const playlist = (
    await fetch(
      `${API_BASE_URL}/playlists/${id}?meta=true${source ? '&source=true' : ''}`,
    ).then((res) => res.json())
  )?.data as IPlaylistData;

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: `${process.env.APP_DISPLAY_NAME} | ${playlist?.name}`,
    description: playlist?.description,
    openGraph: {
      title: `${process.env.APP_DISPLAY_NAME} | ${playlist?.name}`,
      description: playlist?.description,
      siteName: process.env.APP_DISPLAY_NAME,
      url: `${process.env.NEXT_PUBLIC_API_URL}/playlist/${id}${source ? '?source=true' : ''}`,
      images: [playlist?.image_url ?? '', ...previousImages],
      authors: [playlist?.author?.display_name],
    },
    twitter: {
      title: `${process.env.APP_DISPLAY_NAME} | ${playlist?.name}`,
      description: playlist?.description,
      images: [playlist?.image_url ?? ''],
    },
  };
}

export default function Page({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: any;
}) {
  const source = searchParams?.source ?? '';
  return (
    <>
      <div className="mt-[90px] h-[calc(100vh-90px)] w-full bg-[#F5F5F5] pb-[30px]">
        <PlaylistDetails params={{ ...params, source }} />
      </div>
    </>
  );
}
