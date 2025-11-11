import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"

import './movieDetails.css'


function MovieDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState();

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjNzZkNWU5ZmE3NTg5NThlZjVhN2IyOWE2NjA5ZmQ5NCIsIm5iZiI6MTc1NzUwMjUyMi44OTY5OTk4LCJzdWIiOiI2OGMxNWMzYTkyMDlhYmVjMTE5YzE1NmMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.oKpefswYK4zvh9uN1Q4AMrKl5N5Y7wr5j_IGJclR8K8'
        }
    };

    useEffect(() => {
        // Fetch movie or TV show details based on the ID
        fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options)
            .then(res => res.json())
            .then(res => {
                if (res.success === false) {
                    // If movie API fails, try TV show API
                    return fetch(`https://api.themoviedb.org/3/tv/${id}?language=en-US`, options)
                        .then(res => res.json());
                }
                return res;
            })
            .then(res => setMovie(res))
            .catch(err => console.error(err));
    }, [id]);

    // useEffect(() => {
    //     const fetchMovieDetails = async () => {
    //         const response = await fetch(`https://api.example.com/movies/${id}`);
    //         const data = await response.json();
    //         setMovie(data);
    //     };

    //     fetchMovieDetails();
    // }, [id]);

    if (!movie) {
        return <div>Loading...</div>;
    }

    return (
        <div className="movie-details">
            <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="movie-poster"
            />
            <h2>{movie.title || movie.name}</h2>
            <p>{movie.overview}</p>
            <button className="back-button" onClick={() => navigate('/movies')}>Back to Movies</button>
        </div>
    )
}

export default MovieDetails