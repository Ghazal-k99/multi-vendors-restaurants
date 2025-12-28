import React from 'react'
import { Stack } from 'react-bootstrap'
import './style.css'

export function ContactusInfoItem({ img, title, details }) {
  return (
    <Stack 
      direction="horizontal" 
      gap={1} 
      className="justify-content-center align-items-center text-center"
    >
      <img 
        src={img} 
        alt={title} 
        style={{ 
          objectFit: 'contain' 
        }} 
      />
      <Stack direction="vertical" className="justify-content-start align-items-start">
        <h5 className="contact-info-title mb-1">{title}</h5>
        <p className="contact-info mb-0 text-muted">{details}</p>
      </Stack>
    </Stack>
  )
}
