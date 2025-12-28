import React from 'react';
import { Form, Button, Container } from 'react-bootstrap';
import './style.css';

export function RegisterFormStep3({ onNext, navigateToLogin }) {
    return(
        
            <div className="w-100 d-flex flex-column " >
            <h1 className="set-your-password mb-4 text-center">Set your password</h1>
    
            <Form  className="w-100">
                <Form.Group className="mb-4" controlId="formEmail">
                <Form.Label className='input-label'>
                    Password <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control type="password" required />
                </Form.Group>
    
                <Form.Group className="mb-4" controlId="formPassword">
                <Form.Label className='input-label'>
                    Confirm password<span className="text-danger">*</span>
                </Form.Label>
                <Form.Control type="password" required />
                </Form.Group>

            </Form>
            
            <Button type="submit" variant="danger" className="register-button w-100 bg-[var(--color-red)]" onClick={onNext}>
                Register
            </Button>
            
            <p className='You-already-have-an-account'>You already have an account?<span><Button className='login-btn' variant='link' onClick={navigateToLogin}>Log in</Button></span></p>
            
            </div>
               
    )}