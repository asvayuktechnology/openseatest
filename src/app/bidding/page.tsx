import React from 'react'
import ComingSoon from '@/components/ui/common/ComingSoon'
export default function page() {
  return (
    <ComingSoon>
      <h2 className="text-[calc(1.325rem_+_0.65vw)] text-white font-medium mt-2">Bidding</h2>
      <span>
        <strong>Coming Soon...</strong>
      </span>

      <div className="mt-3 mb-3">
        Get ready to bid, win, and celebrate big!
      </div>

      <div className="mb-3">
        A thrilling new way to compete and win is on its way. Our upcoming bidding system lets you place strategic bids, watch live countdowns, and walk away with real rewards.
      </div>

      <strong className="block mb-2">What to Expect:</strong>
      <ul className="list-disc list-inside space-y-1 mb-4 text-white text-sm">
        <li className='ml-4 text-[16px]'>Real-time competitive bidding</li>
        <li className='ml-4 text-[16px]'>Transparent timers &amp; live status updates</li>
        <li className='ml-4 text-[16px]'>Random or manual winner selection</li>
        <li className='ml-4 text-[16px]'>Instant wallet rewards for winners</li>
        <li className='ml-4 text-[16px]'>Shareable digital ticket cards</li>
      </ul>

      <p>
        <b>One bid could change everything. Are you ready to play?</b>
      </p>
    </ComingSoon>
  )
}
