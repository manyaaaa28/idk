import React from 'react'

export default function Home() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 md:pt-0 animated-clouds">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="md:w-1/2 text-center md:text-left reveal">
          <span className="text-ai-red font-semibold uppercase tracking-wider">Project Samadhaan</span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-tata-grey mt-4 leading-tight">
            No more queues.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">Just calm.</span>
          </h1>
          <p id="hero-subtitle" className="text-lg text-gray-600 mt-6 max-w-lg mx-auto md:mx-0">
            <span className="type-cursor">|</span>
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#demo" className="bg-ai-red text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg shadow-red-200 hover:bg-opacity-90 transition-all transform hover:scale-105">Experience the Demo</a>
            <a href="#solution" className="bg-white text-tata-grey px-8 py-3 rounded-full text-lg font-semibold shadow-md hover:shadow-xl transition-all border border-gray-200 transform hover:scale-105">Learn More</a>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center reveal" style={{transitionDelay: '200ms'}}>
          <div className="relative w-80 bg-tata-silver p-4 rounded-[40px] shadow-2xl border-8 border-gray-800">
             <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-5 bg-gray-800 rounded-b-lg"></div>
             <div className="bg-white rounded-[32px] overflow-hidden h-[600px] flex flex-col">
                 <div className="bg-ai-red text-white p-4 flex justify-between items-center">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                         <path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" />
                     </svg>
                     <span className="font-semibold">Samadhaan</span>
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                         <path d="M10 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM10 8.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM11.5 15.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
                     </svg>
                 </div>
                 <div className="p-6 flex-1 flex flex-col justify-center items-center text-center">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-16 h-16 text-ai-red opacity-80">
                         <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z" />
                     </svg>
                     <h3 className="font-bold text-lg text-tata-grey mt-4">Disruption Detected</h3>
                     <p className="text-gray-500 text-sm mt-2">Your flight AI-804 is cancelled. Let's get this sorted.</p>
                     <button className="mt-6 w-full bg-ai-red text-white py-3 rounded-lg font-semibold shadow">View Options</button>
                 </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}
