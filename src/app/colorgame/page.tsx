import React from 'react'
import ComingSoon from '@/components/ui/common/ComingSoon'
export default function page() {
  return (
    <ComingSoon>
      <h2 className="text-[calc(1.325rem_+_0.65vw)] text-white font-medium mt-2">
        Color Game is Almost Here!
      </h2>
      <span>
        <strong>Coming Soon...</strong>
      </span>
      <div className="mt-3 mb-3">
        Pick a color. Place your bet. Win big.
        <br />
        An addictive new way to play and earn is launching soon!
      </div>
      <div className="mb-3">
        Fast. Fun. Full of Surprises.
        <br />
        Test your luck and instincts in the most colorful game on the web.
      </div>
      <p>
        <b>Launching Soon – Stay Tuned!</b>
      </p>
    </ComingSoon>
  )
}
