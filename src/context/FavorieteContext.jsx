import { createContext , useState , useContext, useEffect} from "react";

const FavoriteContext = createContext();

export function FavoriteProvider({ children }) {
    const [favorites, setFavorites] = useState([]);

    // Load favorites
    useEffect(() => {
        const savedFavorites = localStorage.getItem('favorites');
        if (savedFavorites) {
            try {
                setFavorites(JSON.parse(savedFavorites));
            } catch (error) {
                console.error('Error loading favorites from localStorage:', error);
            }
        }
    }, []);

    // Save favorites
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const addToFavorites = (movie) => {
        if(!favorites.find(fav => fav.id === movie.id)) {
            setFavorites(prevFavorites => [...prevFavorites, movie]);
        }
    }

    const removeFromFavorites = (movieId) => {
        setFavorites(prevFavorites => prevFavorites.filter(movie => movie.id !== movieId));
    }

    const toggleFavorite = (movie) => {
        if (favorites.find(fav => fav.id === movie.id)) {
            removeFromFavorites(movie.id);
        } else {
            addToFavorites(movie);
        }
    }

    const isFavorite = (movieId) => {
        return favorites.some(fav => fav.id === movieId);
    }

    const favoriteCount = favorites.length;

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        toggleFavorite,
        isFavorite,
        favoriteCount
    };

    return (
        <FavoriteContext.Provider value={value}>
            {children}
        </FavoriteContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoriteContext);
    if (context === undefined) {
        throw new Error('useFavorites must be used within a FavoriteProvider');
    }
    return context;
}