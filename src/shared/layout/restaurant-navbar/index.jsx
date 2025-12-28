import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import flatBurgerLogo from '../../../assets/svg/flat-burger-restaurant-logo.svg';
import searchIcon from '../../../assets/svg/search-icon.svg';
import cartIcon from '../../../assets/svg/cart-icon.svg';
import user from '../../../assets/svg/user.svg';
import { LogInModal } from '../../../features/auth/components/restaurant-login-popup';
import { CreateAnAccount } from '../../../features/auth/components/restaurant-create-an-account-popup';
import unitedStateFlag from '../../../assets/images/united-states.png';
import unitedArabEmirates from '../../../assets/images/united-arab-emirates.png';
import { useRestaurantStore } from '../../../features/restaurant-home/store/restaurant.js';
import { useAuthStore } from '../../../features/auth/store/auth.js'
import { useCartStore } from '../../../features/cart/store/cart.js'
import './style.css';

export function RestaurantNavbar() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showCreateAccountModal, setShowCreateAccountModal] = useState(false);
  const [selectedFlag, setSelectedFlag] = useState(unitedStateFlag);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const navigate = useNavigate();
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);


  const { currentRestaurant, fetchRestaurant } = useRestaurantStore();
  


  useEffect(() => {
    if (!currentRestaurant) fetchRestaurant(); 
  }, [currentRestaurant, fetchRestaurant]);


  const cartItems = useCartStore(state => state.cartItems);
  const fetchCart = useCartStore(state => state.fetchCart);

  useEffect(() => {
    fetchCart();
  }, [fetchCart, currentRestaurant?.slug]);

  const cartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);

  
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 300);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleShow = () => setShowLoginModal(true);
  const handleClose = () => {
    setShowLoginModal(false);
  };
  
  const handleCreateAccount = () => {
    setShowLoginModal(false);
    setShowCreateAccountModal(true);
  };
  
  const handleCloseCreateAccount = () => setShowCreateAccountModal(false);
  
  const handleLogIn = () => {
    setShowCreateAccountModal(false);
    setShowLoginModal(true);
  };

  return (
    <>
    <Navbar expand="lg" style={{ backgroundColor: 'black' }} className="w-100 navbar-fixed">
      <Container>
        <Navbar.Brand href="#home">
          <img 
            src={currentRestaurant?.appearance?.logo || flatBurgerLogo} 
            alt="logo" 
            width="40px" 
          />
        </Navbar.Brand>
       
        <Nav className="me-auto gap-5">
          <input type="text" className='search-input' name="search" placeholder="Search for any product" />
        </Nav>
        
        <div className='d-flex gap-4'>
          <NavDropdown 
            title={<img src={selectedFlag} alt="selected flag" width="35px" />} 
            id="language-dropdown" 
            className="text-white"
          >
            <NavDropdown.Item href="#" onClick={() => setSelectedFlag(unitedArabEmirates)}>
              <img src={unitedArabEmirates} alt="united arab emirates flag" width='40px' />
            </NavDropdown.Item>
            <NavDropdown.Item href="#" onClick={() => setSelectedFlag(unitedStateFlag)}>
              <img src={unitedStateFlag} alt="united state flag" width='40px' />
            </NavDropdown.Item>
          </NavDropdown>

          <Button onClick={() => navigate(`/restaurants/${currentRestaurant.slug}/cart`)} className='cart-btn p-0' variant="link">
            <img src={cartIcon} alt="cart icon" width='25px' />
            {cartCount > 0 && <span className='cart-badge'>{cartCount}</span>}
          </Button>

          {isLoggedIn && (
            <Button onClick={() => navigate(`/restaurants/${currentRestaurant.slug}/profile`)} className='cart-btn p-0' variant="link">
              <img src={user} alt="user icon" width='25px' />
            </Button>
          )}
        </div>

        {!isLoggedIn && (
          <Button variant="outline-light" className="ms-lg-3 mt-2 mt-lg-0" onClick={handleShow}>
            Log in
          </Button>
        )}
      </Container>

      <LogInModal show={showLoginModal} handleClose={handleClose} onCreateAccount={handleCreateAccount} />
      <CreateAnAccount show={showCreateAccountModal} handleClose={handleCloseCreateAccount} onLogIn={handleLogIn} />
    </Navbar>

    {showScrollButton && (
      <button 
        onClick={scrollToTop} 
        className="scroll-to-top-btn"
      >
        ↑
      </button>
    )}
    </>
  );
}
