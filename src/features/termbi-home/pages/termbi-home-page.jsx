import { Stack } from "react-bootstrap";
import { PricingPackagesSec } from "../components/pricing-packages-sec";
import { RestaurantAlreadyTrustInSec } from "../components/restaurants-already-trust-in trembi-sec";
import { TearmbiFeaturesSec } from "../components/termbi-features-sec";
import { TermbiHeroSec } from "../components/termbi-hero-sec";
import { WhyTermbiSec } from "../components/why-termbi-sec";
import { useState, useEffect } from "react";
import "./style.css";




export default function TermbiHomePage(){
    const [showBtn, setShowBtn] = useState(false);

    useEffect(() => {
      const onScroll = () => setShowBtn(window.pageYOffset > 300);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return(
        <>
        <Stack className="terimbi-home-secs-container">
           <TermbiHeroSec />
           <WhyTermbiSec />
           <RestaurantAlreadyTrustInSec />
           <PricingPackagesSec />
           <TearmbiFeaturesSec />
        </Stack>

        <button className={`termbi-back-to-top ${showBtn ? 'show' : ''}`} onClick={scrollToTop} aria-label="Back to top">↑</button>
        </>
    )
}  

