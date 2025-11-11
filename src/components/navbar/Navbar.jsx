import React from 'react'
import { Link, useLocation } from 'react-router-dom'
// import { useFavorites } from '../../context/FavorieteContext'
import './navbar.css'

function Navbar() {
  const location = useLocation();
  // const { favoriteCount } = useFavorites();

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="navbar">
        <h1>TMDB Movies World</h1>
        <ul>
            <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
            <li><Link to="/movies" className={isActive('/movies') ? 'active' : ''}>Movies</Link></li>
            <li><Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link></li>
            <li><Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link></li>
            <li><Link to="/favorites" className={isActive('/favorites') ? 'active' : ''}>Favorites</Link></li>
            <li><Link to="/login" className={isActive('/login') ? 'active' : ''}>Login</Link></li>
            <li><Link to="/register" className={isActive('/register') ? 'active' : ''}>Register</Link></li>
            {/* <li>
                <Link to="/favorites" className={isActive('/favorites') ? 'active' : ''}>
                    Favorites {favoriteCount > 0 && <span className="favorite-count">({favoriteCount})</span>}
                </Link>
            </li> */}
        </ul>
    </nav>
  )
}

export default Navbar