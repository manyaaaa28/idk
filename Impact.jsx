import React from 'react'

export default function Impact(){
  return (
    <section id="impact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
         <div className="text-center max-w-3xl mx-auto reveal">
            <span className="text-ai-red font-semibold uppercase tracking-wider">Impact & Benefits</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-tata-grey mt-4">A Win-Win Resolution.</h2>
            <p className="text-lg text-gray-600 mt-6">This platform benefits everyone, from the passenger at the gate to the entire Tata ecosystem.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 mt-16">
              <div className="bg-tata-silver p-8 rounded-2xl shadow-lg border border-gray-100 reveal transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-ai-red">
                <h3 className="text-3xl font-bold text-tata-grey mb-6">Passenger Perspective</h3>
                <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-green-500 flex-shrink-0 mt-1"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                        <div>
                            <h4 className="font-semibold text-lg">Stress-Free Resolution</h4>
                            <p className="text-gray-600">Eliminates anxiety and long queues. Get immediate answers and solutions.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-green-500 flex-shrink-0 mt-1"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                        <div>
                            <h4 className="font-semibold text-lg">Empowerment & Control</h4>
                            <p className="text-gray-600">Passengers choose their preferred solution (flight, hotel) instantly.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-green-500 flex-shrink-0 mt-1"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                        <div>
                            <h4 className="font-semibold text-lg">Immediate Compensation</h4>
                            <p className="text-gray-600">Vouchers and bookings are confirmed in seconds, not hours or days.</p>
                        </div>
                    </li>
                </ul>
            </div>
            
            <div className="bg-tata-silver p-8 rounded-2xl shadow-lg border border-gray-100 reveal transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500" style={{transitionDelay: '200ms'}}>
                <h3 className="text-3xl font-bold text-tata-grey mb-6">Tata Ecosystem Benefits</h3>
                <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v4.59L7.3 9.24a.75.75 0 00-1.1 1.02l3.25 3.5a.75.75 0 001.1 0l3.25-3.5a.75.75 0 10-1.1-1.02l-1.95 2.1V6.75z" clipRule="evenodd" /></svg>
                        <div>
                            <h4 className="font-semibold text-lg">Operational Cost Savings</h4>
                            <p className="text-gray-600">Reduces load on ground staff and call centers by automating resolution.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1.25-4.25a.75.75 0 011.04-1.08l2.5 2.25a.75.75 0 11-1.04 1.08l-2.5-2.25zM10 11.25a.75.75 0 01-.75-.75V6a.75.75 0 011.5 0v4.5a.75.75 0 01-.75.75z" clipRule="evenodd" /></svg>
                        <div>
                            <h4 className="font-semibold text-lg">Increased Brand Loyalty</h4>
                            <p className="text-gray-600">Turns a negative experience into a positive, seamless one, building trust.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM11 7a.75.75 0 01.75.75v5.5a.75.75 0 01-1.5 0v-5.5A.75.75 0 0111 7zM9 9a.75.75 0 00-.75.75v3.5a.75.75 0 001.5 0v-3.5A.75.75 0 009 9zM7 11.25a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 017 11.25zM13 9.75a.75.75 0 00-.75.75v1.5a.75.75 0 001.5 0v-1.5a.75.75 0 00-.75-.75z" clipRule="evenodd" /></svg>
                        <div>
                            <h4 className="font-semibold text-lg">Deepens Ecosystem Synergy</h4>
                            <p className="text-gray-600">Drives revenue to IHCL and promotes Tata Neu as a central digital wallet.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
      </div>
    </section>
  )
}
