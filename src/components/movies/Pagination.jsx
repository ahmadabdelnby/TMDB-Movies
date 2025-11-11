import React from 'react'
import './pagination.css'

function Pagination({ 
    currentPage, 
    totalPages, 
    onPageChange 
}) {
    // Pagination handlers
    const goToPage = (page) => {
        if (page >= 1 && page <= totalPages) {
            onPageChange(page);
        }
    };

    const goToPreviousPage = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const goToNextPage = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    // Generate page numbers for pagination
    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;
        let startPage = Math.max(1, currentPage - 2);
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        return pages;
    };

    // Don't render if there's only one page or no pages
    if (totalPages <= 1) {
        return null;
    }

    return (
        <div className="pagination-container">
            <button 
                className="pagination-btn pagination-prev"
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
            >
                ← Previous
            </button>

            <div className="pagination-numbers">
                {currentPage > 3 && (
                    <>
                        <button 
                            className="pagination-btn"
                            onClick={() => goToPage(1)}
                        >
                            1
                        </button>
                        {currentPage > 4 && <span className="pagination-dots">...</span>}
                    </>
                )}

                {getPageNumbers().map(page => (
                    <button
                        key={page}
                        className={`pagination-btn ${page === currentPage ? 'active' : ''}`}
                        onClick={() => goToPage(page)}
                    >
                        {page}
                    </button>
                ))}

                {currentPage < totalPages - 2 && (
                    <>
                        {currentPage < totalPages - 3 && <span className="pagination-dots">...</span>}
                        <button 
                            className="pagination-btn"
                            onClick={() => goToPage(totalPages)}
                        >
                            {totalPages}
                        </button>
                    </>
                )}
            </div>

            <button 
                className="pagination-btn pagination-next"
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
            >
                Next →
            </button>
        </div>
    )
}

export default Pagination
