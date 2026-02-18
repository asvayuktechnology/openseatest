import React from 'react'
import ComingSoon from '@/components/ui/common/ComingSoon'
import HomeLayout from '@/components/layouts/HomeLayout'
import Search from '@/components/Search/Search'
export default function page() {
  return (
    <HomeLayout>
      <Search />
    </HomeLayout>
  )
}
