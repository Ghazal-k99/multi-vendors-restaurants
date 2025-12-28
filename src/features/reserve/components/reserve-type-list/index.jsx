import React, { useState } from 'react'
import reseveATable from '../../../../assets/images/reserve-a-table-img.png'
import reserveAMuluipleTable from '../../../../assets/images/reserve-multiple-table-img.png'
import reserveAllRestaurant from '../../../../assets/images/reserve-all-restaurante-img.png'
import reserveForEvent from '../../../../assets/images/reserve-for-event-img.png'
import { ReserveTypeCard } from '../reserve-type-card'
import './style.css'

export function ReserveTypeList({ onTypeSelect, selectedType }) {
  const reserveTypes = [
    { image: reseveATable, title: 'Reserve a Table', type: 1 },
    { image: reserveAMuluipleTable, title: 'Reserve Multiple Tables', type: 2 },
    { image: reserveAllRestaurant, title: 'Reserve All Restaurant', type: 3 },
    { image: reserveForEvent, title: 'Reserve for Event', type: 4 }
  ]

  return (
    <div className='reserve-type-list-container d-flex flex-wrap gap-3 justify-content-between'>
      {reserveTypes.map((reserveType, index) => (
        <ReserveTypeCard 
          key={index} 
          image={reserveType.image} 
          title={reserveType.title} 
          isSelected={selectedType === reserveType.type}
          onClick={() => onTypeSelect(reserveType.type)}
        />
      ))}
    </div>
  )
}


