import React from 'react'
// import { useFavorites } from '../../context/FavorieteContext';
import { Navigate, useNavigate } from 'react-router-dom';
import { useSelector , useDispatch } from 'react-redux';
import { addFavorite, removeFavorite } from '../../Features/favoriteSlice';
import './movieCard.css'

function MovieCard({ movie, onClick }) {
    // const { toggleFavorite, isFavorite } = useFavorites();
    // const isMovieFavorite = isFavorite(movie.id);
    const navigate = useNavigate();

    // const handleFavoriteClick = (e) => {
    //     e.stopPropagation(); // Prevent movie card click when clicking favorite
    //     toggleFavorite(movie);
    //     console.log(`${isMovieFavorite ? 'Removed from' : 'Added to'} favorites:`, movie.title || movie.name);
    // };

    //favorite with redux
    const dispatch = useDispatch();
    const favorites = useSelector((state) => state.favorites.items);
    const isFav = favorites.find((fav) => fav.id === movie.id);
    const handleFavClick = (e) => {
        e.stopPropagation();
        if (isFav) {
            dispatch(removeFavorite(movie.id));
            console.log('Removed from favorites:', movie.title || movie.name);
        } else {
            dispatch(addFavorite(movie));
            console.log('Added to favorites:', movie.title || movie.name);
        }
    };
    return (
        <div className="movie-card" onClick={() => onClick(movie)}>
            <div className="movie-poster">
                <button 
                    className={`favorite-btn ${isFav ? 'favorite-active' : ''}`}
                    // onClick={handleFavoriteClick}
                    onClick={handleFavClick}
                    aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                >
                    <svg 
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill={isFav ? '#ff6600' : 'none'} 
                        stroke={isFav ? '#ff6600' : '#ffffff'} 
                        strokeWidth="2"
                    >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                </button>
                <img
                    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                    alt={movie.title || movie.name}
                    onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1526779259212-939e64788e3c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D';
                    }}
                />
            </div>
            <div className="movie-content">
                <h3 className="movie-title">{movie.title || movie.name}</h3>
                <div className="movie-info">
                    <span className="movie-year">
                        {movie.release_date ? movie.release_date.split('-')[0] : movie.first_air_date?.split('-')[0] || 'N/A'}
                    </span>
                    <span className="movie-rating">⭐ {movie.vote_average?.toFixed(1)}</span>
                </div>
                <div className="movie-genres">
                    <span className="media-type">{movie.media_type}</span>
                </div>
                <button className='movie-details-btn' onClick={() => { navigate(`/details/${movie.id}`) }}>Details</button>
            </div>
        </div>
    )
}

export default MovieCard