import React, { useEffect, useState } from 'react'

export default function Splash({ onHidden }) {
  const splashDuration = 5200
  const [fadingOut, setFadingOut] = useState(false)
  const [removed, setRemoved] = useState(false)

  useEffect(() => {
    // Start fade-out sequence after duration
    const t1 = setTimeout(() => {
      setFadingOut(true)
      if (onHidden) onHidden()
    }, splashDuration)

    // Remove from DOM after fade animation completes
    const t2 = setTimeout(() => {
      setRemoved(true)
    }, splashDuration + 1300)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (removed) return null

  return (
    <div id="splash-screen" className={`fixed inset-0 bg-white flex flex-col items-center justify-center z-[100] ${fadingOut ? 'splash-hidden' : ''}`}>
      <div className="relative flex items-center justify-center w-32 h-32">
        <svg id="splash-icon-plane" className="splash-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.875L6 12z" />
        </svg>
        <svg id="splash-icon-hotel" className="splash-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21M3 3h18M3 7.5h18M3 12h18m-4.5 9H12v-3.375c0-.621-.504-1.125-1.125-1.125h-1.5c-.621 0-1.125.504-1.125 1.125V21" />
        </svg>
        <svg id="splash-icon-coins" className="splash-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h1 id="splash-title" className="text-2xl font-semibold text-tata-grey mt-4 opacity-0" style={{animation: 'fade-in 1s 2s forwards'}}>Project Samadhaan</h1>
      <p id="splash-subtitle-static" className="text-lg text-gray-500 opacity-0" style={{animation: 'fade-in 1s 2.5s forwards'}}>The Resolution Engine</p>
    </div>
  )
}
