import React, { useState } from 'react';
import { Modal, Form, Button, InputGroup } from 'react-bootstrap';
import greyFacebook from '../../../../assets/svg/facebook-grey-icon.svg';
import greyGoogle from '../../../../assets/svg/google-grey-icon.svg';
import eye from '../../../../assets/svg/eye-icon.svg';
import authService from '../../services/api.js';
import './style.css'

export function CreateAnAccount({ show, handleClose, onLogIn }) {
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
    const [formData, setFormData] = useState({ first_name: '', last_name: '', email: '', password: '', password_confirmation: '' });

    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };

    const toggleConfirmPasswordVisibility = () => {
        setConfirmPasswordVisible(!confirmPasswordVisible);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        authService.register(formData).then(response => {
            alert('Registration completed successfully!');
            handleClose();
        }).catch(error => {
            alert('Registration failed: ' + (error.response?.data?.message || error.message));
        });
    };

    return (
        <Modal 
            show={show} 
            onHide={handleClose} 
            centered 
            dialogClassName="modal-create-account"
        >
          

            <Modal.Body className='create-account-popup-container px-4 pb-5'>
                <h3 className="create-an-account-title text-center mb-4">Create an Account</h3>

                <Form onSubmit={handleSubmit}>
                    
                    <Form.Group className="popup-input-label mb-3" controlId="formFirstName">
                        <Form.Control type="text" name="first_name" placeholder="First Name" value={formData.first_name} onChange={handleChange} required />
                    </Form.Group>
                    
                    <Form.Group className="popup-input-label mb-3" controlId="formLastName">
                        <Form.Control type="text" name="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} required />
                    </Form.Group>
                    
                    <Form.Group className="popup-input-label mb-3" controlId="formEmail">
                        <Form.Control type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                    </Form.Group>

                    <Form.Group className="mb-3 position-relative" controlId="formPassword">
                        <Form.Control 
                            type={passwordVisible ? "text" : "password"}
                            name="password"
                            placeholder="Password (min 8 characters)"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        <img 
                            src={eye} 
                            alt="" 
                            onClick={togglePasswordVisibility}
                            className="password-eye-icon"
                            width="20px"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3 position-relative" controlId="formPasswordConfirmation">
                        <Form.Control 
                            type={confirmPasswordVisible ? "text" : "password"}
                            name="password_confirmation"
                            placeholder="Confirm Password"
                            value={formData.password_confirmation}
                            onChange={handleChange}
                            required
                        />
                        <img 
                            src={eye} 
                            alt="" 
                            onClick={toggleConfirmPasswordVisibility}
                            className="password-eye-icon"
                            width="20px"
                        />
                    </Form.Group>

                    <Button 
                        variant="danger" 
                        type="submit" 
                        className="w-100 fw-bold py-1 mb-3"
                        style={{ backgroundColor: '#e53935', borderColor: '#e53935' }}
                    >
                        Sign up
                    </Button>
                    
                    <div className="text-center my-3 text-muted" style={{ position: 'relative' }}>
                        <hr className="my-0" />
                        <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', padding: '0 10px', fontSize: '0.9rem' }}>
                            OR
                        </span>
                    </div>
                    
                    <Button 
                        variant="outline-secondary" 
                        className="continue-with-google-btn gap-4 w-100 py-2 mb-2 d-flex align-items-center justify-content-center"
                    >
                        <img src={greyGoogle} alt="google icon" width="20px" />
                            Continue with Google
                    </Button>

                    <Button 
                        variant="outline-secondary" 
                        className="continue-with-facebook-btn gap-4 w-100 py-2 mb-4 d-flex align-items-center justify-content-center"
                    >
                        <img src={greyFacebook} alt="facebook icon" width="20px" />
                        Continue with Facebook
                    </Button>
                </Form>
                
                <p className="new-in-termbi-title text-center mt-3 mb-0">
                    already have an account? <a href="#" className="text-danger fw-bold text-decoration-none" onClick={(e) => { e.preventDefault(); onLogIn(); }}>Log In</a>
                </p>

            </Modal.Body>
        </Modal>
    );
}

