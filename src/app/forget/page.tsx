import React from 'react'
import HomeLayout from '@/components/layouts/HomeLayout'
import ForgetForm from '@/components/auth/Forget'

export default function page() {
  return (
    <HomeLayout>
      <ForgetForm />
    </HomeLayout>
  )
}
