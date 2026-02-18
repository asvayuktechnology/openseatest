import React from 'react'
import ComingSoon from '@/components/ui/common/ComingSoon'
import Search from '@/components/Search/Search'
import HomeLayout from '@/components/layouts/HomeLayout'
export default function page() {
  return (
    <HomeLayout>
      <Search  title='Openseacap Market'/>
    </HomeLayout>
  )
}
