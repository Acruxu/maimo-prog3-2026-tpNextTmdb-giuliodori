'use client'
import { useEffect, useState } from "react"
import axios from "axios"
import { endpoints } from "@/utils/endpoints";
import MovieSection from "@/components/MovieSection";
import HeroMovies from "@/components/HeroMovies";


const HomeContainer = () => {

const [loading,setLoading] = useState(true);
const [error,setError] = useState(false);
const [errorMsg, setErrorMsg] = useState(false);
const [trendingMovies, setTrendingMovies] = useState([]);
const [popularMovies, setPopularMovies] = useState([]);
const [topRatedMovies, setTopRatedMovies] = useState([]);
const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
const [upcomingMovies, setUpcomingMovies] = useState([]);

useEffect(() => {
  handleGetMovies(endpoints.trendingMovies,setTrendingMovies);
  handleGetMovies(endpoints.popularMovies,setPopularMovies);
  handleGetMovies(endpoints.topRatedMovies,setTopRatedMovies);
  handleGetMovies(endpoints.nowPlayingMovies,setNowPlayingMovies);
  handleGetMovies(endpoints.upcomingMovies,setUpcomingMovies);
},[]);


const handleGetMovies = async (endpoint, setFunction) => {

try {
const response = await axios.get(endpoint);
setFunction(response.data.results);
} catch(error){
setError(true);
console.log(error);
setErrorMsg("hubo un error");
}
setLoading(false)
}

  return (
      <main>
      {loading && <div className="flex justify-center items-center p-3 m-3"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200 className=h-16 w-16"><path fill="none" stroke="#E8D8B5" strokeWidth="15" strokeLinecap="round" strokeDasharray="300 385" strokeDashoffset="0" d="M275 75c0 31-27 50-50 50-58 0-92-100-150-100-28 0-50 22-50 50s23 50 50 50c58 0 92-100 150-100 24 0 50 19 50 50Z"><animate attributeName="stroke-dashoffset" calcMode="spline" dur="2" values="685;-685" keySplines="0 0 1 1" repeatCount="indefinite"></animate></path></svg></div>}
      {error && <div className="flex justify-center items-center p-3 m-3">{errorMsg}</div>}
      {!loading && !error && 
      (<>
      <HeroMovies movies={topRatedMovies.slice(0,3)}/>
      <MovieSection title="Películas en tendencia" movies={trendingMovies}/>
      <MovieSection title="Películas populares" movies={popularMovies}/>
      <MovieSection title="Mejor puntuadas" movies={topRatedMovies}/>
      <MovieSection title="En cartelera" movies={nowPlayingMovies}/>
      <MovieSection title="Próximos estrenos" movies={upcomingMovies}/>
      </>
)}
      </main>
  )
}




export default HomeContainer