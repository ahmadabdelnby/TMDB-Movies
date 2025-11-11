import React from 'react'
import './loaderOverlay.css'

function LoaderOverlay({ isVisible, text = 'Loading movies...', type = 'movie' }) {
    if (!isVisible) return null;

    return (
        <div className="loader-overlay">
            <div className="loader-container">
                <div className={`loader loader-large loader-${type}`}>
                    <div className="loader-spinner">
                        <div className="spinner-inner">
                            <div className="spinner-circle"></div>
                            <div className="spinner-circle"></div>
                            <div className="spinner-circle"></div>
                            <div className="spinner-circle"></div>
                        </div>
                    </div>
                </div>
                {text && <p className="loader-text">{text}</p>}
            </div>
        </div>
    )
}

export default LoaderOverlay