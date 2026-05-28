import Image from "next/image";
import Link from "next/link";

const MovieCard = ({
  title,
  release_date,
  vote_average,
  id,
  poster_path,
}) => {
  const IMAGE_URL = `https://image.tmdb.org/t/p/w500${poster_path}`;

  return (
    <article className="group relative bg-[#181818] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 w-[220px] md:w-[250px] flex-shrink-0 border border-[#2a2a2a]">
      
      <div className="absolute top-3 right-3 z-10 bg-black/70 backdrop-blur-sm text-[#E8D8B5] px-3 py-1 rounded-full font-semibold text-sm flex items-center gap-1">
        🌟 {vote_average.toFixed(1)}
      </div>

      <div className="overflow-hidden">
        <Image
          src={IMAGE_URL}
          alt={title}
          width={250}
          height={320}
          className="w-full h-[280px] md:h-[320px] object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-4 flex flex-col gap-2 h-[150px] md:h-[165px]">
        
        <h2 className="text-[#E8D8B5] font-bold text-sm md:text-base line-clamp-2 min-h-[40px]">
          {title}
        </h2>

        <p className="text-gray-400 text-sm">
          🗓 {release_date}
        </p>

        <Link
          href={`/movie/${id}`}
          className="mt-auto bg-[#E8D8B5] hover:bg-[#D6C6A5] text-black font-semibold text-center py-2 rounded-lg transition-all"
        >
          Ver detalle
        </Link>

      </div>
    </article>
  );
};

export default MovieCard;