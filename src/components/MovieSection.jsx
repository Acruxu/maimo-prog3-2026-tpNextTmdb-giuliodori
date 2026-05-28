import MovieCard from "./MovieCard";

const MovieSection = ({ id, title, movies }) => {
  return (
    <section
      id={id}
      className="px-4 md:px-6 py-6 md:py-8"
    >
      <h1
        className="
          text-white
          text-2xl md:text-3xl
          font-bold
          mb-6
        "
      >
        {title}
      </h1>

      <div
        className="
          flex gap-4 md:gap-6
          overflow-x-auto
          scrollbar
          scrollbar-h-2
          scrollbar-track-transparent
          scrollbar-thumb-white/80
          hover:scrollbar-thumb-white
          pb-4
        "
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} {...movie} />
        ))}
      </div>
    </section>
  );
};

export default MovieSection;