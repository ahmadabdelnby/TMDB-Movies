import React from 'react'
import Loader from './Loader'
import LoaderOverlay from './LoaderOverlay'

// Example Usage Component
function LoaderExample() {
    const [isLoading, setIsLoading] = React.useState(false);

    const simulateLoading = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 3000);
    };

    return (
        <div style={{ padding: '2rem' }}>
            <h2>Loader Animation Examples</h2>
            
            {/* Basic Inline Loaders */}
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
                <div>
                    <h4>Small Primary</h4>
                    <Loader size="small" color="primary" text="Loading..." />
                </div>
                
                <div>
                    <h4>Medium Movie Theme</h4>
                    <Loader size="medium" color="movie" text="Fetching movies..." />
                </div>
                
                <div>
                    <h4>Large Gradient</h4>
                    <Loader size="large" color="gradient" text="Processing..." />
                </div>
            </div>

            {/* Overlay Loader Demo */}
            <button 
                onClick={simulateLoading}
                style={{
                    padding: '12px 24px',
                    background: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer'
                }}
            >
                Show Overlay Loader
            </button>

            <LoaderOverlay 
                isVisible={isLoading} 
                text="Loading amazing content..." 
                type="movie" 
            />
        </div>
    );
}

export default LoaderExample