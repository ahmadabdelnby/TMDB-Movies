import React from 'react'
import './home.css'

function Home() {
    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">Welcome to Movie Explorer</h1>
                    <p className="hero-subtitle">
                        Discover amazing movies, explore trending content, and create your personal watchlist
                    </p>
                    <div className="hero-buttons">
                        <button className="btn-primary">Explore Movies</button>
                        <button className="btn-secondary">Watch Trailer</button>
                    </div>
                </div>
                <div className="hero-image">
                    <img 
                        src="https://cdn.thestandard.co.zw/images/newsday/uploads/2025/02/XE7CFHHISTX47PldBJpVE43yUzCdq4HUoazf9GKQ.gif" 
                        alt="Movie Theater" 
                    />
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Why Choose Movie Explorer?</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🎬</div>
                            <h3>Latest Movies</h3>
                            <p>Stay updated with the latest releases and trending movies from around the world</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">⭐</div>
                            <h3>Ratings & Reviews</h3>
                            <p>Get authentic ratings and reviews to help you choose the perfect movie</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">💖</div>
                            <h3>Personal Favorites</h3>
                            <p>Create your personal watchlist and save movies you want to watch later</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🔍</div>
                            <h3>Smart Search</h3>
                            <p>Find movies quickly with our intelligent search and filtering system</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <h3>10K+</h3>
                            <p>Movies Available</p>
                        </div>
                        <div className="stat-item">
                            <h3>50K+</h3>
                            <p>Happy Users</p>
                        </div>
                        <div className="stat-item">
                            <h3>99%</h3>
                            <p>Satisfaction Rate</p>
                        </div>
                        <div className="stat-item">
                            <h3>24/7</h3>
                            <p>Available</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Explore?</h2>
                        <p>Join thousands of movie lovers and start your cinematic journey today</p>
                        <button className="btn-cta">Get Started Now</button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home