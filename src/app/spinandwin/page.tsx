import React from 'react'
import ComingSoon from '@/components/ui/common/ComingSoon'
export default function page() {
  return (
   <ComingSoon>
      <h2 className="text-[calc(1.325rem_+_0.65vw)] text-white font-medium mt-2">Spin Wheel</h2>
      <span>
        <strong>Coming Soon...</strong>
      </span>

      <div className="mt-3 mb-3">Get Ready to Spin &amp; Win</div>
      <div className="mb-3">Our exciting Spin the Wheel game is launching soon!</div>
      <div className="mb-3">
        Amazing prizes, surprise discounts, and exclusive deals are just a spin away.
      </div>

      <strong className="block mb-2">What to Expect:</strong>
      <ul className="list-disc list-inside space-y-1 mb-4 text-white text-sm">
        <li className='ml-4 ml-4 text-[16px]'>Secure your spot early!</li>
        <li className='ml-4 ml-4 text-[16px]'>Be the first to play and win BIG when we go live.</li>
      </ul>

      <p>
        <b>Launching Soon — Stay Tuned!</b>
      </p>
    </ComingSoon>
  )
}
