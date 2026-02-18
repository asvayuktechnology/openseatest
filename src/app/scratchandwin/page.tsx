import React from 'react'
import ComingSoon from '@/components/ui/common/ComingSoon'
export default function page() {
  return (
    <ComingSoon >
      <h2 className='text-[calc(1.325rem_+_0.65vw)] text-white font-medium mt-2'>Scratch &amp; Win</h2>
      <span>
        <strong>Coming Soon...</strong>
      </span>
      <div className="mt-3 mb-3">
        A thrilling new way to win prizes, discounts, and exclusive rewards is
        almost here.
      </div>
      <div className="mb-3">
        Just scratch... and surprise yourself! Every card holds a chance to win — no
        losers, just varying levels of awesome.
      </div>
      <p>
        <b>Launching Very Soon — Don't Miss Out!</b>
      </p>
    </ComingSoon>
  )
}
