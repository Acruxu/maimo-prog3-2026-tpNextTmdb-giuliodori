import Image from "next/image";
import Link from "next/link";

const MovieDetail = ({
  title,
  overview,
  poster_path,
  backdrop_path,
  genres,
  runtime,
  vote_average,
  release_date,
}) => {
  const POSTER_URL = `https://image.tmdb.org/t/p/w500${poster_path}`;

  const BACKDROP_URL = `https://image.tmdb.org/t/p/original${backdrop_path}`;

  return (
    <section className="min-h-screen bg-black text-white">
      <div className="relative h-[30vh] md:h-[40vh] w-full">
        <Image
          src={BACKDROP_URL}
          alt={title}
          fill
          className="object-cover brightness-50"
        />

        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-black to-transparent
          "
        />
      </div>

      <div
        className="
          max-w-7xl mx-auto
          px-4 md:px-10
          pt-4 pb-12

          flex flex-col md:flex-row
          gap-8 md:gap-10
          items-center md:items-start
        "
      >
        <div
          className="
            relative
            w-[220px] md:w-[300px]
            h-[330px] md:h-[450px]
            flex-shrink-0
          "
        >
          <Image
            src={POSTER_URL}
            alt={title}
            fill
            className="object-cover rounded-xl shadow-2xl"
          />
        </div>

        <div className="flex flex-col gap-8 w-full">
          <div className="w-full">
            <Link
              href="/"
              className="
                text-[#E8D8B5]
                hover:text-white
                transition-all duration-300
                text-sm font-medium
                w-fit
              "
            >
              ← Volver
            </Link>

            <h1
              className="
                text-3xl md:text-5xl
                font-bold
                text-[#E8D8B5]
                mt-4
              "
            >
              {title}
            </h1>

            <div
              className="
                flex flex-wrap gap-4 md:gap-6
                mt-4
                text-[#81878f]
                font-semibold
                text-sm md:text-base
              "
            >
              <p>🗓 {release_date}</p>
              <p>🕒 {runtime} min</p>
              <p>🌟 {vote_average?.toFixed(1)}</p>
            </div>
          </div>

          <div
            className="
              bg-white/5
              border border-white/10
              rounded-2xl
              p-5 md:p-8
              backdrop-blur-sm

              flex flex-col
              gap-8
            "
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Sinopsis
              </h2>

              <p
                className="
                  text-base md:text-lg
                  text-gray-300
                  leading-relaxed
                "
              >
                {overview}
              </p>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-normal mb-4">
                Géneros
              </h2>

              <div className="flex gap-3 flex-wrap">
                {genres?.map((genre) => (
                  <span
                    key={genre.id}
                    className="
                      bg-[#af8c2e]
                      text-white

                      px-4 py-2
                      rounded-full

                      text-sm md:text-base
                      font-medium
                    "
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MovieDetail;