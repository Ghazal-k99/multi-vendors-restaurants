import React from 'react';
import { Form, Button, Container } from 'react-bootstrap';
import InputGroup from 'react-bootstrap/InputGroup';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import './style.css';

export function RegisterFormStep1({ onNext, navigateToLogin }) {
    return(
       
        <div className=" w-100 d-flex flex-column " >
            <h1 className="tell-us-about-your-restaurant mb-4 text-center">Tell us about your restaurant</h1>
    
            <Form  className="w-100">
                <Form.Group className="mb-4" controlId="formEmail">
                <Form.Label className='input-label'>
                    Restaurant name <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control type="email" required />
                </Form.Group>
    
                <Form.Group className="mb-4" controlId="formPassword">
                <Form.Label className='input-label'>
                    Restaurant address<span className="text-danger">*</span>
                </Form.Label>
                <Form.Control type="text" required />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formPassword">
                <Form.Label className='input-label'>
                    Restaurant phone <span className="text-danger">*</span>
                </Form.Label>
                <InputGroup className="mb-3">
                    <DropdownButton
                    variant="outline-secondary"
                    title="Dropdown"
                    id="input-group-dropdown-1"
                    >
                    <Dropdown.Item href="#">Action</Dropdown.Item>
                    <Dropdown.Item href="#">Another action</Dropdown.Item>
                    <Dropdown.Item href="#">Something else here</Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item href="#">Separated link</Dropdown.Item>
                    </DropdownButton>
                    <Form.Control aria-label="Text input with dropdown button" />
                </InputGroup>
                </Form.Group>
            </Form>
            
            <Button type="submit" variant="danger" className="Next-button w-100 bg-[var(--color-red)]" onClick={onNext}>
                Next
            </Button>
            
            <p className='You-already-have-an-account'>You already have an account?<span><Button className='login-btn' variant='link' onClick={navigateToLogin}>Log in</Button></span></p>
            
        </div>
                
    )}