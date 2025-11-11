import React from 'react'
import './about.css'

function About() {
    return (
        <div className="about-container">
            {/* Header Section */}
            <section className="about-header">
                <div className="container">
                    <h1 className="about-title">About Movie Explorer</h1>
                    <p className="about-subtitle">
                        Your ultimate destination for discovering and exploring the world of cinema
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission-section">
                <div className="container">
                    <div className="mission-content">
                        <div className="mission-text">
                            <h2>Our Mission</h2>
                            <p>
                                At Movie Explorer, we believe that great movies have the power to inspire, 
                                entertain, and bring people together. Our mission is to provide movie 
                                enthusiasts with a comprehensive platform to discover new films, 
                                explore detailed information, and create personalized watchlists.
                            </p>
                            <p>
                                We strive to make movie discovery an enjoyable and seamless experience 
                                by leveraging cutting-edge technology and curating the most relevant 
                                and up-to-date information from the world of cinema.
                            </p>
                        </div>
                        <div className="mission-image">
                            <img 
                                src="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500&h=400&fit=crop" 
                                alt="Movie Production" 
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section">
                <div className="container">
                    <h2 className="section-title">Our Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <div className="value-icon">🎯</div>
                            <h3>Quality</h3>
                            <p>We provide accurate, comprehensive, and up-to-date movie information from trusted sources.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">👥</div>
                            <h3>Community</h3>
                            <p>Building a vibrant community of movie lovers who share their passion for cinema.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">🚀</div>
                            <h3>Innovation</h3>
                            <p>Continuously improving our platform with new features and cutting-edge technology.</p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">💡</div>
                            <h3>Discovery</h3>
                            <p>Helping users discover hidden gems and explore movies beyond their comfort zone.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="team-section">
                <div className="container">
                    <h2 className="section-title">Meet Our Team</h2>
                    <div className="team-grid">
                        <div className="team-member">
                            <div className="member-image">
                                <img 
                                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" 
                                    alt="Team Member" 
                                />
                            </div>
                            <h3>Alex Johnson</h3>
                            <p>Founder & CEO</p>
                            <div className="member-description">
                                Movie enthusiast with 10+ years of experience in tech and entertainment industry.
                            </div>
                        </div>
                        <div className="team-member">
                            <div className="member-image">
                                <img 
                                    src="https://images.unsplash.com/photo-1494790108755-2616b612b9c9?w=300&h=300&fit=crop&crop=face" 
                                    alt="Team Member" 
                                />
                            </div>
                            <h3>Sarah Chen</h3>
                            <p>Lead Developer</p>
                            <div className="member-description">
                                Full-stack developer passionate about creating seamless user experiences.
                            </div>
                        </div>
                        <div className="team-member">
                            <div className="member-image">
                                <img 
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" 
                                    alt="Team Member" 
                                />
                            </div>
                            <h3>Mike Rodriguez</h3>
                            <p>UI/UX Designer</p>
                            <div className="member-description">
                                Creative designer focused on making beautiful and intuitive interfaces.
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technology Section */}
            <section className="technology-section">
                <div className="container">
                    <h2 className="section-title">Powered by Modern Technology</h2>
                    <div className="tech-content">
                        <div className="tech-list">
                            <div className="tech-item">
                                <span className="tech-name">React.js</span>
                                <span className="tech-description">Modern frontend framework for dynamic user interfaces</span>
                            </div>
                            <div className="tech-item">
                                <span className="tech-name">TMDB API</span>
                                <span className="tech-description">Comprehensive movie database with real-time data</span>
                            </div>
                            <div className="tech-item">
                                <span className="tech-name">Responsive Design</span>
                                <span className="tech-description">Optimized for all devices and screen sizes</span>
                            </div>
                            <div className="tech-item">
                                <span className="tech-name">Modern CSS</span>
                                <span className="tech-description">Beautiful animations and smooth interactions</span>
                            </div>
                        </div>
                        <div className="tech-image">
                            <img 
                                src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=400&fit=crop" 
                                alt="Technology" 
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About