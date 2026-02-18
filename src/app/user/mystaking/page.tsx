import React from 'react'
import HomeLayout from '@/components/layouts/HomeLayout'
import MyStaking from '@/components/staking/MyStaking'

export default function page() {
  return (
    <HomeLayout>
      <MyStaking/>
    </HomeLayout>
  )
}