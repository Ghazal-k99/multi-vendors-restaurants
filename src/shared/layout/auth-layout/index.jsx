import React from 'react';
import { Row, Col, Stack } from 'react-bootstrap';
import { TermbiNavbar } from '../termbi-navbar';
import authimg from '../../../assets/images/auth-img.png';
import termbiLogo from '../../../assets/svg/termbi-black-logo.svg'
import './style.css';

export function AuthLayout({ children }) {
  return (
    <>
      <TermbiNavbar />
        <Row className=' w-100'>
          <Col md={6} className='form-column'>
              {children}
          </Col>
          <Col md={6}>
            <Stack gap={4} className='img-col justify-content-center align-items-center vh-100'>
              <img src={termbiLogo} alt="termbiLogo" width="200px" />
              <p>Restaurants Management System</p>
              <img
                src={authimg}
                alt="Auth"
                width="90%" 
              />
            </Stack>
          </Col>
        </Row>
    </>
  );
}



