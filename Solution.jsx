import React from 'react'

export default function Solution(){
  return (
    <section id="solution" className="py-24 bg-tata-silver">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto reveal">
          <span className="text-ai-red font-semibold uppercase tracking-wider">The Solution</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-tata-grey mt-4">Simple, Swift, Seamless.</h2>
          <p className="text-lg text-gray-600 mt-6">
            Project Samadhaan connects to the Tata ecosystem to provide instant resolutions in three simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform transition-all duration-300 hover:scale-105 hover:shadow-xl reveal">
                <div className="bg-soft-blue w-16 h-16 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-ai-red">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.875L6 12z" />
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-tata-grey mt-6 mb-3">Flight Rebooking</h3>
                <p className="text-gray-600">Instantly browse and select alternative Air India flights at no extra cost, right from your phone.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform transition-all duration-300 hover:scale-105 hover:shadow-xl reveal" style={{transitionDelay: '200ms'}}>
                <div className="bg-soft-blue w-16 h-16 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-ai-red">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21M3 3h18M3 7.5h18M3 12h18m-4.5 9H12v-3.375c0-.621-.504-1.125-1.125-1.125h-1.5c-.621 0-1.125.504-1.125 1.125V21" />
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-tata-grey mt-6 mb-3">Hotel Integration</h3>
                <p className="text-gray-600">Automatically book a complimentary stay at the nearest Taj, Vivanta, or Ginger hotel with IHCL integration.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform transition-all duration-300 hover:scale-105 hover:shadow-xl reveal" style={{transitionDelay: '400ms'}}>
                <div className="bg-soft-blue w-16 h-16 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-ai-red">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-tata-grey mt-6 mb-3">Meal Vouchers via Neu</h3>
                <p className="text-gray-600">Receive instant meal vouchers as Tata NeuCoins, redeemable at airport lounges, cafes, and partner outlets.</p>
            </div>
        </div>
      </div>
    </section>
  )
}
