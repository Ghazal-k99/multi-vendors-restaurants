import React from 'react'
import { Stack } from 'react-bootstrap'
import './style.css'

const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)
    
    const Star = ({ filled }) => (
        <span style={{ color: 'gold', fontSize: '1.1rem' }}>
            {filled ? '★' : '☆'}
        </span>
    )

    return (
        <div className="d-flex my-1">
            {Array.from({ length: fullStars }).map((_, i) => <Star key={`full-${i}`} filled={true} />)}
            {hasHalfStar && <Star key="half" filled={false} />}
            {Array.from({ length: emptyStars }).map((_, i) => <Star key={`empty-${i}`} filled={false} />)}
        </div>
    )
}

export function ReviewItem({ review }) {
  if (!review) return null
  
  return (
    <div className="review-container py-4 px-4 ">
        <Stack direction="horizontal" gap={3} className="align-items-start w-100">
            <img 
                src={review.productImage} 
                alt="Product reviewed" 
                className="rounded"
                style={{ width: '100px', height: '100px', objectFit: 'cover' }}
            />
            <div className="review-text flex-grow-1">
                <StarRating rating={review.rating} />
                <p className="mb-0 text-secondary">{review.text}</p>
            </div>
            <div className="review-date align-self-start text-secondary" >
                {review.date}
            </div>
        </Stack> 
    </div>
  )
}


