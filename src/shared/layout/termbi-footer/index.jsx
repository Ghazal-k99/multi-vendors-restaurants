import React from "react";
import { Container, Row, Col, Stack } from "react-bootstrap";
import InputGroup from 'react-bootstrap/InputGroup';
import Form from "react-bootstrap/Form";
import './style.css'
import logo from "../../../assets/svg/termbi-nav-logo.svg"
import facebook from "../../../assets/svg/facebook.svg"
import instagram from "../../../assets/svg/instagram.svg"
import x from "../../../assets/svg/x.svg"
import { AppButton } from "../../components/app-button";

export  function TermbiFooter() {
  return (
    <footer className="termbi-main-footer mt-5">
      <div className="pt-5 pb-4">
        <Container>
          <Row className="gy-4">
            <Col xs={12} md={6} lg={3} className="text-center text-md-start">
              <Stack >
                <div className="d-flex align-items-center gap-2 mb-2 justify-content-center justify-content-md-start">
                  <img
                    src={logo}
                    alt="Logo"
                    width="100px"
                  />
                </div>
              </Stack>
            </Col>

            <Col xs={12} md={6} lg={3} className="text-center text-md-start">
              <Stack gap={2}>
                <h6 className="fw-semibold">Features</h6>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  Get Website
                </a>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  Reservation
                </a>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  Ordering
                </a>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  Marketing
                </a>
              </Stack>
            </Col>

            <Col xs={12} md={6} lg={3} className="text-center text-md-start">
              <Stack gap={2}>
                <h6 className="fw-semibold">Quick Link</h6>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  Home
                </a>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  Services
                </a>
                <a href="#about-us" className="footer-link text-decoration-none hover-link">
                  About us
                </a>
                <a href="/contactus" className="footer-link text-decoration-none hover-link">
                  Contact us
                </a>
              </Stack>
            </Col>

            <Col xs={12} md={6} lg={3} className="text-center text-md-start">
              <Stack gap={2}>
                <h6 className="fw-semibold">Newsletters</h6>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  Stay up to date with our latest news, receive exclusive deals, and more
                </a>
                <InputGroup className="mb-3">
               
                <Form.Control
                  placeholder="Enter your email address"
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                />
                </InputGroup>
                <div className="d-flex justify-content-center justify-content-md-start">
                  <AppButton label="Subscribe"/>
                </div>
              </Stack>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="sub-footer py-3 bg-black">
        <Container>
          <Row className="align-items-center">
            <Col xs={12} lg={6} className="text-center text-lg-start mb-2 mb-lg-0">
              <small className="">Copyright @ 2024 | termbi</small>
            </Col>
            <Col xs={12} lg={6}>
              <Stack
                direction="horizontal"
                gap={3}
                className="justify-content-center justify-content-lg-end"
              >
                <a href="#" className=" text-decoration-none hover-link">
                  <img src={facebook} alt="facebook " />
                </a>
                <a href="#" className=" text-decoration-none hover-link">
                  <img src={instagram} alt="instagram" />
                </a>
                <a href="#" className=" text-decoration-none hover-link">
                  <img src={x} alt="x" />
                </a>
              </Stack>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
}
