import React, { useState } from 'react'
import { Stack } from 'react-bootstrap'
import { Form, Row, Col, Button } from 'react-bootstrap';
import user from '../../../../assets/svg/user.svg'
import './style.css'


export function ManageProfile() {
    const [formData, setFormData] = useState({
        firstName: 'Ahmad',
        lastName: 'AL-Ahmad',
        username: '@ahmad',
        phone: '+44 254 236 5891',
        email: 'ahmad@gmail.com',
        profileImage: user,
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };
  return (
    <div className='manage-profile-container shadow-sm'>
        <Stack gap={5}>
            <h3 className='manage-profile-title'>Manage Profile</h3>
            <Stack direction='horizontal' gap={3} className='justify-content-center align-items-center'>
                <img src={user} alt="user" width='60px' />
                <Stack className='justify-content-center align-items-start'>
                    <h5 className='user-name-title'>Ahmad AL-Ahmad</h5>
                    <p className='change-img-btn'>Change image</p>
                </Stack>
            </Stack>
            <Form>
                <Row className="mb-4">
                    <Col md={6}>
                        <Form.Group controlId="formFirstName">
                            <Form.Label className="manage-profile-input-label fw-bold">First name</Form.Label>
                            <Form.Control 
                                type="text" 
                                name="firstName"
                                className='manage-profile-input'
                                value={formData.firstName}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="formLastName">
                            <Form.Label className="manage-profile-input-label fw-bold">Last name</Form.Label>
                            <Form.Control 
                                type="text" 
                                name="lastName"
                                className='manage-profile-input'
                                value={formData.lastName}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-4">
                    <Col md={6}>
                        <Form.Group controlId="formUsername">
                            <Form.Label className="manage-profile-input-label fw-bold">Username</Form.Label>
                            <Form.Control 
                                type="text" 
                                name="username"
                                className='manage-profile-input'
                                value={formData.username}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="formPhone">
                            <Form.Label className="manage-profile-input-label fw-bold">Phone</Form.Label>
                            <Form.Control 
                                type="tel" 
                                name="phone"
                                className='manage-profile-input'
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-5">
                    <Col md={6}>
                        <Form.Group controlId="formEmail">
                            <Form.Label className="manage-profile-input-label fw-bold">Email</Form.Label>
                            <Form.Control 
                                type="email" 
                                name="email"
                                className='manage-profile-input'
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <div className="d-flex justify-content-center">
                    <Button 
                        type="submit" 
                        variant="danger" 
                        className='save-change-btn'
                    >
                        Save Change
                    </Button>
                </div>
            </Form>

        </Stack>
    </div>
  )
}


