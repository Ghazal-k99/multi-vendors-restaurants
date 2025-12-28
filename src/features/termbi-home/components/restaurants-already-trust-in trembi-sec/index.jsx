import React, { useEffect } from 'react';
import "./style.css"
import { useNavigate } from "react-router-dom"
import termbi from "../../../../assets/svg/termbi-black-logo.svg"
import tavernaLogo from "../../../../assets/svg/taverna-logo.svg"
import meltyWayLogo from "../../../../assets/svg/melty-way-logo.svg"
import goodTestLogo from "../../../../assets/svg/good-test-logo.svg"
import sparroLogo from "../../../../assets/svg/sparro-logo.svg"
import aldinaireLogo from "../../../../assets/svg/aldinaire-kitchen-logo.svg"
import flatBurgerLogo from "../../../../assets/svg/flat-burger-restaurant-logo.svg"
import { useRestaurantStore } from '../../../restaurant-home/store/restaurant.js';
import { Stack } from "react-bootstrap"

export function RestaurantAlreadyTrustInSec() {
    const navigate = useNavigate();
    const { currentRestaurant, fetchRestaurant } = useRestaurantStore();
    const handleRestaurantClick = () => {
        navigate(`/restaurants/${currentRestaurant.slug}`);
    };

    useEffect(() => {
        if (!currentRestaurant) fetchRestaurant(); 
      }, [currentRestaurant, fetchRestaurant]);

    const restaurantLogos = [
        { src: tavernaLogo, alt: "taverna logo" },
        { src: meltyWayLogo, alt: "melty way logo" },
        { src: goodTestLogo, alt: "good test logo" },
        { src: sparroLogo, alt: "sparro logo" },
        { src: aldinaireLogo, alt: "aldinaire logo" },
    ]

    return (
        <div className="sec-container container">
            <Stack className="d-flex justify-content-center align-items-center gap-4">
                <h3 className="restaurant-already-trust-in-title">restaurants already trust in <span> <img src={termbi} alt="logo" className="termbi-logo" width="130px" /></span> </h3>
                <div className="restaurant-logos-slider">
                    <div className="logos-track">
                        {restaurantLogos.concat(restaurantLogos).map((logo, index) => (
                            <img 
                                className="restaurant-logo" 
                                key={index} 
                                src={logo.src} 
                                alt={logo.alt} 
                                width="180px" 
                                onClick={handleRestaurantClick}
                                style={{cursor: 'pointer'}}
                            />
                        ))}
                    </div>
                </div>
            </Stack>
        </div>
    )
}