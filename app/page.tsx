import ArtistCard from "@/components/ArtistCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white">
      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-20 text-center">
        <h1 className="text-6xl font-extrabold">
          🇺🇦 Пісні українця
        </h1>

        <p className="mt-6 max-w-2xl text-xl text-gray-400">
          Найкращі українські пісні в одному місці
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-20 md:grid-cols-3">

        <ArtistCard
          artist="MOLFAR"
          song="Дід Іван"
          image="/artists/molfar.jpg"
          youtube="https://music.youtube.com/watch?v=iE1MTEGXwS8&si=CgUrLocu5wRmOdbM"
          spotify="https://open.spotify.com/track/3GPB2P38njSBh3zZYfD7gL?si=Y2SmArOcS-WqbyEpgNRIrA&utm_source=copy-link"
          tiktok="https://www.tiktok.com/@molfar0432?_r=1&_t=ZS-98TXNvW4GzE"
        />

        <ArtistCard
          artist="NARODOVEC"
          song="Кукуруза Круза"
          image="/artists/narodovec.jpg"
          youtube="https://music.youtube.com/watch?v=PzUJDKvxjEE&si=LfHGcV0QHrdEvsse"
          spotify="https://open.spotify.com/track/5apn3FqPRBestTvLM1Nlun?si=twhQWq2VTfeXomQ5aSAsOw&utm_source=copy-link"
          tiktok="https://www.tiktok.com/@narodovec7?_r=1&_t=ZS-98TXQ4mTCom"
        />

        <ArtistCard
          artist="LunaVera"
          song="На Шкірі"
          image="/artists/lunavera.jpg"
          youtube="https://music.youtube.com/watch?v=U8OmgnwcJPM&si=n4gsfN8Y7IOqQA8b"
          spotify="https://open.spotify.com/track/75tBqmqAgJV41EuV2O8w0R?si=80ZRsKjrTrim6XSJESLNDQ&utm_source=copy-link"
          tiktok="https://www.tiktok.com/@_your_520?_r=1&_t=ZS-98TXRgFi75o"
        />

      </section>
    </main>
  );
}