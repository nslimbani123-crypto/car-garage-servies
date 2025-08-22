import React from 'react'
import img1 from './assets/Img/mc-1.jpg'
import img2 from './assets/Img/mc-2.jpg'
import img3 from './assets/Img/home1.jpg'


const Team = () => {
  return (
    <div>
      
    <div id='Team' class="bg-black text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto text-center">
    <h2 class="text-3xl sm:text-4xl font-bold mb-4">Meet Our Expert Team</h2>
    <p class="text-gray-300 max-w-2xl mx-auto mb-12">
      Our skilled mechanics and professionals are dedicated to giving your car the care it deserves.
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

      <div class="bg-gray-900 rounded-xl shadow-lg p-6 hover:shadow-yellow-500/30 transition duration-300">
        <img src={img1} alt="Team Member 1" class="rounded-full mx-auto mb-4 w-32 h-32 object-cover border-4 border-yellow-500"/>
        <h3 class="text-xl font-semibold">Rahul Mehta</h3>
        <p class="text-yellow-500 mb-2">Lead Mechanic</p>
        <p class="text-gray-400 text-sm">Specialized in engine diagnostics and repair with over 10 years of experience.</p>
      </div>

      <div class="bg-gray-900 rounded-xl shadow-lg p-6 hover:shadow-yellow-500/30 transition duration-300">
        <img src={img2} alt="Team Member 2" class="rounded-full mx-auto mb-4 w-32 h-32 object-cover border-4 border-yellow-500"/>
        <h3 class="text-xl font-semibold">Pooja Sharma</h3>
        <p class="text-yellow-500 mb-2">Paint & Detailing</p>
        <p class="text-gray-400 text-sm">Expert in bodywork, paint jobs, and ceramic coating for premium finishes.</p>
      </div>

      <div class="bg-gray-900 rounded-xl shadow-lg p-6 hover:shadow-yellow-500/30 transition duration-300">
        <img src={img3} alt="Team Member 3" class="rounded-full mx-auto mb-4 w-32 h-32 object-cover border-4 border-yellow-500"/>
        <h3 class="text-xl font-semibold">Amit Patel</h3>
        <p class="text-yellow-500 mb-2">Electrical Specialist</p>
        <p class="text-gray-400 text-sm">Focused on advanced car electronics, wiring, and battery systems.</p>
      </div>
    </div>
  </div>
</div>

    




    </div>
  )
}

export default Team


