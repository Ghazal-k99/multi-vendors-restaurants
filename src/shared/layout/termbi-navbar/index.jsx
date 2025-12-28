import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import logo from '../../../assets/svg/termbi-nav-logo.svg';
import unitedStateFlag from '../../../assets/images/united-states.png';
import unitedArabEmirates from '../../../assets/images/united-arab-emirates.png';
import '../../../styles/variables.css';
import './style.css';

export function TermbiNavbar() {
  const navigate = useNavigate();
  const [selectedFlag, setSelectedFlag] = useState(unitedStateFlag);
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const onScroll = () => setScrolled(window.pageYOffset > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goToLogin = () => {
    navigate("/login");
  };

  const scrollToTop = (e) => {
    if (e) e.preventDefault();
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  return (
    
    <Navbar expand="lg" style={{ backgroundColor: 'var(--color-dark-gray)' }} className={`w-100 navbar-fixed ${scrolled ? 'scrolled' : ''}`} >
      <Container>
        <Navbar.Brand href="/" onClick={scrollToTop}>
          <img src={logo} alt="logo" width="100px" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" style={{borderColor: 'white'}} />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto gap-5 text-center">
            <Nav.Link href="/" className="text-white">Home</Nav.Link>
            <Nav.Link href="/Services" className="text-white">Services</Nav.Link>
            <Nav.Link href="#about-us" className="text-white">About us</Nav.Link>
            <Nav.Link href="/contactus" className="text-white">Contact us</Nav.Link>
            <Nav.Link href="/login" className="text-white d-lg-none">Log in</Nav.Link>
          </Nav>
          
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
          
          <Button variant="outline-light" className="d-none d-lg-block ms-lg-3 mt-2 mt-lg-0 " onClick={goToLogin}>
            Log in
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
