
import MovieCard from './MovieCard'



const MovieList = ({ movies }) => {

      if(movies.length === 0){
        return <p className='text-red-600 p-20 ml-70'>No Movies Found !</p>
      }

  return (
      <div className='pt-10'>
        <div className="carousel carousel-center bg-neutral rounded-box max-w-md space-x-2 ml-15 ">  
        {movies.map((movie) => (
        <MovieCard key={(movie.imdbID)} movie ={movie}/>
      ))}
    </div>
      </div>
  )
}

export default MovieList