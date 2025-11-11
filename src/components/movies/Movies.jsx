import { useEffect, useState } from 'react'
import MovieModal from './MovieModal'
import MovieCard from './MovieCard'
import Pagination from './Pagination'
import Loader from '../loader/Loader'
import './movies.css'


function Movies() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalResults, setTotalResults] = useState(0);

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjNzZkNWU5ZmE3NTg5NThlZjVhN2IyOWE2NjA5ZmQ5NCIsIm5iZiI6MTc1NzUwMjUyMi44OTY5OTk4LCJzdWIiOiI2OGMxNWMzYTkyMDlhYmVjMTE5YzE1NmMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.oKpefswYK4zvh9uN1Q4AMrKl5N5Y7wr5j_IGJclR8K8'
        }
    };

    useEffect(() => {
        setLoading(true);
        fetch(`https://api.themoviedb.org/3/trending/all/day?language=en-US&page=${currentPage}`, options)
            .then(res => res.json())
            .then(res => {
                setMovies(res.results);
                setTotalPages(res.total_pages);
                setTotalResults(res.total_results);
                // console.log('ggggggggggggggggggg' + res);
                setLoading(false);
                console.log(res);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [currentPage]);

    if (loading) {
        return (
            <div className="movies-container">
                <Loader 
                    size="large" 
                    color="movie" 
                    text="Loading amazing movies..." 
                />
            </div>
        );
    }

    const showMovieDetails = (movie) => {
        setSelectedMovie(movie);
        setShowModal(true);
    }

    const closeModal = () => {
        setShowModal(false);
        setSelectedMovie(null);
    }

    // Filter movies by search
    const filteredMovies = movies.filter(movie => {
        const title = movie.title || movie.name || '';
        const searchTerm = search.toLowerCase();

        return title.toLowerCase().includes(searchTerm) 
    });

    const handleSearchChange = (e) => {
        setSearch(e.target.value);
    };

    // Handle page change from Pagination component
    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <div className="movies-container">
                <h1 className="movies-title">Trending Movies</h1>

                {/* Search Container */}
                <div className='search-container'>
                    <input
                        type="text"
                        placeholder="Search movies..."
                        value={search}
                        onChange={handleSearchChange}
                        className="search-input"
                    />
                    {search && (
                        <div className="search-info">
                            Found {filteredMovies.length} movie{filteredMovies.length !== 1 ? 's' : ''}
                            {search && ` for "${search}"`}
                        </div>
                    )}
                    {!search && (
                        <div className="pagination-info">
                            Showing page {currentPage} of {totalPages} ({totalResults.toLocaleString()} total movies)
                        </div>
                    )}
                </div>

                {/* Movies Grid */}
                <div className="movies">
                    {filteredMovies.length > 0 ? (
                        filteredMovies.map(movie => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                                onClick={showMovieDetails}
                            />
                        ))
                    ) : (
                        <div className="no-results">
                            {search ?
                                `No movies found for "${search}". Try a different search term.` :
                                'No movies available.'
                            }
                        </div>
                    )}
                </div>

                {/* Pagination Controls - Only show when not searching */}
                {!search && (
                    <Pagination 
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                )}
            </div>

            {showModal && (
                <MovieModal
                    movie={selectedMovie}
                    onClose={closeModal}
                />
            )}
        </>
    )
}

export default Movies