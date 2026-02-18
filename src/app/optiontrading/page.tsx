import React from 'react'
import ComingSoon from '@/components/ui/common/ComingSoon'
export default function page() {
  return (
     <ComingSoon>
      <h2 className="text-[calc(1.325rem_+_0.65vw)] text-white font-medium mt-2">
        Option Trading Platform Launching Soon!
      </h2>
      <span>
        <strong>Coming Soon...</strong>
      </span>
      <div className="mt-3 mb-3">
        Smart. Fast. Powerful.
        <br />
        A new way to trade options is almost here — built for both beginners and pros.
      </div>
      <div className="mb-3">
        Real-Time Market Access. Zero Compromise.
        <br />
        Trade calls and puts with confidence, backed by lightning-fast execution and intuitive tools.
      </div>
      <p>
        <b>Launching Soon – Be First to Trade Smarter.</b>
      </p>
    </ComingSoon>
  )
}
