import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import { FavoriteProvider } from '../../context/FavorieteContext'
import Navbar from '../navbar/Navbar'
import Footer from '../footer/Footer'
import Home from '../../pages/Home/Home'
import About from '../../pages/About/About'
import ContactUs from '../../pages/ContactUs/ContactUs'
import Movies from '../movies/Movies'
import Favorite from '../../pages/Favorites/Favorite'
import MovieDetails from '../../pages/MovieDetails/MovieDetails'
import { Provider } from 'react-redux'
import { store } from '../../Features/store'
// import {store} from '../../store/Store'
import './layout.css'

function Layout() {
    return (
        // <FavoriteProvider>
            <Provider store={store}>
            <Router>
                <div className="layout">
                    <Navbar />
                    <main className="main-content">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/home" element={<Home />} />
                            <Route path="/movies" element={<Movies />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/contact" element={<ContactUs />} />
                            <Route path="/favorites" element={<Favorite />} />
                            <Route path="/details/:id" element={<MovieDetails />} />
                            {/* 404 Page */}
                            <Route path="*" element={<div className="not-found">
                                <h2>404 - Page Not Found</h2>
                                <p>The page you're looking for doesn't exist.</p>
                                <a href="/" className="back-home">Go Back Home</a>
                            </div>} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </Provider>
        // {/* </FavoriteProvider> */}
    )
}

export default Layout