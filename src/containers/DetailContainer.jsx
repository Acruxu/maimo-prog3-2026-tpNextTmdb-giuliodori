"use client";

import axios from "axios";
import { useEffect,useState } from "react";
import MovieDetail from '@/components/MovieDetail'

const DetailContainer = ({id}) => {

const [movie, setMovie] = useState([]);
const [loading, setLoading] = useState(true);
const [notFound, setNotFound] = useState(false)

useEffect(()=>{
    handleGetMovie();
},[]);


const handleGetMovie = async()=>{
try{
const response = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=es-ES`);
setMovie(response.data);
} catch(error){
console.log(error)
setNotFound(true)
}
setLoading(false);
};



return(
<main>
{notFound && <div className="flex justify-center items-center p-3 m-3"><h2>Not Found</h2></div>}
{loading && !notFound && <div className="flex justify-center items-center p-3 m-3"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200 className=h-16 w-16"><path fill="none" stroke="#E8D8B5" strokeWidth="15" strokeLinecap="round" strokeDasharray="300 385" strokeDashoffset="0" d="M275 75c0 31-27 50-50 50-58 0-92-100-150-100-28 0-50 22-50 50s23 50 50 50c58 0 92-100 150-100 24 0 50 19 50 50Z"><animate attributeName="stroke-dashoffset" calcMode="spline" dur="2" values="685;-685" keySplines="0 0 1 1" repeatCount="indefinite"></animate></path></svg></div>}
{!loading && !notFound && <MovieDetail {...movie} />}
</main>
)

}


export default DetailContainer;