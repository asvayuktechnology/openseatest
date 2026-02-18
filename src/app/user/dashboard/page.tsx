import React from 'react'
import HomeLayout from '@/components/layouts/HomeLayout'
import UserDashboard from '@/components/dashboard/UserDashboard'
export default function page() {
  return (
    <HomeLayout>
      <UserDashboard />
    </HomeLayout>
  )
}
