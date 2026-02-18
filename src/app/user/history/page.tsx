import React from 'react'
import HomeLayout from '@/components/layouts/HomeLayout'
import History from '@/components/history/History'
export default function page() {
  return (
    <HomeLayout>
      <History />
    </HomeLayout>
  )
}