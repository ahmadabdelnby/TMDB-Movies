import React from 'react'
import { Modal, Button, Badge, Row, Col, Card } from 'react-bootstrap'
import './movieModal.css'

function MovieModal({ movie, onClose }) {
    if (!movie) return null;

    return (
        <Modal
            show={true}
            onHide={onClose}
            size="lg"
            centered
            className="movie-modal"
        >
            <Modal.Header closeButton className="border-0 pb-0">
                <Modal.Title className="modal-title-bootstrap">
                    {movie.title || movie.name}
                </Modal.Title>
            </Modal.Header>

            <Modal.Body className="p-4">
                <Row>
                    <Col md={4} className="mb-3">
                        <Card className="border-0 shadow">
                            <Card.Img
                                variant="top"
                                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                alt={movie.title || movie.name}
                                className="modal-poster-img"
                                onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/500x750/cccccc/666666?text=No+Image';
                                }}
                            />
                        </Card>
                    </Col>

                    <Col md={8}>
                        <div className="mb-3">
                            <Badge bg="primary" className="me-2">
                                {movie.release_date ? movie.release_date.split('-')[0] : movie.first_air_date?.split('-')[0] || 'N/A'}
                            </Badge>
                            <Badge bg="warning" text="dark" className="me-2">
                                ⭐ {movie.vote_average?.toFixed(1)}/10
                            </Badge>
                            <Badge bg="info" className="text-capitalize">
                                {movie.media_type}
                            </Badge>
                        </div>

                        <Card className="mb-3 border-0 bg-light">
                            <Card.Body>
                                <Card.Title className="h5 text-primary">Overview</Card.Title>
                                <Card.Text className="text-muted">
                                    {movie.overview || 'No description available.'}
                                </Card.Text>
                            </Card.Body>
                        </Card>

                        <Row className="g-2">
                            <Col sm={6}>
                                <Card className="border-0 bg-light h-100">
                                    <Card.Body className="p-3">
                                        <Card.Title className="h6 text-primary mb-1">Language</Card.Title>
                                        <Card.Text className="mb-0 small">{movie.original_language?.toUpperCase()}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col sm={6}>
                                <Card className="border-0 bg-light h-100">
                                    <Card.Body className="p-3">
                                        <Card.Title className="h6 text-primary mb-1">Popularity</Card.Title>
                                        <Card.Text className="mb-0 small">{movie.popularity?.toFixed(0)}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col sm={6}>
                                <Card className="border-0 bg-light h-100">
                                    <Card.Body className="p-3">
                                        <Card.Title className="h6 text-primary mb-1">Vote Count</Card.Title>
                                        <Card.Text className="mb-0 small">{movie.vote_count}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col sm={6}>
                                <Card className="border-0 bg-light h-100">
                                    <Card.Body className="p-3">
                                        <Card.Title className="h6 text-primary mb-1">Release Date</Card.Title>
                                        <Card.Text className="mb-0 small">
                                            {movie.release_date
                                                ? new Date(movie.release_date).toLocaleDateString()
                                                : movie.first_air_date
                                                    ? new Date(movie.first_air_date).toLocaleDateString()
                                                    : 'N/A'
                                            }
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Modal.Body>

            <Modal.Footer className="border-0 pt-0 btn-coloor">
                <Button variant="secondary" className='btn-coloor' onClick={onClose}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    )
}



export default MovieModal