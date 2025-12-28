import React from 'react';
import { Stack } from 'react-bootstrap';
import { ReviewItem } from '../review-item';
import food1 from '../../../../assets/images/food-review1.png'
import food2 from '../../../../assets/images/food-review2.png'
import food3 from '../../../../assets/images/food-review3.png'
import './style.css'

const mockReviews = [
    {
        id: 1,
        productImage: food1,
        rating: 4.5,
        text: "A delicious and beautifully presented dish that just needs a little salt to be perfect.",
        date: '20-09-2024',
    },
    {
        id: 2,
        productImage:  food2,
        rating: 3.0,
        text: "Delicious dish and good service but it has a lot of hot spices which makes it difficult to eat.",
        date: '30-08-2024',
    },
    {
        id: 3,
        productImage: food3,
        rating: 1.5,
        text: "The taste is bad and the vegetables are not fresh, I don't want to eat this dish again.",
        date: '28-08-2024',
    },
];


export function MyReviews() {
    return (
        <div className="my-reviews-container shadow-sm px-4 py-5" style={{ maxWidth: '800px',  }}>
            <h3 className="my-reviews-title mb-4 fw-bold">My Reviews</h3>

            <Stack gap={5}>
                {mockReviews.map((review) => (
                    <ReviewItem key={review.id} review={review} />
                ))}
            </Stack>
    
            <div className="d-flex justify-content-center mt-5 gap-2">
                {Array.from({ length: 3 }, (_, i) => (
                    <button
                        key={i + 1}
                        className={`btn ${i + 1 === 1 ? 'btn-danger' : 'btn-outline-secondary'}`}
                        style={{ 
                            width: '40px', 
                            height: '40px', 
                            borderRadius: '8px',
                            border: '1px solid #dee2e6'
                        }}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

        </div>
    );
}