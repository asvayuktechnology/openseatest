"use client"
import React from 'react'
import HomeLayout from '@/components/layouts/HomeLayout'
import Login from '@/components/auth/Login'
export default function page() {
  return (
    <HomeLayout>
      <Login />
    </HomeLayout>
  )
}
