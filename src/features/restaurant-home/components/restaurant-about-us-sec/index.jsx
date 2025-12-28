import React, { useEffect } from "react";
import { Stack } from "react-bootstrap";
import { useRestaurantStore } from "../../store/restaurant.js";
import "./style.css";
import { RestaurantAboutUsSecSkeleton } from "../restaurant-about-us-sec-skeleton/index.jsx";

export function RestaurantAboutUsSec() {
  const { currentRestaurant, fetchRestaurant, loading } = useRestaurantStore();

  useEffect(() => {
    if (!currentRestaurant) fetchRestaurant();
  }, [currentRestaurant, fetchRestaurant]);

  if (loading || !currentRestaurant) {
  return <RestaurantAboutUsSecSkeleton />;
  }

  const restaurantData = currentRestaurant;

  const formatAboutUs = (text, restaurantName) => {
    if (!text || !restaurantName) return text;
    return text.replace(
      new RegExp(restaurantName, "gi"),
      `<span class="restaurant-name">${restaurantName}</span>`
    );
  };

  return (
    <Stack direction="column" className="about-us-container text-center">
      <h2 className="about-us-title">
        <span className="color-word">About</span> us
      </h2>
      <div
        className="about-us-text mx-auto"
        dangerouslySetInnerHTML={{
          __html: formatAboutUs(
            restaurantData?.settings?.about_us ||
              "Welcome to FLAT BURGER, where culinary excellence meets warm hospitality.\r\nOur journey began with a passion for creating unforgettable dining experiences.\r\nAt FLAT BURGER, we believe in using the freshest ingredients to craft dishes that delight the senses.",
            restaurantData?.settings?.title
          ),
        }}
      />
    </Stack>
  );
}
