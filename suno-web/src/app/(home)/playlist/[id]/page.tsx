import PlaylistDetails from './PlaylistDetails';

export default function Page({ params }: { params: { id: string } }) {
  return <PlaylistDetails params={params} />;
}
