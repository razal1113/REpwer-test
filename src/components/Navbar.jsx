import { useState, useEffect } from 'react'
import { close, logo, menu } from '../assets';
import { navLinks } from '../constants';

const Navbar = () => {
  const [toggle, setToggle] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full h-[80px]">
      <nav
        className={`fixed left-1/2 -translate-x-1/2 z-[100] flex justify-between items-center navbar transition-all duration-300 ease-in-out ${scrolled
          ? 'top-4 glassmorphism rounded-[20px] max-w-[1280px] w-[95%] px-6 sm:px-10 py-4'
          : 'top-0 w-full xl:max-w-[1280px] px-6 sm:px-16 py-6 bg-transparent'
          }`}
      >
        <img src={logo} alt="REPOWER logo" className="w-[180px] sm:w-[220px] h-[60px] object-contain ml-4 sm:ml-10" />

        <ul className="list-none sm:flex hidden justify-end items-center flex-1">
          {navLinks.map((nav, index) => (
            <li key={nav.id} className={`font-inter font-normal cursor-pointer text-[16px] ${index === navLinks.length - 1 ? 'mr-0' : 'mr-10'} text-gray-300 hover:text-cyan-400 transition-colors duration-300`}
            >
              <a href={`#${nav.id}`}>
                {nav.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu */}
        <div className="items-center justify-end sm:hidden flex flex-1">
          <img
            src={toggle ? close : menu} alt="Menu" className="w-[28px] h-[28px] object-contain mr-10"
            onClick={() => setToggle((prev) => !prev)}
          />

          <div
            className={`${toggle ? 'flex' : 'hidden'} p-6 bg-black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] rounded-xl sidebar`}>
            <ul className="list-none flex flex-col justify-end items-center flex-1">
              {navLinks.map((nav, index) => (
                <li key={nav.id} className={`font-inter font-normal cursor-pointer text-[16px] ${index === navLinks.length - 1 ? 'mr-0' : 'mb-4'} text-gray-300 hover:text-cyan-400 transition-colors duration-300`}
                >
                  <a href={`#${nav.id}`}>
                    {nav.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar