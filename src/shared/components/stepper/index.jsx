import React from 'react';
import './style.css';

export function Stepper({ steps, currentStep }) {
  return (
    <div className="stepper-container">
      {steps.map((step, index) => {
        const isActive = index === currentStep - 1;
        const isCompleted = index < currentStep - 1;

        return (
          <div key={index} className="step-item">
            <div
              className={`step-circle ${
                isCompleted ? 'completed' : isActive ? 'active' : ''
              }`}
            >
              {index === steps.length - 1 ? '✓' : index + 1}
            </div>
            {index < steps.length - 1 && (
              <div className={`step-line ${isCompleted ? 'completed' : ''}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
