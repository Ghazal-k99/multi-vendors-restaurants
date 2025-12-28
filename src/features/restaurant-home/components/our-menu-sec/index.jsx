import React, { useState, useEffect } from 'react';
import { Stack } from 'react-bootstrap';
import { TabBar } from '../../../../shared/components/tab-bar';
import categoryService from '../../services/api.js';
import { ToggleButtonListSec } from '../toggle-button-list-sec';
import { FoodListingCardMode } from '../food-listing-card-mode';
import { FoodListingListMode } from '../food-listing-list-mode';
import { FoodDetailsPopup } from '../food-details-popup';
import { useRestaurantStore } from '../../store/restaurant.js';
import './style.css';

export function OurMenuSec({ selectedCategory, setSelectedCategory }) {
  const [tabs, setTabs] = useState([]);
  const [defaultKey, setDefaultKey] = useState('');
  const [activeView, setActiveView] = useState("View as Cards");
  const [activeSort, setActiveSort] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const openPopup = () => setShowPopup(true);
  const closePopup = () => setShowPopup(false);

  const { currentRestaurant, fetchRestaurant } = useRestaurantStore();

  useEffect(() => {
    if (!currentRestaurant) fetchRestaurant(); 
  }, [currentRestaurant, fetchRestaurant]);

  useEffect(() => {
    categoryService.getWithProducts(8).then(response => {
      const apiTabs = response.data.map(cat => ({
        key: cat.id,
        label: cat.name,
        href: '',
        onClick: () => setSelectedCategory(cat.id)
      }));
      const allTabs = [
        { key: 'Popular', label: 'Popular', href: '', onClick: () => setSelectedCategory(null) },
        ...apiTabs
      ];
      setTabs(allTabs);
      setDefaultKey('Popular');
    });
  }, [setSelectedCategory]);

  const description = currentRestaurant?.description ;

  return (
    <>
      <Stack direction='column' className='our-menu-sec-container justify-content-center align-items-center text-center' gap={5}>
        <h2 className='about-us-title'>Our <span className='color-word'>Menu</span></h2>
        <p className='about-us-text'>{description}</p>

        {tabs.length > 0 && (
          <TabBar 
            defaultKey={defaultKey}
            tabs={tabs}
          />
        )}

        <ToggleButtonListSec activeView={activeView} setActiveView={setActiveView} activeSort={activeSort} setActiveSort={setActiveSort} />
        
        {activeView === "View as Cards" && <FoodListingCardMode onCardClick={openPopup} sortBy={activeSort} categoryId={selectedCategory} />}
        {activeView === "View as List" && <FoodListingListMode sortBy={activeSort} categoryId={selectedCategory} />}
      </Stack>

      <FoodDetailsPopup show={showPopup} handleClose={closePopup} />
    </>
  );
}
