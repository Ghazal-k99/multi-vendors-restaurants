import React from 'react'
import { useNavigate } from 'react-router-dom';
import { Stack } from 'react-bootstrap'
import user from '../../../../assets/svg/user.svg'
import manageProfile from '../../../../assets/svg/manage-profile-icon.svg'
import myOrder from '.././../../../assets/svg/my-order-icon.svg'
import myBooking from '../../../../assets/svg/my-bookings-icon.svg'
import myReviews from '../../../../assets/svg/my-reviews-icon.svg'
import logOut from '../../../../assets/svg/log-out.svg'
import { useAuthStore } from '../../../auth/store/auth.js'
import './style.css'

export function ManageProfileSidebar({ activeComponent, setActiveComponent }) {
  const navigate = useNavigate();
  const logout = useAuthStore(state => state.logout);
  const menuItems = [
    { icon: manageProfile, label: 'Manage Profile' },
    { icon: myOrder, label: 'My Orders' },
    { icon: myBooking, label: 'My Bookings' },
    { icon: myReviews, label: 'My Reviews' }
  ]

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className='sidebar-container shadow-sm p-5'>
      <Stack className='justify-content-between h-100'>
        <Stack>
          <Stack className='justify-content-center align-items-center mb-4'>
              <img src={user} alt="user" width="80px" className='mb-2' />
              <h5 className='user-name'>Ahmad AL-Ahmad</h5>
              <hr className='w-100 p-0 m-0' />
          </Stack>
          <Stack className='tabs-container justify-content-center align-items-center'>
              {menuItems.map((item, index) => (
                <Stack 
                  key={index} 
                  direction='horizontal' 
                  className={`justify-content-start align-items-center  ${activeComponent === item.label ? ' selected-tab py-2' : ''}`}
                  gap={3}
                  style={{ cursor: 'pointer', width: '100%' }}
                  onClick={() => setActiveComponent(item.label)}
                >
                    <img src={item.icon} alt={item.label} width='20px'/>
                    <p className='sidebar-label mb-0'>{item.label}</p>
                </Stack>
              ))}
          </Stack>
        </Stack>
        <Stack className='sidebar-bottom'>
          <hr />
          <Stack direction='horizontal' gap={3} style={{ cursor: 'pointer' }} onClick={handleLogout}>
            <img src={logOut} alt="log out icon" width='20px' />
            <p className='sidebar-label mb-0'>Log out</p>
          </Stack>
        </Stack>
      </Stack> 
    </div>
  )
}


