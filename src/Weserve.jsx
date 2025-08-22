import React from 'react';
import img1 from './assets/Img/Car Service In India & Auto Service _ AutoMechanica_files/toyota.png';
import img2 from './assets/Img/Car Service In India & Auto Service _ AutoMechanica_files/Honda.png';
import img3 from './assets/Img/Car Service In India & Auto Service _ AutoMechanica_files/Hyundai.png';
import img4 from './assets/Img/Car Service In India & Auto Service _ AutoMechanica_files/Mercedes.png';
import img5 from './assets/Img/Car Service In India & Auto Service _ AutoMechanica_files/LandRover.png'
import img6 from './assets/Img/Car Service In India & Auto Service _ AutoMechanica_files/Skoda_New.png';

const Weserve = () => {
  return (
    <section className="bg-black py-20 px-4 sm:px-6 lg:px-8 text-center">

      <div className="text-center px-4">
  <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-yellow-400 tracking-wide drop-shadow-lg uppercase">
    Brands We Serve
  </h1>
  <p className="mt-4 text-base sm:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
    Trusted by India's top automobile brands and service leaders. Our commitment ensures excellence in every ride.
  </p>
</div>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center justify-items-center">
        <img src={img1} alt="Toyota" className="h-12 hover:border hover:border-yellow-500" />
        <img src={img2} alt="Honda" className="h-12  hover:border hover:border-yellow-500" />
        <img src={img3} alt="Hyundai" className="h-12  hover:border hover:border-yellow-500" />
        <img src={img4} alt="Mercedes" className="h-12  hover:border hover:border-yellow-500" />
        <img src={img5} alt="Mercedes" className="h-12  hover:border hover:border-yellow-500" />
        <img src={img6} alt="Skoda" className="h-12 hover:border hover:border-yellow-500" />
      </div>
    </section>
  );
};

export default Weserve;
