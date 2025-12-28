import React, { useEffect, useState } from "react";
import { Col, Row, Stack, Carousel } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import location from "../../../../assets/svg/location-icon.svg";
import { AppButton } from "../../../../shared/components/app-button";
import restaurantHeroImg from "../../../../assets/images/restaurant-hero-img.png";
import fiveStars from "../../../../assets/svg/five-stars.svg";
import { useRestaurantStore } from "../../store/restaurant.js";
import { sliderService }  from "../../services/api.js";
import "./style.css";
import { RestaurantHeroSecSkeleton } from "../restaurant-hero-sec-skeleton/index.jsx";

export function RestaurantHeroSec() {
  const navigate = useNavigate();
  const { currentRestaurant, fetchRestaurant, loading } = useRestaurantStore();
  const SLIDER_SLUG = "tempora";

  const [sliderImages, setSliderImages] = useState([]);
  const [sliderError, setSliderError] = useState(false);

  useEffect(() => {
    if (!currentRestaurant) {
      fetchRestaurant();
    }
  }, [currentRestaurant, fetchRestaurant]);

  useEffect(() => {
    const fetchSlider = async () => {
      try {
        const response = await sliderService.getBySlug(SLIDER_SLUG);

        const images = response?.data?.[0]?.images || [];

        if (images.length > 0) {
          setSliderImages(images);
        } else {
          setSliderError(true);
        }
      } catch (error) {
        console.error("Failed to load slider", error);
        setSliderError(true);
      }
    };

    fetchSlider();
  }, []);

  const handleReserveClick = () => {
    navigate(`/restaurants/${currentRestaurant.slug}/reserve`);
  };

  if (loading || !currentRestaurant) {
  return <RestaurantHeroSecSkeleton />;
  }

  const address = currentRestaurant.settings?.address || "Address not available";

  return (
    <Row className="hero-container justify-content-center align-items-center w-100 m-0 p-0">
      <Col md={6} className="hero-text-col d-flex flex-column justify-content-end align-items-center">
        <Stack gap={4} className="hero-text container justify-content-center align-items-start">
          <h3 className="hero-title">
            Best <span className="colored-text">Food</span>, Best <span className="colored-text">Services</span>!
          </h3>

          <p className="hero-details">
            Sandwiches, Fries & Burger with best taste awaits you.
          </p>

          <Stack direction="horizontal" className="restaurant-location justify-content-start align-items-end" gap={2}>
            <img src={location} alt="location" />
            <a className="hero-location" href="location icon">
              {address}
            </a>
          </Stack>

          <Stack direction="horizontal" gap={4} className="rating-section justify-content-start align-items-start pb-2">
            <p className="rating-title">Rating:</p>
            <img src={fiveStars} alt="five stars" width="150px" />
            <p className="rating">5.0</p>
          </Stack>

          <AppButton 
            label="Reserve a table" 
            BgColor="var(--color-orange)"
            color="white"
            onClick={handleReserveClick}
          />
        </Stack>
      </Col>

    <Col md={6} className="hero-img-col p-0 m-0 pb-5 ">
      {sliderImages.length > 0 && !sliderError ? (
        <Carousel controls indicators className="carousel-flip">
          {sliderImages.map((img, index) => (
            <Carousel.Item key={index}>
              <img
                className="d-block hero-slider-img"
                src={img}
                alt={`slide-${index}`}
                width="80%"
                height="370px"
              />
            </Carousel.Item>
          ))}
        </Carousel>
      ) : (
        <img
          src={restaurantHeroImg}
          alt="hero"
          className="hero-img img-fluid"
        />
      )}
    </Col>
    </Row>
  );
}



