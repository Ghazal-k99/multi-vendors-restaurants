import React from 'react'
import { Stack, Row, Col } from 'react-bootstrap'
import { ContactusForm } from '../components/contactus-form'
import { ContactusInfoList } from '../components/contactus-info-list'
import contactusImg from "../../../assets/images/contactus-img.png"
import './style.css'

export default function TermbiContactusPage() {
  return (
    <>
        <div className='container d-flex justify-content-center align-items-center py-5'>
            <Row className='d-flex justify-content-center align-items-start gap-5'>
                <Col md={6} className='contact-form-col d-flex flex-column justify-content-center align-items-center'>
                    <Stack gap={4} className='justify-content-start align-items-center align-items-md-start text-center text-md-start'>
                        <h3 className='contact-us text-center text-md-start'> <span className='contact-word'>Contact</span> Us</h3>
                        <p className='contact-text'>Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna</p> 
                        <ContactusForm />
                        <ContactusInfoList />
                    </Stack>
                </Col>
                <Col md={6} className='contact-img-col text-center d-flex justify-content-center align-items-center '>
                    <img src={contactusImg} alt="contact us image" className='img-fluid' width="550px" />
                </Col>
            </Row>
        </div>        
    </>
  )
}

