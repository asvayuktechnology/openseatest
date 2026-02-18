import React from 'react'
import PageTitle from '../ui/common/pagetitle/PageTitle'

const Rank = () => {
  return (
    <div className="container mx-auto mt-8 px-2">
            <PageTitle title='My Transaction History' />
            <div className="text-slate-200 rounded-lg  p-6">
      {/* User Details */}
      <h4 className="text-xl font-semibold mb-4 text-left">User Details</h4>
      <div className="mb-4 text-left">
        <p className="mb-1">
          <strong>Name:</strong> team.metabt
        </p>
        <p className="mb-1">
          <strong>Email:</strong> team.metabt@gmail.com
        </p>
        <p className="mb-1">
          <strong>Current Rank:</strong> META STAR Club (Minimum 15 new business)
        </p>
        <p className="mb-1">
          <strong>Rank Maintained:</strong> META STAR Club
        </p>
        <p className="mb-1">
          <strong>Rank Updated:</strong> May 29, 2025
        </p>
      </div>

      {/* Team and Community Section */}
      <h4 className="text-2xl font-semibold text-center">Team and Community Details</h4>    
      {/* table below  */}
      {/* <Table/> */}
    </div>
        </div>
  )
}

export default Rank