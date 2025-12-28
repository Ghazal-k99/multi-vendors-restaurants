import React, { useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import { ManageProfileSidebar } from '../components/manage-profile-sidebar'
import { ManageProfile } from '../components/manage-profile'
import { MyOrder } from '../components/my-orders'
import { MyBookings } from '../components/my-bookings'
import { MyReviews } from '../components/my-reviews-list'
import './manage-profile-page.css'

export default function ManageProfilePage() {
  const [activeComponent, setActiveComponent] = useState('Manage Profile')

  const renderActiveComponent = () => {
    switch(activeComponent) {
      case 'Manage Profile':
        return <ManageProfile />
      case 'My Orders':
        return <MyOrder />
      case 'My Bookings':
        return <MyBookings />
      case 'My Reviews':
        return <MyReviews />
      default:
        return <ManageProfile />
    }
  }

  return (
      <Row className='container mt-5 justify-content-between align-items-stretch mx-auto manage-profile-layout' >
        <Col md={4} className='mp-sidebar-col'>
            <ManageProfileSidebar activeComponent={activeComponent} setActiveComponent={setActiveComponent} />
        </Col>

        <Col md={8} className='mp-content-col'>
          <div className='mp-content-wrapper'>
            {renderActiveComponent()}
          </div>
        </Col>
      </Row>
  )
}


