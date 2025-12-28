import React from 'react'
import DatePicker from 'react-datepicker'
import "react-datepicker/dist/react-datepicker.css"
import './style.css'

export function AppDatePicker({ selected, onChange, placeholder = "Select Date" }) {
  const CustomInput = ({ value, onClick }) => (
    <div
      className="reserve-form-input shadow-sm form-control date-picker-input px-4"
      onClick={onClick}
    >
      {value || placeholder}
      <span className="dropdown-toggle"></span> 
    </div>
  )

  return (
    <DatePicker
      selected={selected}
      onChange={onChange}
      dateFormat="dd/MM/yyyy"
      placeholderText={placeholder}
      customInput={<CustomInput />}
    />
  )
}