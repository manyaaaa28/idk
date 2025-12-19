import React, { useEffect, useState } from 'react'

export default function DemoApp() {
  const [activeScreen, setActiveScreen] = useState('demo-screen-1')
  const [demoState, setDemoState] = useState({
    flight: false,
    hotel: false,
    vouchers: false,
    flightChoice: '',
    hotelChoice: 'Taj Vivanta, Airport',
    voucherChoice: '1,500 NeuCoins'
  })

  useEffect(() => {
    // initial button state update mimic
  }, [])

  function switchScreen(id) {
    setActiveScreen(id)
    if (id === 'demo-screen-success') {
      setDemoState({ flight: false, hotel: false, vouchers: false, flightChoice: '', hotelChoice: 'Taj Vivanta, Airport', voucherChoice: '1,500 NeuCoins' })
    }
  }

  function handlePNRSubmit() {
    setActiveScreen('demo-screen-analyzing')
    setTimeout(() => {
      setActiveScreen('demo-screen-choice')
    }, 2500)
  }

  function handleButtonAction(id) {
    switch (id) {
      case 'btn-confirm-flight': {
        const selected = document.querySelector('input[name="flight-option"]:checked')
        setDemoState(prev => ({ ...prev, flight: true, flightChoice: selected ? selected.value : prev.flightChoice }))
        break
      }
      case 'btn-confirm-hotel': {
        setDemoState(prev => ({ ...prev, hotel: true }))
        break
      }
      case 'btn-confirm-vouchers': {
        setDemoState(prev => ({ ...prev, vouchers: true }))
        break
      }
      default:
        break
    }
  }

  return (
    <section id="demo" className="py-24 bg-soft-blue">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto reveal">
          <span className="text-ai-red font-semibold uppercase tracking-wider">Interactive Demo</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-tata-grey mt-4">Experience Samadhaan in Action.</h2>
          <p className="text-lg text-gray-600 mt-6">
            Enter a mock PNR (e.g., "ABCD12") and follow the simple, guided flow to see how a passenger resolves a flight cancellation in real-time.
          </p>
        </div>

        <div className="mt-16 max-w-lg mx-auto bg-gray-800 rounded-[40px] shadow-2xl border-8 border-gray-800 reveal">
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-2 h-16 bg-gray-800 rounded-r-md -ml-2"></div>
          <div className="absolute top-1/3 left-0 -translate-y-1/2 w-2 h-10 bg-gray-800 rounded-r-md -ml-2"></div>
          <div className="absolute top-1/3 right-0 translate-y-1/2 w-2 h-20 bg-gray-800 rounded-l-md -mr-2"></div>

          <div className="bg-white rounded-[32px] overflow-hidden min-h-[650px] flex flex-col">
            <div className="bg-white p-4 flex justify-between items-center border-b border-gray-200">
              <span className="text-sm font-medium text-gray-500">9:41 AM</span>
              <div className="w-24 h-5 bg-gray-800 rounded-b-lg"></div>
              <div className="flex space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-500"><path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5h-1.051a.75.75 0 01-.68-.433A12.001 12.001 0 012.43 4.18a.75.75 0 01-.432-.68V2.449z" clipRule="evenodd" /></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-500"><path fillRule="evenodd" d="M1.34 6.915A6.5 6.5 0 017.5 3.5a.75.75 0 010 1.5A5 5 0 003.04 8.65a.75.75 0 01-1.02-.351 11.454 11.454 0 01-.68-1.385zM12.5 3.5a6.5 6.5 0 016.16 3.415 11.454 11.454 0 01-.68 1.385.75.75 0 01-1.02.351A5 5 0 0012.5 5a.75.75 0 010-1.5z" clipRule="evenodd" /><path d="M6.75 12a.75.75 0 01.75-.75h5a.75.75 0 010 1.5h-5a.75.75 0 01-.75-.75zM10 3.75a.75.75 0 01.75.75v.01a.75.75 0 01-1.5 0V4.5a.75.75 0 01.75-.75zM10 6.5a.75.75 0 01.75.75v6a.75.75 0 01-1.5 0v-6a.75.75 0 01.75-.75zM13 8a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5a.75.75 0 01.75-.75zM7 8a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 017 8z" /></svg>
              </div>
            </div>

            <div id="demo-app" className="p-6 flex-1">

              <div id="demo-screen-1" className={`demo-screen ${activeScreen === 'demo-screen-1' ? 'active' : ''}`}>
                <div className="text-center mt-8">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Air_India_Logo.svg/1200px-Air_India_Logo.svg.png" alt="Air India Logo" className="h-12 mx-auto mb-4 opacity-80" onError={(e)=>{e.target.src='https://placehold.co/100x48/ffffff/4a4a4a?text=Air+India'}} />
                  <h3 className="text-xl font-bold text-tata-grey">Welcome, Passenger</h3>
                  <p className="text-gray-500 mt-2">Please enter your PNR to retrieve your booking.</p>

                  <div className="mt-8">
                    <label htmlFor="pnr" className="block text-sm font-medium text-gray-700 text-left">PNR Number</label>
                    <input type="text" id="pnr" defaultValue="ABCD12" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-ai-red focus:border-transparent" />
                  </div>

                  <button id="pnr-submit-btn" onClick={handlePNRSubmit} className="demo-btn mt-6 w-full bg-ai-red text-white py-3 rounded-lg font-semibold shadow hover:bg-opacity-90 transition-all" data-target="demo-screen-analyzing">
                    Check Booking
                  </button>
                </div>
              </div>

              <div id="demo-screen-analyzing" className={`demo-screen ${activeScreen === 'demo-screen-analyzing' ? 'active' : ''}`}>
                <div className="text-center pt-16 flex flex-col items-center">
                  <div className="relative w-24 h-24 mb-6">
                    <svg id="analyze-icon-cloud" className="weather-icon w-16 h-16 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.848 5.25 5.25 0 0 0-10.233 2.33A4.502 4.502 0 0 0 2.25 15Z" />
                    </svg>
                    <svg id="analyze-icon-rain" className="weather-icon w-16 h-16 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
                    </svg>
                    <svg id="analyze-icon-bolt" className="weather-icon w-16 h-16 text-yellow-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-tata-grey mt-4">Analyzing Data...</h3>
                  <p className="text-gray-500 mt-2">Checking latest flight status...</p>
                </div>
              </div>

              <div id="demo-screen-choice" className={`demo-screen ${activeScreen === 'demo-screen-choice' ? 'active' : ''}`}>
                <div className="text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-16 h-16 text-yellow-500 opacity-90 mx-auto">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                  </svg>
                  <h3 className="text-2xl font-bold text-tata-grey mt-4">High Disruption Risk Predicted</h3>
                  <p className="text-gray-600 mt-2 px-2">
                    Our AI predicts a <span className="font-bold text-ai-red">95% risk of cancellation</span> for flight <span className="font-semibold text-tata-grey">AI-804</span> due to severe weather forecasts.
                  </p>
                  <p className="text-gray-500 mt-6 font-medium">Choose your preferred proactive resolution:</p>

                  <div className="mt-6 space-y-4">
                    <button onClick={()=>{setActiveScreen('demo-screen-2');}} className="demo-btn w-full bg-ai-red text-white py-4 rounded-lg font-semibold shadow-lg shadow-red-200 transition-all hover:bg-opacity-90" data-target="demo-screen-2">
                      Accept Curated Tata Solution
                      <span className="block text-xs font-normal opacity-90">(New Flight + Hotel + Vouchers)</span>
                    </button>
                    
                    <button onClick={()=>{setActiveScreen('demo-screen-vouchers-only');}} className="demo-btn w-full bg-white border border-gray-300 text-tata-grey py-4 rounded-lg font-semibold shadow-sm transition-all hover:bg-gray-50" data-target="demo-screen-vouchers-only">
                      Opt for Vouchers Instead
                      <span className="block text-xs font-normal text-gray-500">(Make your own arrangements)</span>
                    </button>
                  </div>
                </div>
              </div>

              <div id="demo-screen-vouchers-only" className={`demo-screen ${activeScreen === 'demo-screen-vouchers-only' ? 'active' : ''}`}>
                <div className="text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-16 h-16 text-green-600 opacity-90 mx-auto">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6.75c0 1.23-.97 2.25-2.175 2.25H9.675a2.25 2.25 0 0 1-2.175-2.25c0-1.23.97-2.25 2.175-2.25h4.65c1.205 0 2.175 1.02 2.175 2.25Zm0 0v6.75h-6.75v-6.75h6.75Z" />
                  </svg>
                  
                  <h3 className="text-2xl font-bold text-tata-grey mt-4">Voucher Option Selected</h3>
                  <p className="text-gray-600 mt-2 px-2">
                    You've chosen to receive vouchers instead of the curated package.
                  </p>
                  <p className="text-gray-500 mt-6">The following vouchers have been sent to your registered email and mobile:</p>

                  <div className="mt-4 p-4 bg-tata-silver rounded-lg text-left">
                    <ul className="space-y-2">
                        <li className="flex justify-between"><span className="text-gray-700">Flight Voucher (Value:</span><span className="font-semibold text-tata-grey">₹5000)</span></li>
                        <li className="flex justify-between"><span className="text-gray-700">Hotel Voucher (Value:</span><span className="font-semibold text-tata-grey">₹4000)</span></li>
                        <li className="flex justify-between"><span className="text-gray-700">Meal Compensation (</span><span className="font-semibold text-tata-grey">1,500 NeuCoins)</span></li>
                    </ul>
                    <p className="text-center text-xs text-gray-500 mt-3">(Voucher values are illustrative)</p>
                  </div>

                  <div className="mt-8 space-y-4">
                    <button className="demo-btn w-full bg-green-600 text-white py-3 rounded-lg font-semibold shadow-lg shadow-green-200 transition-all hover:bg-green-700" onClick={()=>{handleButtonAction('btn-confirm-vouchers'); setActiveScreen('demo-screen-success')}}>Acknowledge & Confirm</button>
                    <button className="demo-btn mt-4 w-full text-center text-gray-500" onClick={()=>setActiveScreen('demo-screen-choice')}>Back to Choices</button>
                  </div>
              </div>

              <div id="demo-screen-2" className={`demo-screen ${activeScreen === 'demo-screen-2' ? 'active' : ''}`}>
                <div className="text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-16 h-16 text-ai-red opacity-80 mx-auto">
                       <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z" />
                  </svg>
                  <h3 className="text-2xl font-bold text-tata-grey mt-4">Disruption Detected</h3>
                  <p className="text-gray-500 mt-2">We're sorry, your flight <span className="font-semibold text-tata-grey">AI-804 to Mumbai</span> has been cancelled due to weather.</p>
                  <p className="text-gray-500 mt-1">Please select from the complimentary options below.</p>

                  <div className="mt-8 space-y-4">
                    <button id="btn-select-flight" className={`demo-btn w-full ${demoState.flight ? 'btn-completed' : 'bg-white border-2 border-ai-red text-ai-red'} py-4 rounded-lg font-semibold shadow-sm transition-all hover:bg-red-50 flex items-center justify-center`} onClick={()=>setActiveScreen('demo-screen-3')}>
                      <span className={`check-icon mr-2 ${demoState.flight ? '' : 'hidden'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-green-600"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                      </span>
                      <span>✈️ &nbsp; Rebook New Flight</span>
                    </button>

                    <button id="btn-select-hotel" className={`demo-btn w-full ${demoState.hotel ? 'btn-completed' : 'bg-white border border-gray-300 text-tata-grey'} py-4 rounded-lg font-semibold shadow-sm transition-all hover:bg-gray-50 flex items-center justify-center`} onClick={()=>setActiveScreen('demo-screen-4')}>
                      <span className={`check-icon mr-2 ${demoState.hotel ? '' : 'hidden'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-green-600"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                      </span>
                      <span>🏨 &nbsp; Book Hotel (1 Night)</span>
                    </button>

                    <button id="btn-select-vouchers" className={`demo-btn w-full ${demoState.vouchers ? 'btn-completed' : 'bg-white border border-gray-300 text-tata-grey'} py-4 rounded-lg font-semibold shadow-sm transition-all hover:bg-gray-50 flex items-center justify-center`} onClick={()=>setActiveScreen('demo-screen-5')}>
                      <span className={`check-icon mr-2 ${demoState.vouchers ? '' : 'hidden'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-green-600"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                      </span>
                      <span>💰 &nbsp; Get Meal Vouchers</span>
                    </button>

                    { (demoState.flight || demoState.hotel || demoState.vouchers) && (
                      <button id="btn-confirm-all" className="demo-btn w-full bg-green-600 text-white py-4 rounded-lg font-semibold shadow-lg transition-all hover:bg-green-700 mt-4" onClick={()=>setActiveScreen('demo-screen-6')}>Review & Confirm Selections</button>
                    ) }

                  </div>
                </div>
              </div>

              <div id="demo-screen-3" className={`demo-screen ${activeScreen === 'demo-screen-3' ? 'active' : ''}`}>
                 <h3 className="text-xl font-bold text-tata-grey mb-4">Select a New Flight</h3>
                 <div className="space-y-4">
                     <label className="block p-4 border border-gray-300 rounded-lg has-[:checked]:bg-soft-blue has-[:checked]:border-ai-red transition-all cursor-pointer">
                         <input type="radio" name="flight-option" value="AI-806 (Tomorrow, 9:00 AM)" className="mr-2 accent-ai-red" />
                         <span className="font-semibold">AI-806 (Tomorrow)</span>
                         <span className="block text-sm text-gray-500">Departs: 9:00 AM, Arrives: 11:05 AM</span>
                     </label>
                     <label className="block p-4 border border-gray-300 rounded-lg has-[:checked]:bg-soft-blue has-[:checked]:border-ai-red transition-all cursor-pointer">
                         <input type="radio" name="flight-option" value="AI-864 (Tomorrow, 1:30 PM)" className="mr-2 accent-ai-red" defaultChecked />
                         <span className="font-semibold">AI-864 (Tomorrow)</span>
                         <span className="block text-sm text-gray-500">Departs: 1:30 PM, Arrives: 3:35 PM</span>
                     </label>
                 </div>
                 <button id="btn-confirm-flight" className="demo-btn mt-8 w-full bg-ai-red text-white py-3 rounded-lg font-semibold shadow transition-all" onClick={()=>{handleButtonAction('btn-confirm-flight'); setActiveScreen('demo-screen-2')}}>Confirm New Flight</button>
                 <button className="demo-btn mt-4 w-full text-center text-gray-500" onClick={()=>setActiveScreen('demo-screen-2')}>Back to options</button>
             </div>
            
             <div id="demo-screen-4" className={`demo-screen ${activeScreen === 'demo-screen-4' ? 'active' : ''}`}>
                 <h3 className="text-xl font-bold text-tata-grey mb-4">Confirm Your Stay</h3>
                 <div className="p-4 border border-gray-200 rounded-lg shadow-sm">
                     <img src="https://assets.gqindia.com/photos/5cdc6032e994c8ee73b64f9f/master/pass/taj-hotel-mumbai.jpg" className="w-full h-32 object-cover rounded-lg" alt="Taj Hotel" onError={(e)=>{e.target.src='https://placehold.co/600x400/ef4444/white?text=Hotel+Image'}} />
                     <h4 className="font-bold text-lg mt-3">Taj Vivanta, Airport</h4>
                     <p className="text-sm text-gray-500">Includes: 1 Night Stay, Dinner & Breakfast</p>
                     <p className="text-sm font-semibold text-green-600 mt-2">Cost: Complimentary</p>
                 </div>
                 <button id="btn-confirm-hotel" className="demo-btn mt-8 w-full bg-ai-red text-white py-3 rounded-lg font-semibold shadow transition-all" onClick={()=>{handleButtonAction('btn-confirm-hotel'); setActiveScreen('demo-screen-2')}}>Book Hotel</button>
                 <button className="demo-btn mt-4 w-full text-center text-gray-500" onClick={()=>setActiveScreen('demo-screen-2')}>Back to options</button>
             </div>

             <div id="demo-screen-5" className={`demo-screen ${activeScreen === 'demo-screen-5' ? 'active' : ''}`}>
                 <h3 className="text-xl font-bold text-tata-grey mb-4">Confirm Meal Vouchers</h3>
                 <div className="p-6 border border-gray-200 rounded-lg shadow-sm text-center">
                     <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Tata_Neu_Logo.svg/1200px-Tata_Neu_Logo.svg.png" alt="Tata Neu" className="h-10 mx-auto mix-blend-multiply opacity-80" onError={(e)=>{e.target.src='https://placehold.co/100x40/ffffff/4a4a4a?text=Tata+Neu'}} />
                     <p className="text-lg font-semibold text-tata-grey mt-4">Credit 1,500 NeuCoins</p>
                     <p className="text-sm text-gray-500">(Value: ₹1,500) for meals.</p>
                 </div>
                 <button id="btn-confirm-vouchers" className="demo-btn mt-8 w-full bg-ai-red text-white py-3 rounded-lg font-semibold shadow transition-all" onClick={()=>{handleButtonAction('btn-confirm-vouchers'); setActiveScreen('demo-screen-2')}}>Get Vouchers</button>
                 <button className="demo-btn mt-4 w-full text-center text-gray-500" onClick={()=>setActiveScreen('demo-screen-2')}>Back to options</button>
             </div>

             <div id="demo-screen-6" className={`demo-screen ${activeScreen === 'demo-screen-6' ? 'active' : ''}`}>
                 <h3 className="text-2xl font-bold text-tata-grey mb-6 text-center">Review Your Selections</h3>
                 <div className="space-y-4">
                     <div id="summary-flight" className={`${demoState.flight ? '' : 'hidden'} p-4 bg-soft-blue border border-blue-200 rounded-lg`}>
                         <h4 className="font-semibold text-lg text-blue-800">✈️ New Flight</h4>
                         <p id="summary-flight-details" className="text-tata-grey mt-1">{demoState.flightChoice}</p>
                     </div>
                     <div id="summary-hotel" className={`${demoState.hotel ? '' : 'hidden'} p-4 bg-soft-blue border border-blue-200 rounded-lg`}>
                         <h4 className="font-semibold text-lg text-blue-800">🏨 Hotel Stay</h4>
                         <p id="summary-hotel-details" className="text-tata-grey mt-1">{demoState.hotelChoice}</p>
                     </div>
                     <div id="summary-vouchers" className={`${demoState.vouchers ? '' : 'hidden'} p-4 bg-soft-blue border border-blue-200 rounded-lg`}>
                         <h4 className="font-semibold text-lg text-blue-800">💰 Meal Vouchers</h4>
                         <p id="summary-vouchers-details" className="text-tata-grey mt-1">{demoState.voucherChoice}</p>
                     </div>
                 </div>
                 
                 <button className="demo-btn mt-8 w-full bg-green-600 text-white py-3 rounded-lg font-semibold shadow transition-all hover:bg-green-700" onClick={()=>setActiveScreen('demo-screen-success')}>Confirm & Resolve</button>
                 <button className="demo-btn mt-4 w-full text-center text-gray-500" onClick={()=>setActiveScreen('demo-screen-2')}>Back & Edit</button>
             </div>

             <div id="demo-screen-success" className={`demo-screen ${activeScreen === 'demo-screen-success' ? 'active' : ''}`}>
                 <div className="text-center flex flex-col items-center justify-center pt-12">
                     <div className="w-24 h-24">
                         <svg key={Math.random()} className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                             <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                             <path className="checkmark-path" fill="none" stroke="#4BB543" strokeWidth="4" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                         </svg>
                     </div>
                     <h3 className="text-2xl font-bold text-tata-grey mt-6">All Set!</h3>
                     <p className="text-lg text-gray-600 mt-2">Your resolution is confirmed.</p>
                     <p className="text-gray-500 mt-4">Your new itinerary and vouchers have been sent to your registered email and mobile number.</p>
                     <button id="btn-start-over" className="demo-btn mt-8 w-full bg-gray-200 text-tata-grey py-3 rounded-lg font-semibold transition-all" onClick={()=>{ setDemoState({flight:false,hotel:false,vouchers:false,flightChoice:'',hotelChoice:'Taj Vivanta, Airport',voucherChoice:'1,500 NeuCoins'}); setActiveScreen('demo-screen-1'); }}>Start Over</button>
                 </div>
             </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

Your last message was truncated due to token limits. I will continue converting the rest of the HTML to React components next. Would you like me to continue now? (Yes / No)