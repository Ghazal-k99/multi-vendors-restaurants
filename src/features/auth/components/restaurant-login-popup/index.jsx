import React, { useState } from 'react';
import { Modal, Form, Button } from 'react-bootstrap';
import greyFacebook from '../../../../assets/svg/facebook-grey-icon.svg';
import greyGoogle from '../../../../assets/svg/google-grey-icon.svg';
import eye from '../../../../assets/svg/eye-icon.svg';
import authService from '../../services/api.js';
import { useAuthStore } from '../../store/auth.js';
import { useNavigate } from 'react-router-dom';
import './style.css';

export function LogInModal({ show, handleClose, onCreateAccount }) {
  // Zustand store
  const login = useAuthStore(state => state.login);
  const executePostLoginCallback = useAuthStore(
    state => state.executePostLoginCallback
  );
  const redirectAfterLogin = useAuthStore(state => state.redirectAfterLogin);
  const clearRedirectAfterLogin = useAuthStore(state => state.clearRedirectAfterLogin);
  const navigate = useNavigate();

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const togglePasswordVisibility = () => {
    setPasswordVisible(prev => !prev);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const response = await authService.login(formData);

    console.log('LOGIN RESPONSE:', response);

    const data = response?.data ?? response;

    const token = data?.access_token ?? data?.token ?? data?.accessToken ?? data?.authorization;

    if (!token) {
      throw new Error('Invalid login response: missing token');
    }

    login(data.user, token);

    try {
      localStorage.setItem('token', token);
    } catch (err) {
      console.warn('Could not write token to localStorage', err);
    }

    handleClose?.(true);

    if (redirectAfterLogin) {
      try {
        navigate(redirectAfterLogin);
      } catch (err) {
        console.warn('Navigation failed after login', err);
      }
      clearRedirectAfterLogin();
      return;
    }

    executePostLoginCallback();
  } catch (error) {
    console.error('Login error:', error);
    alert('Login failed. Please verify your email and password.');
  } finally {
    setIsLoading(false);
  }
};


  return (
    <Modal
      show={show}
      onHide={() => handleClose(false)}
      centered
      dialogClassName="modal-login"
    >
      <Modal.Body className="log-in-popup-container px-4 pb-5">
        <h3 className="log-in-title text-center mb-4">Log in</h3>

        <Form onSubmit={handleSubmit}>
          {/* Email */}
          <Form.Group className="popup-input-label mb-3">
            <Form.Control
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
          </Form.Group>

          {/* Password */}
          <Form.Group className="mb-3 position-relative">
            <Form.Control
              type={passwordVisible ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
            <img
              src={eye}
              alt="toggle password"
              onClick={togglePasswordVisibility}
              className="password-eye-icon"
              width="20"
            />
          </Form.Group>

          {/* Login button */}
          <Button
            variant="danger"
            type="submit"
            className="w-100 fw-bold py-1 mb-3"
            style={{ backgroundColor: '#e53935', borderColor: '#e53935' }}
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Log in'}
          </Button>

          {/* OR */}
          <div className="text-center my-3 text-muted position-relative">
            <hr className="my-0" />
            <span className="or-separator">OR</span>
          </div>

          {/* Google */}
          <Button
            variant="outline-secondary"
            className="continue-with-google-btn gap-4 w-100 py-2 mb-2 d-flex align-items-center justify-content-center"
            disabled
          >
            <img src={greyGoogle} alt="google" width="20" />
            Continue with Google
          </Button>

          {/* Facebook */}
          <Button
            variant="outline-secondary"
            className="continue-with-facebook-btn gap-4 w-100 py-2 mb-4 d-flex align-items-center justify-content-center"
            disabled
          >
            <img src={greyFacebook} alt="facebook" width="20" />
            Continue with Facebook
          </Button>
        </Form>

        {/* Create account */}
        <p className="new-in-termbi-title text-center mt-3 mb-0">
          New in termbi?{' '}
          <a
            href="#"
            className="text-danger fw-bold text-decoration-none"
            onClick={(e) => {
              e.preventDefault();
              handleClose(false);
              onCreateAccount();
            }}
          >
            Create new account
          </a>
        </p>
      </Modal.Body>
    </Modal>
  );
}
