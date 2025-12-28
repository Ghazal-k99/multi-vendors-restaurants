
import React, { useState } from 'react';
import {  Stack } from 'react-bootstrap';
import { ReserveTypeList } from '../components/reserve-type-list';
import { ReserveATableForm } from '../components/reserve-a-table-form';
import { ReserveMultipleTablesForm } from '../components/reserve-multiple-tables-form';
import { ReserveAllRestaurantForm } from '../components/reserve-all-restaurant-form';
import { ReserveForEventForm } from '../components/reserve-for-event-form';
import { useAuthStore } from '../../auth/store/auth.js';
import './reserve-page-style.css'
import { LogInModal } from '../../auth/components/restaurant-login-popup';



export default function ReservePage() {
    const [selectedType, setSelectedType] = useState(1);
    const [showLoginModal, setShowLoginModal] = useState(false);
    
    const isLoggedIn = useAuthStore(state => state.isLoggedIn);

    const setPostLoginCallback = useAuthStore(
    state => state.setPostLoginCallback
  );

    const checkAuthBeforeSubmit = (afterLoginCallback) => {
        if (!isLoggedIn) {
            setPostLoginCallback(afterLoginCallback);
            setShowLoginModal(true);
            return false;
        }
        return true;
    };
    const renderForm = () => {
        switch(selectedType) {
            case 1:
                return <ReserveATableForm checkAuth={checkAuthBeforeSubmit} />;
            case 2:
                return <ReserveMultipleTablesForm checkAuth={checkAuthBeforeSubmit} />;
            case 3:
                return <ReserveAllRestaurantForm checkAuth={checkAuthBeforeSubmit} />;
            case 4:
                return <ReserveForEventForm checkAuth={checkAuthBeforeSubmit} />;
            default:
                return <ReserveATableForm checkAuth={checkAuthBeforeSubmit} />;
        }
    };
    
    return (
        <Stack className='container reserve-page-container'>
            <Stack>
                <h2 className='reserve-details-title'> <span className='reserve-red-word'>Reserve</span> Details</h2>
            </Stack>    
            <ReserveTypeList onTypeSelect={setSelectedType} selectedType={selectedType} />
            {renderForm()}

            <LogInModal
                show={showLoginModal}
                handleClose={() => setShowLoginModal(false)}
                onCreateAccount={() => alert("Redirect to create account page")}
            />
        </Stack>    
    );
}
