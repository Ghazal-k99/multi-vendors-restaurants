import React from 'react'
import './style.css'

export function ReserveTypeCard({ image, title, isSelected = false, onClick }) {
  return (
   <div 
        className={`reserve-type-card-container shadow-sm ${isSelected ? 'selected' : ''}`}
        onClick={onClick}
    >
        <p className="reserve-type-card-title mb-2" >
            {title}
        </p>
        <img 
            src={image} 
            alt={title} 
            width='150px'
        />
    </div>
  )
}


