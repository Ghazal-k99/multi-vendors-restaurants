import React, { useState } from 'react';
import { Card, Row, Col, Pagination } from 'react-bootstrap';
import foodImg from '../../../../assets/images/food-img.png';
import './style.css';

const mockOrders = [
    {
        id: '11236587267',
        productImage: foodImg,
        date: '20-07-2024',
        amount: '500$',
    },
    {
        id: '11236587267',
        productImage: foodImg,
        date: '20-07-2024',
        amount: '500$',
    },
    {
        id: '11236587267',
        productImage: foodImg,
        date: '20-07-2024',
        amount: '500$',
    },
    {
        id: '11236587267',
        productImage: foodImg,
        date: '20-07-2024',
        amount: '500$',
    },
    {
        id: '11236587267',
        productImage: foodImg,
        date: '20-07-2024',
        amount: '500$',
    },
       {
        id: '11236587267',
        productImage: foodImg,
        date: '20-07-2024',
        amount: '500$',
    },
    {
        id: '11236587267',
        productImage: foodImg,
        date: '20-07-2024',
        amount: '500$',
    },
    {
        id: '11236587267',
        productImage: foodImg,
        date: '20-07-2024',
        amount: '500$',
    },
    {
        id: '11236587267',
        productImage: foodImg,
        date: '20-07-2024',
        amount: '500$',
    },
];

const Chevron = ({ direction }) => (
    <span style={{ fontSize: '1.2rem', color: '#6c757d', cursor: 'pointer' }}>
        {direction === 'left' ? '<' : '>'}
    </span>
);

export function MyOrder() {
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 5
    const totalPages = Math.ceil(mockOrders.length / itemsPerPage)
    
    const startIndex = (currentPage - 1) * itemsPerPage
    const currentOrders = mockOrders.slice(startIndex, startIndex + itemsPerPage)

    return (
        
        <div className="my-orders-container shadow-sm " >
            <h3 className="my-order-title mb-4 fw-bold">My Order</h3>

         
            <Row className="mb-3 pb-2 text-center" >
                <Col xs={2} className='my-order-table-header'>Order id</Col>
                <Col xs={3} className='my-order-table-header'>Products</Col>
                <Col xs={2} className='my-order-table-header'>Date</Col>
                <Col xs={1} className='my-order-table-header'>Amount</Col>
                <Col xs={2} className='my-order-table-header'>Details</Col>
                <Col xs={2} className='my-order-table-header'>Review</Col>
            </Row>

            
            {currentOrders.map((order, index) => (
                <Row key={index} className="py-3 align-items-center text-center">
                    
              
                    <Col xs={2} className="order-id text-secondary text-center">{order.id}</Col>

                  
                    <Col xs={3} className="text-center">
                        <div className="d-flex align-items-center justify-content-center">
                            <Chevron direction="left" />
                            <img 
                                src={order.productImage} 
                                alt="Product" 
                                className="order-img mx-2"
                                style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }}
                            />
                            <Chevron direction="right" />
                        </div>
                    </Col>

              
                    <Col xs={2} className="order-dete text-secondary text-center">{order.date}</Col>

                   
                    <Col xs={1} className="order-amount text-secondary text-center">{order.amount}</Col>

                 
                    <Col xs={2} className="text-center">
                        <a href="#" className="view-details text-decoration-none" >
                            View details
                        </a>
                    </Col>

                 
                    <Col xs={2} className="text-center">
                        <a href="#" className="review-order text-decoration-none" >
                            Review order
                        </a>
                    </Col>
                </Row>
            ))}

    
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