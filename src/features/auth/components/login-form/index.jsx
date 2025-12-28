import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { Form, Button, Container } from 'react-bootstrap';
import { authService } from '../../services/api.js';
import { useAuthStore } from '../../store/auth.js';
import './style.css';

export function LoginForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const login = useAuthStore(state => state.login);
  const redirectAfterLogin = useAuthStore(state => state.redirectAfterLogin);
  const clearRedirectAfterLogin = useAuthStore(
    state => state.clearRedirectAfterLogin
  );
  
  const navigateTORegisterPage = () => {
    navigate('/register');
  };
  
  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log('Form data:', formData);
    try {
      const response = await authService.login(formData);
      const data = response?.data ?? response;
      console.log('Login payload:', data);

      if (data && data.access_token) {
        login(data.user, data.access_token);
        if (redirectAfterLogin) {
          navigate(redirectAfterLogin);
          clearRedirectAfterLogin();
        } else {
          navigate('/');
        }
      } else {
        console.error('No access token in response');
      }
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <Container
      fluid
      className="login-form-container d-flex flex-column justify-content-center align-items-center vh-100"
    >
      <div className="w-100 d-flex flex-column justify-content-center align-items-center gap-5 p-5" >
        <h1 className="login-title mb-4 text-center">Log in</h1>

        <Form onSubmit={handleSubmit} className="w-100">
          <Form.Group className="mb-4" controlId="formEmail">
            <Form.Label className='input-label'>
              Email <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control 
              type="email" 
              required 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="formPassword">
            <Form.Label className='input-label'>
              Password <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control 
              type="password" 
              required 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </Form.Group>

          <Button  type="submit" variant="danger" className="login-button w-100 bg-[var(--color-red)]">
            Log in
          </Button>
          
        </Form>
        <p className='new-in-termbi'>New in termbi? <span><Button className='register-btn' variant='link'onClick={navigateTORegisterPage} >Register</Button></span> </p>
      </div>
    </Container>
  );
}
