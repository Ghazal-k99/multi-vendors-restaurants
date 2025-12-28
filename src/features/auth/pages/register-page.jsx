import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { AuthLayout } from '../../../shared/layout/auth-layout';
import { Stepper } from '../../../shared/components/stepper';
import { RegisterFormStep2 } from '../components/register-form-step-2';
import { Button, Container } from 'react-bootstrap';
import { RegisterFormStep1 } from '../components/register-form-step-1';
import { RegisterFormStep3 } from '../components/register-form-step-3';
import './register-style.css'

export default function RegisterPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const navigate = useNavigate();
    const navigateTOLoginPage = () => {
        navigate('/login');
    };

  const steps = ['Restaurant Info', 'Owner Details', 'Password','Confirm'];

  return (
    <AuthLayout>
      <div className='register-form-container' >  
          <Stepper steps={steps} currentStep={currentStep} />

         
          {currentStep === 1 && <RegisterFormStep1 onNext={() => setCurrentStep(2)} navigateToLogin={navigateTOLoginPage} />}
          {currentStep === 2 && <RegisterFormStep2 onNext={() => setCurrentStep(3)} navigateToLogin={navigateTOLoginPage} />}
          {currentStep === 3 && <RegisterFormStep3 onNext={() => setCurrentStep(4)} navigateToLogin={navigateTOLoginPage} />}
      </div>  
    </AuthLayout>
  );
}
