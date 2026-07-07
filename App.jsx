import { useState } from 'react'
import Navbar from './Portfolio/Navbar'
import Hero from './Portfolio/Hero'
import About from './Portfolio/About'
import Skills from './Portfolio/Skills'
import Projects from './Portfolio/Projects'
import Contact from './Portfolio/Contact'
import Ai from './assets/AI.jpg'
import car from './assets/car.jpg'
import crypto from './assets/Crypto.jpg'
import Ecommerce from './assets/Ecommerce.jpg'
import Fitness from './assets/Fitness.jpg'
import Travel from './assets/Travel.jpg'



import './App.css'

function App() {

  return (
    <>
      <div className='min-h-screen overflow-x-hidden bg-gray-700 max-w-7xl mx-auto px-2 mt-0'>

        <Navbar />

        <Hero />

        <About />
        <Skills />


        <div id="projects" className=" scrool-mt-32 pt-20 text-center my-10">
          <p className="text-gray-300 uppercase tracking-widest text-sm mt-5">
            MY RECENT WORK
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-5">
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text 
            text-transparent tracking-widest">
              Projects
            </span>
          </h2>
          <div className="w-40 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>


        <div className='flex flex-wrap gap-1 justify-center md:gap-3'>
          <Projects
            project-title="Projects"
            img={Ai}
            tittle="AI Analytics Dashboard"
            desc='A modern AI powered dashboard interface...'
            btn='View Project' />

          <Projects
            img={car}
            tittle='Luxury Car Experience'
            desc='A premium 3D car showcase...'
            btn='View Project' />

          <Projects
            img={crypto}
            tittle='Crypto Trading Dashboard'
            desc='A professional crypto dashboard...'
            btn='View Project' />

          <Projects
            img={Ecommerce}
            tittle='Modern E-Commerce Store'
            desc='A responsive online shopping platform...'
            btn='View Project' />

          <Projects
            img={Fitness}
            tittle='Fitness AI Coach App'
            desc='A smart fitness tracking app...'
            btn='View Project' />

          <Projects
            img={Travel}
            tittle='Travel Booking Platform'
            desc='A modern travel booking website...'
            btn='View Project' />
        </div>
      
      <Contact />

      </div>



    </>
  )
}

export default App
