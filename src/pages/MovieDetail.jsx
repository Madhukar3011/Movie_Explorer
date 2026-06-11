import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getMovie() {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=85070406&i=${id}`
        );

        const text = await res.text();
        console.log("API Response:",text)

        const data = JSON.parse(text);

        setMovie(data);
      } catch (error) {
        console.error(error);
      }
    }

    getMovie();
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="">
      <h2 className="px-10 py-4">{movie.Title}</h2>
      <img src={movie.Poster} alt={movie.Title} className="rounded-box h-100 px-10 py-4" />
      <p className="px-10 py-4"><strong>Actors:</strong> {movie.Actors}</p>
      <p className="px-10 py-4"><strong>Genre:</strong> {movie.Genre}</p>
      <p className="px-10 py-4"><strong>Released:</strong> {movie.Released}</p>
      <p className="px-10 py-4"><strong>Plot:</strong> {movie.Plot}</p>
      <p className="px-10 py-4"><strong>Awards:</strong> {movie.Awards}</p>
      <p className="px-10 py-4"><strong>BoxOffice:</strong> {movie.BoxOffice}</p>
      <p className="px-10 py-4"><strong>Country:</strong> {movie.Country}</p>
      <p className="px-10 py-4"><strong>Director:</strong> {movie.Director}</p>
      <p className="px-10 py-4"><strong>Runtime:</strong> {movie.Runtime}</p>
    </div>
  );
};

export default MovieDetail;