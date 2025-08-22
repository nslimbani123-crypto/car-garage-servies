import React from 'react'

const Services = () => {
  return (
    <div id="Services" className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Our Car Services
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          We provide premium car care services with modern equipment and expert technicians.
        </p>
      </div>

      <div className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

        <div className="border rounded-xl shadow hover:shadow-xl p-6 text-center transition-all">
          <div className="text-4xl mb-4">🧼</div>
          <h3 className="text-xl font-semibold text-gray-800">Exterior Car Wash</h3>
          <p className="mt-2 text-gray-600">Get your car shining with our advanced foam wash and detailing.</p>
        </div>

        <div className="border rounded-xl shadow hover:shadow-xl p-6 text-center transition-all">
          <div className="text-4xl mb-4">🛠️</div>
          <h3 className="text-xl font-semibold text-gray-800">Mechanical Repairs</h3>
          <p className="mt-2 text-gray-600">From engines to brakes, we fix it all with precision and care.</p>
        </div>

        <div className="border rounded-xl shadow hover:shadow-xl p-6 text-center transition-all">
          <div className="text-4xl mb-4">🧰</div>
          <h3 className="text-xl font-semibold text-gray-800">Periodic Maintenance</h3>
          <p className="mt-2 text-gray-600">Regular checkups to keep your vehicle running like new.</p>
        </div>

        <div className="border rounded-xl shadow hover:shadow-xl p-6 text-center transition-all">
          <div className="text-4xl mb-4">🔧</div>
          <h3 className="text-xl font-semibold text-gray-800">AC & Electrical</h3>
          <p className="mt-2 text-gray-600">Stay cool and safe with our AC, battery, and wiring repairs.</p>
        </div>

        <div className="border rounded-xl shadow hover:shadow-xl p-6 text-center transition-all">
          <div className="text-4xl mb-4">🛞</div>
          <h3 className="text-xl font-semibold text-gray-800">Wheel & Tire Care</h3>
          <p className="mt-2 text-gray-600">Alignment, balancing, and tire replacement done right.</p>
        </div>

        <div className="border rounded-xl shadow hover:shadow-xl p-6 text-center transition-all">
          <div className="text-4xl mb-4">🧽</div>
          <h3 className="text-xl font-semibold text-gray-800">Interior Cleaning</h3>
          <p className="mt-2 text-gray-600">Deep cleaning for a fresh and hygienic cabin experience.</p>
        </div>

      </div>
    </div>
  )
}

export default Services
