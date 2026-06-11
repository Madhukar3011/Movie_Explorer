import './Card.css'
import {Link} from 'react-router-dom'

const MovieCard = ({movie}) => {
  return (
    <div className="card ">
    <div className="carousel carousel-center bg-neutral rounded-box min-w-[220px]  ">
  <div className="carousel-item flex flex-col items-center gap-3  ">
    <img
      src={movie.Poster} alt={movie.Title}
      className="rounded-box h-78  " />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      
      <Link to={`/movie/${movie.imdbID}`} className='border w-20 rounded-md cursor-pointer hover:scale-95 text-center bg-sky-500/50 ' > Details</Link>
  </div>
    </div>
    </div>
    )
}

export default MovieCard