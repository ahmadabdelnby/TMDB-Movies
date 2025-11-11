import React from 'react'
import { useFavorites } from '../../context/FavorieteContext'
import MovieCard from '../../components/movies/MovieCard';
import { useSelector } from 'react-redux';
import './favorite.css'

function Favorite() {
    // const { favorites } = useFavorites();

    const handleMovieClick = (movie) => {
        console.log('Clicked movie:', movie);
        // You can add modal or navigation logic here
    };

    //with redux
     const favorites = useSelector((state) => state.favorites.items);

    return (
        <div className='favorite-movies'>
            <h2>Favorite Movies</h2>
            {favorites.length === 0 ? (
                <p>No favorite movies found.</p>
            ) : (
                <div className="favorites-grid">
                    {favorites.map(movie => (
                        <MovieCard 
                            key={movie.id} 
                            movie={movie} 
                            onClick={handleMovieClick}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default Favorite