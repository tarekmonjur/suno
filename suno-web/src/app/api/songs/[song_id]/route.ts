import { PrepareApiResponse } from '@/shared/utils';
import { NextResponse } from 'next/server';
import { getSongDetails } from '@/app/api/songs/songs.service';
import { IsAuthenticated } from '@/app/api/helpers';

export async function GET({ params }: { params: { song_id: string } }) {
  try {
    await IsAuthenticated();
    const songId = params?.song_id;
    const song = await getSongDetails(songId);
    return NextResponse.json({ song });
  } catch (error) {
    return PrepareApiResponse.errorsResponse(error);
  }
}
