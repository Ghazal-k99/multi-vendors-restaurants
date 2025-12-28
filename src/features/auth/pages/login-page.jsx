import React from 'react'
import { LoginForm } from '../components/login-form'
import { AuthLayout } from '../../../shared/layout/auth-layout'



export default function LoginPage() {
  return (
    <>
       <AuthLayout>
          <LoginForm />
       </AuthLayout>
    </>
  )
}