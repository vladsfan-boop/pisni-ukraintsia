type ArtistCardProps = {
  artist: string;
  song: string;
  youtube: string;
  spotify: string;
  tiktok: string;
};

export default function ArtistCard({
  artist,
  song,
  youtube,
  spotify,
  tiktok,
}: ArtistCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-xl transition hover:-translate-y-1 hover:border-red-500">
      <div className="flex h-72 items-center justify-center bg-gradient-to-br from-red-700 to-red-900">
        <span className="text-7xl font-bold">
          {artist.charAt(0)}
        </span>
      </div>

      <div className="p-6">
        <h2 className="text-2xl font-bold">{artist}</h2>

        <p className="mt-2 text-gray-400">{song}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-red-600 px-4 py-2 hover:bg-red-700"
          >
            YouTube
          </a>

          <a
            href={spotify}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-green-600 px-4 py-2 hover:bg-green-700"
          >
            Spotify
          </a>

          <a
            href={tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-gray-700 px-4 py-2 hover:bg-gray-600"
          >
            TikTok
          </a>
        </div>
      </div>
    </div>
  );
}