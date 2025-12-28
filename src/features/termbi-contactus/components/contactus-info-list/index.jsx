import React from 'react'
import { Stack } from 'react-bootstrap'
import { ContactusInfoItem } from '../contactus-info-item'
import phone from '../../../../assets/svg/phone-icon.svg'
import fax from '../../../../assets/svg/fax-icon.svg'
import email from '../../../../assets/svg/email-icon.svg'

export function ContactusInfoList() {
  const contactInfo = [
    { img: phone, title: "PHONE", details: "+44 543 871 1234" },
    { img: fax, title: "FAX", details: "+44 543 871 1234" },
    { img: email, title: "EMAIL", details: "info@termbi.com" }
  ]

  return (
    <>
      <Stack direction='horizontal' gap={4} className='justify-content-between align-items-center flex-wrap'>
        {contactInfo.map((item, index) => (
          <ContactusInfoItem key={index} img={item.img} title={item.title} details={item.details} />
        ))}
      </Stack>
    </>
  )
}


