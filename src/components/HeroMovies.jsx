import Image from "next/image";
import Link from "next/link";

const HeroMovies = ({ movies }) => {
  return (
    <section className="flex flex-col md:flex-row h-auto md:h-[70vh] overflow-hidden">
      {movies.map(
        ({ id, title, vote_average, overview, backdrop_path }) => (
          <Link
            href={`/movie/${id}`}
            key={id}
            className="group relative h-[40vh] md:h-auto md:flex-1 block md:hover:flex-[1.2] transition-all duration-500"
          >
            <Image
              src={`https://image.tmdb.org/t/p/original${backdrop_path}`}
              alt={title}
              fill
              className="object-cover brightness-50"
            />

            <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
              <h1 className="text-2xl md:text-3xl font-bold">
                {title}
              </h1>

              <p className="text-sm md:text-base text-[#E8D8B5] font-semibold mt-2">
                🌟 {vote_average.toFixed(1)}
              </p>

              <p className="hidden md:block opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 transition-all duration-500 overflow-hidden text-gray-300 text-sm mt-4">
                {overview}
              </p>
            </div>
          </Link>
        )
      )}
    </section>
  );
};

export default HeroMovies;