import React from 'react'

export default function About(){
  return (
    <section id="about" className="py-24 bg-tata-silver">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16">
            <div className="reveal">
              <h2 className="text-3xl font-extrabold text-tata-grey mb-6">About Project Samadhaan</h2>
              <p className="text-lg text-gray-600 mb-4">
                  "Samadhaan" (Hindi for "Resolution") was born as a <strong>conceptual entry for the Tata Imagination Challenge</strong> with a singular vision: to solve one of the most stressful parts of air travel.
              </p>
              <p className="text-gray-600">It is a conceptual prototype designed for the TATA Imagination Challenge, demonstrating how the group's diverse assets can be unified by technology to create unparalleled customer experiences. It represents a futuristic, empathetic, and efficient approach to service.</p>
          </div>
          
          <div className="reveal" style={{transitionDelay: '200ms'}}>
              <h2 className="text-3xl font-extrabold text-tata-grey mb-6">Get in Touch</h2>
              <form id="contact-form" action="#" method="POST">
                  <div className="space-y-4">
                      <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                          <input type="text" id="name" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-ai-red" />
                      </div>
                      <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                          <input type="email" id="email" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-ai-red" />
                      </div>
                      <div>
                          <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                          <textarea id="message" rows="4" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-ai-red"></textarea>
                      </div>
                      <div>
                          <button type="submit" className="w-full bg-ai-red text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg shadow-red-200 hover:bg-opacity-90 transition-all">Send Message</button>
                      </div>
                      <div id="contact-form-success" className="hidden text-center text-green-700 font-semibold">Thank you! Your message has been sent.</div>
                  </div>
              </form>
          </div>
      </div>
    </section>
  )
}