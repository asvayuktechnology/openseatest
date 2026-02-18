import React from 'react'
import HomeLayout from '@/components/layouts/HomeLayout'
import Profile from '@/components/profile/Profile'
export default function page() {
  return (
    <HomeLayout>
      <Profile />
    </HomeLayout>
  )
}