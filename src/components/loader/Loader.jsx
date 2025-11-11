import React from 'react'
import './loader.css'

function Loader({ size = 'medium', color = 'primary', text = 'Loading...' }) {
    return (
        <div className="loader-container">
            <div className={`loader loader-${size} loader-${color}`}>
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
    )
}

export default Loader