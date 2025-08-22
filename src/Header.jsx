import React from "react";
import img1 from "./assets/Img/AM_White_Logo.svg";
import img2 from "./assets/Img/bdimg.png";
import { Link } from "react-scroll";

const Header = () => {
  return (
    <>
      <header id="Home">
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-transparent text-yellow-300">
          {/* Logo */}
          <div className="flex items-center">
            <img src={img1} alt="Logo" className="h-12 w-auto " />
          </div>

          {/* Mobile Menu Toggle (hidden on desktop) */}
          <input type="checkbox" id="menu-toggle" className="hidden peer" />
          <label
            htmlFor="menu-toggle"
            className="cursor-pointer md:hidden text-yellow-300 z-50"
          >
            <svg
              className="w-7 h-7 peer-checked:hidden"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>

            <svg
              className="hidden w-7 h-7 peer-checked:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </label>

          <ul className="flex-col md:flex-row gap-4 md:gap-6 text-base font-medium
  fixed md:static top-16 left-0 w-full bg-transperant md:bg-transparent
  max-h-0 overflow-hidden transition-all duration-300 ease-in-out
  peer-checked:max-h-[500px] md:max-h-none flex items-center justify-center md:flex" >
  <li className="cursor-pointer hover:text-yellow-500">
    <Link to="Home" smooth={true} duration={800} offset={-80}>
      Home
    </Link>
  </li>
  <li className="cursor-pointer hover:text-yellow-500">
    <Link to="about" smooth={true} duration={800} offset={-80}>
      About
    </Link>
  </li>
  <li className="cursor-pointer hover:text-yellow-500">
    <Link to="Services" smooth={true} duration={800} offset={-80}>
      Services
    </Link>
  </li>
  <li className="cursor-pointer hover:text-yellow-500">
    <Link to="Team" smooth={true} duration={800} offset={-80}>
      Team
    </Link>
  </li>
  <li className="cursor-pointer hover:text-yellow-500">
    <Link to="Contact" smooth={true} duration={800} offset={-80}>
      Contact
    </Link>
  </li>

   <a
        href="https://www.google.com/maps/place/Himmatnagar,+Gujarat"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-500 transition-all duration-300 inline-block"
      >
        Location
      </a>
</ul>

        </nav>
      </header>

      {/* Hero Section */}
      <div className="relative w-full h-screen">
        <img src={img2} className="w-full h-full object-cover=" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 space-y-6">
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-white drop-shadow-xl">
            Your Car, Our Care.
          </h1>
          <p className="text-base md:text-lg max-w-md text-white">
            Reliable, professional, and affordable car repair services — right
            when you need them.
          </p>
          <a
            href="#Services"
            className="px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 rounded-full shadow-md hover:scale-105 hover:from-orange-500 hover:to-yellow-400 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400"
          >
            🚗 Explore Our Services
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;
