import React, { useEffect, useState } from 'react'
import Splash from './components/Splash'
import Header from './components/Header'
import Home from './components/Home'
import Solution from './components/Solution'
import Synergy from './components/Synergy'
import DemoApp from './components/DemoApp'
import Impact from './components/Impact'
import About from './components/About'
import Footer from './components/Footer'

export default function App() {
  const [splashHidden, setSplashHidden] = useState(false)

  useEffect(() => {
    // Scroll reveal observer
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealElements.forEach(el => observer.observe(el));

    // Typewriter effect
    const typeText = "Turning flight disruption chaos into a calm, resolved experience. Instantly manage cancellations, hotels, and meals—all powered by the Tata ecosystem.";
    const typeElement = document.getElementById('hero-subtitle');
    let charIndex = 0;
    function typeWriter() {
      if (!typeElement) return
      if (charIndex < typeText.length) {
        typeElement.innerHTML = typeText.substring(0, charIndex + 1) + '<span class="type-cursor">|</span>';
        charIndex++;
        setTimeout(typeWriter, 40);
      } else {
        typeElement.innerHTML = typeText;
      }
    }
    const t = setTimeout(typeWriter, 5200 + 300);

    // Contact form
    const contactForm = document.getElementById('contact-form');
    function handleContactSubmit(e){
      e.preventDefault();
      const successMessage = document.getElementById('contact-form-success');
      if (successMessage) {
        successMessage.classList.remove('hidden');
      }
      contactForm.reset();
      setTimeout(() => {
        if (successMessage) successMessage.classList.add('hidden');
      }, 3000);
    }

    if (contactForm) contactForm.addEventListener('submit', handleContactSubmit);

    return () => {
      clearTimeout(t);
      if (contactForm) contactForm.removeEventListener('submit', handleContactSubmit);
      observer.disconnect();
    }
  }, [])

  return (
    <div className={`bg-white ${!splashHidden ? 'overflow-hidden' : 'overflow-auto'}`}>
      <Splash onHidden={() => setSplashHidden(true)} />
      <Header />
      <main>
        <Home />
        <Solution />
        <Synergy />
        <DemoApp />
        <Impact />
        <About />
      </main>
      <Footer />
    </div>
  )
}
