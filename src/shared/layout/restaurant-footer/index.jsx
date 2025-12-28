import React, { useState, useEffect } from "react";
import { Container, Row, Col, Stack } from "react-bootstrap";
import InputGroup from 'react-bootstrap/InputGroup';
import Form from "react-bootstrap/Form";
import './style.css'
import logo from "../../../assets/svg/termbi-nav-logo.svg"
import restaurantLogo from "../../../assets/svg/flat-burger-restaurant-logo.svg"
import facebook from "../../../assets/svg/facebook.svg"
import instagram from "../../../assets/svg/instagram.svg"
import x from "../../../assets/svg/x.svg"
import arrow from "../../../assets/svg/arrow.svg"
import { AppButton } from "../../components/app-button";
import { restaurantService } from "../../../features/restaurant-home/services/api.js";

export  function RestaurantFooter() {
  const [workingHours, setWorkingHours] = useState([]);
  const [restaurantData, setRestaurantData] = useState(null);

  useEffect(() => {
    restaurantService.getWorkingHours('tempora').then(response => {
      setWorkingHours(response.data);
    }).catch(error => {
      console.error('Error fetching working hours:', error);
    });

    const fetchRestaurantData = async () => {
      try {
        const restaurantAdminId = 8;
        const data = await restaurantService.getSettings(restaurantAdminId);
        if (data.status) {
          setRestaurantData(data.data);
        }
      } catch (error) {
        console.error('Error fetching restaurant data:', error);
      }
    };
    
    fetchRestaurantData();
  }, []);

  const groupWorkingHours = () => {
    const groups = [];
    const workingDays = workingHours.filter(h => !h.is_off);
    
    if (workingDays.length > 0) {
      const timeSlot = `${workingDays[0].start?.slice(0,5)} TO ${workingDays[0].end?.slice(0,5)}`;
      const firstDay = workingDays[0].day.charAt(0) + workingDays[0].day.slice(1).toLowerCase();
      const lastDay = workingDays[workingDays.length - 1].day.charAt(0) + workingDays[workingDays.length - 1].day.slice(1).toLowerCase();
      const dayRange = firstDay === lastDay ? firstDay : `${firstDay} TO ${lastDay}`;
      groups.push(`${timeSlot} <br/> ${dayRange}`);
    }
    
    return groups;
  };

  const getSocialLink = (type) => {
    const link = restaurantData?.socialLinks?.find(link => link.type === type);
    return link?.url || '#';
  };
  return (
    <footer className="main-footer mt-5">
      <div className="pt-5 pb-4">
        <Container>
          <Row className="gy-4">
            <Col xs={12} md={6} lg={3}>
              <div className="text-center text-md-start">
                <div className="mb-3">
                  <img 
                    src={restaurantData?.appearance?.logo || restaurantLogo} 
                    alt="Logo" 
                    className="mb-2" 
                  />
                </div>
                
                <div className="mb-3">
                  <a href="#" className="footer-link text-decoration-none hover-link d-block mb-2">
                    Keep in touch
                  </a>
                </div>
                
                <div className="d-flex justify-content-center justify-content-md-start gap-3 mb-3">
                  <a href={getSocialLink('facebook')} className="text-decoration-none hover-link">
                    <img src={facebook} alt="facebook" />
                  </a>
                  <a href={getSocialLink('instagram')} className="text-decoration-none hover-link">
                    <img src={instagram} alt="instagram" />
                  </a>
                  <a href={getSocialLink('linkedin')} className="text-decoration-none hover-link">
                    <img src={x} alt="x" />
                  </a>
                </div>
                
                <div className="mb-2">
                  <a href="#" className="footer-link text-decoration-none hover-link d-block">
                    Provided by <img src={logo} alt="termbi logo" width="60px" />
                  </a>
                </div>
                
                <div>
                  <a href="#" className="footer-link text-decoration-none hover-link">
                    www.termbi.com
                  </a>
                </div>
              </div>
            </Col>

            <Col xs={12} md={6} lg={3} className="text-center text-md-start">
              <Stack gap={2}>
                <h6 className="fw-semibold">Opening Hours</h6>
                {groupWorkingHours().map((group, index) => (
                  <Stack key={index} direction="horizontal" className="justify-content-start align-items-start" gap={2}>
                    <img src={arrow} alt="arrow" />
                    <p dangerouslySetInnerHTML={{ __html: group }} />
                  </Stack>
                ))}
              </Stack>
            </Col>

            <Col xs={12} md={6} lg={3} className="text-center text-md-start">
              <Stack gap={2}>
                <h6 className="fw-semibold">Quick Link</h6>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  Reserve a table
                </a>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  Home
                </a>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  Menu
                </a>
                <a href="#" className="footer-link text-decoration-none hover-link">
                  About us
                </a>
                <a href="#" className="footer-link text-decoration-none hover-link">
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
                  <AppButton label="Subscribe" BgColor="var(--color-orange)"/>
                </div>
              </Stack>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="sub-footer py-3 ">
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
                <a href={getSocialLink('facebook')} className=" text-decoration-none hover-link">
                  <img src={facebook} alt="facebook " />
                </a>
                <a href={getSocialLink('instagram')} className=" text-decoration-none hover-link">
                  <img src={instagram} alt="instagram" />
                </a>
                <a href={getSocialLink('linkedin')} className=" text-decoration-none hover-link">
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
