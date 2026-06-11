import  {  useEffect, useRef, useState } from 'react'
import MovieList from '../components/MovieList'

const Home = () => {

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef()

  const fetchMovies = async (query) => {
    setLoading(true)
      const  res = await  fetch(`http://www.omdbapi.com/?apikey=85070406&s=${query}`)
      const data = await res.json();
      console.log(data)
      setMovies(data.Search || [])
      setLoading(false)

  }

  useEffect( () => {
    fetchMovies('Avengers');
    
  },[])

    const handleSearch = (e) => {
      e.preventDefault();
      const query  = inputRef.current.value.trim();
      if(query) fetchMovies(query)
      setMovies('')
    }

  return (
    <div >
      <form onSubmit={handleSearch}  className='flex justify-center gap-10'>
        <input ref={inputRef} type="text" placeholder="Search" className="input input-bordered w-40 md:w-auto  " />
        <button type='submit' className=' border w-20 rounded-md bg-sky-600/50 cursor-pointer hover:scale-95'>Search</button>
      </form>
      { loading ? <p> Loading...</p> : <MovieList movies = {movies}/>}
        
    </div>
  )
}

export default Home