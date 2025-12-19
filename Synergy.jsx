import React from 'react'

export default function Synergy(){
  return (
    <section id="synergy" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 text-center lg:text-left reveal">
            <span className="text-ai-red font-semibold uppercase tracking-wider">The Tata Synergy</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-tata-grey mt-4">Where technology meets trust.</h2>
            <p className="text-lg text-gray-600 mt-6">"Samadhaan" isn't just a tool; it's an engine that leverages the power of the Tata Group. By connecting Air India's passenger data with IHCL's hospitality and Tata Neu's digital commerce, we create a seamless, trusted resolution ecosystem.</p>
            <p className="text-lg text-gray-600 mt-4">This data flow ensures passengers are cared for, costs are managed, and brand loyalty is strengthened—the Tata way.</p>
          </div>

          <div className="lg:w-1/2 w-full reveal" style={{transitionDelay: '200ms'}}>
            <div className="bg-tata-silver p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex justify-between items-center text-center font-semibold">
                <div className="w-1/4">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Air_India_Logo.svg/1200px-Air_India_Logo.svg.png" alt="Air India Logo" className="h-10 mx-auto mb-2 mix-blend-multiply opacity-80" onError={(e)=>{e.target.src='https://placehold.co/100x40/f3f4f6/4a4a4a?text=Air+India'}} />
                  Air India
                </div>
                <div className="w-1/2 text-ai-red text-lg font-bold">Project Samadhaan</div>
                <div className="w-1/4">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Tata_Neu_Logo.svg/1200px-Tata_Neu_Logo.svg.png" alt="Tata Neu Logo" className="h-10 mx-auto mb-2 mix-blend-multiply opacity-80" onError={(e)=>{e.target.src='https://placehold.co/100x40/f3f4f6/4a4a4a?text=Tata+Neu'}} />
                  Tata Neu
                </div>
              </div>

              <div className="mt-8 space-y-6">
                <div className="flex items-center">
                  <div className="w-1/4 text-center"><span className="text-sm font-medium p-2 bg-red-100 text-red-700 rounded">Disruption</span></div>
                  <div className="w-3/4 px-4"><div className="flow-line"></div></div>
                </div>

                <div className="flex items-center">
                  <div className="w-1/4 text-center"><span className="text-sm font-medium p-2 bg-blue-100 text-blue-700 rounded">Flight API</span></div>
                  <div className="w-3/4 px-4"><div className="flow-line" style={{animationDelay: '-1s'}}></div></div>
                </div>

                <div className="flex items-center">
                  <div className="w-1/4 text-center"><span className="text-sm font-medium p-2 bg-yellow-100 text-yellow-700 rounded">IHCL API</span></div>
                  <div className="w-3/4 px-4"><div className="flow-line" style={{animationDelay: '-2s'}}></div></div>
                </div>

                <div className="flex items-center">
                  <div className="w-1/4 text-center"><span className="text-sm font-medium p-2 bg-green-100 text-green-700 rounded">NeuCoin API</span></div>
                  <div className="w-3/4 px-4"><div className="flow-line" style={{animationDelay: '-0.5s'}}></div></div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}