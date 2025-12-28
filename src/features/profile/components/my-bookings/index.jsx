import React, { useState, useEffect } from 'react';
import { Row, Col } from 'react-bootstrap';
import { getReservations } from '../../services/api';
import './style.css'

const getStatusColor = (status) => {
    return status === 'CONFIRMED' ? '#00b78b' : (status === 'CANCELED' ? '#8f8f8f' : '#ffa500');
};

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB');
};

const formatTime = (timeString) => {
    return timeString.slice(0, 5); 
};

export function MyBookings() {
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 5
    
    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const userData = JSON.parse(localStorage.getItem('user') || '{}');
                const customerId = userData.id || 22; 
                
                console.log('Fetching bookings for customer:', customerId);
                console.log('User data:', userData);
                
                const response = await getReservations(customerId);
                console.log('API Response:', response);
                
                if (response.status && response.data) {
                    console.log('Bookings found:', response.data.length);
                    setBookings(response.data);
                } else {
                    console.log('No bookings found or API returned false status');
                    setBookings([]);
                }
                
            } catch (error) {
                console.error('Error fetching bookings:', error);
                
                if (error.message === 'Network Error') {
                    console.error('CORS Error - Cannot connect to API');
                    alert('Cannot connect to server. Please check CORS settings or contact support.');
                } else {
                    console.error('API Error:', error.response?.data);
                }
                
                setBookings([]);
            } finally {
                setLoading(false);
            }
        };
        
        fetchBookings();
    }, []);
    
    const totalPages = Math.ceil(bookings.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const currentBookings = bookings.slice(startIndex, startIndex + itemsPerPage)
    
    if (loading) {
        return <div className="text-center p-4">Loading bookings...</div>;
    }

    return (
       
        <div className="my-bookings-container shadow-sm">
            <h3 className="my-bookings-title mb-4 ">My Bookings</h3>

            <Row className="mb-3 pb-2 text-center">
                <Col className='my-bookings-header' xs={3}>Booking ID</Col>
                <Col className='my-bookings-header' xs={2}>Date</Col>
                <Col className='my-bookings-header' xs={2}>Time</Col>
                <Col className='my-bookings-header' xs={1}>Guests</Col>
                <Col className='my-bookings-header' xs={2}>Status</Col>
                <Col className='my-bookings-header' xs={2}>Details</Col>
            </Row>

            {currentBookings.length === 0 ? (
                <div className="text-center p-4 text-muted">No bookings found</div>
            ) : (
                currentBookings.map((booking) => (
                    <Row key={booking.id} className="py-5 align-items-center text-center">
                        
                        <Col xs={3} className="booking-id text-secondary text-center">{booking.id}</Col>

                        <Col xs={2} className="booking-date text-secondary text-center">{formatDate(booking.date)}</Col>

                        <Col xs={2} className="booking-time text-center">{formatTime(booking.from)}</Col>

                        <Col xs={1} className="booking-guests text-center">{booking.guests}</Col>

                        <Col xs={2} className="text-center">
                            <span 
                                className="booking-status" 
                                style={{ color: getStatusColor(booking.status) }}
                            >
                                {booking.status}
                            </span>
                        </Col>

                        <Col xs={2} className="text-center">
                            <a href="#" className="view-details text-decoration-none">
                                View details
                            </a>
                        </Col>
                    </Row>
                ))
            )}

            <div className="d-flex justify-content-center mt-4 gap-2">
                {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        key={i + 1}
                        className={`btn ${i + 1 === currentPage ? 'btn-danger' : 'btn-outline-secondary'}`}
                        style={{ 
                            width: '40px', 
                            height: '40px', 
                            borderRadius: '8px',
                            border: '1px solid #dee2e6'
                        }}
                        onClick={() => setCurrentPage(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

        </div>
    );
}