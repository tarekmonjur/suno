import { Metadata, ResolvingMetadata } from 'next/types';
import SongDetails from './SongDetails';
import { API_BASE_URL } from '@/shared/const';
import { ISong } from '@/shared/types';

type TProps = {
  params: { song_id: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata(
  { params, searchParams }: TProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  // read route params
  const id = params.song_id;
  const source = searchParams?.source ?? '';
  const title = searchParams?.title ?? '';

  // fetch data
  const song = (
    await fetch(
      `${API_BASE_URL}/songs/${id}?meta=true${source ? `&source=true&title=${title}` : ''}`,
    ).then((res) => res.json())
  )?.data as ISong;

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: `${process.env.APP_DISPLAY_NAME} | ${song?.title}`,
    description: song?.metadata?.gpt_description_prompt,
    openGraph: {
      title: `${process.env.APP_DISPLAY_NAME} | ${song?.title}`,
      description: song?.metadata?.gpt_description_prompt,
      siteName: process.env.APP_DISPLAY_NAME,
      url: `${process.env.NEXT_PUBLIC_API_URL}/song/${id}${source ? `?source=true&title=${title}` : ''}`,
      images: [song?.image_url ?? '', ...previousImages],
      authors: [song?.author?.display_name],
    },
    twitter: {
      title: `${process.env.APP_DISPLAY_NAME} | ${song?.title}`,
      description:
        song?.metadata?.gpt_description_prompt || song?.metadata?.prompt,
      images: [song?.image_url ?? ''],
    },
  };
}

const SongDetailsPage = ({
  params,
  searchParams,
}: {
  params: { song_id: string };
  searchParams: any;
}) => {
  const source = searchParams?.source ?? '';
  const title = searchParams?.title ?? '';
  return (
    <>
      <div className="mt-[90px] w-full bg-[#F5F5F5] pb-[30px]">
        <SongDetails params={{ ...params, source, title }} />
      </div>
    </>
  );
};

export default SongDetailsPage;
