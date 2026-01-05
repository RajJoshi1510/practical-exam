import { useSelector } from "react-redux";
 import MovieRow from "../components/MovieRow"; 
 import Faq from "../components/Faq"; 
 export default function Home() 
 { const movies = useSelector(state => state.movies.trending);
     return ( 
     <> 
     <MovieRow title="🔥 Trending Now" movies={movies} /> 
     <MovieRow title="🎬 Popular Movies" movies={movies} /> 
     <Faq /> 
     </>
      ); 
    }