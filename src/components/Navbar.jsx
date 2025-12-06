import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const Navlinks = [
    { name: "Traning", link: "/traning" },
    {
      name: "Classes",
      link: "/classes",
      subLinks: [
        { name: "Yoga", link: "/classes/yoga" },
        { name: "Cardio", link: "/classes/cardio" },
        { name: "Strength", link: "/classes/strength" },
        { name: "Dance", link: "/classes/dance" },
      ],
    },
    { name: "Coach", link: "/coach" },
    { name: "Contact us", link: "/contact" },
    { name: "Login/Sign-up", link: "/login" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img className="h-8 w-8" src="logo.jpg" alt="Logo" />
              <span className="text-xl font-bold text-gray-800">
                Fitness Club
              </span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:block">
            <ul className="ml-10 flex items-baseline space-x-8">
              {Navlinks.map((nav) => (
                <li key={nav.name} className="relative group">
                  {/* Main Link */}
                  <Link
                    to={nav.link}
                    className="text-gray-600 hover:bg-gray-100 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out"
                  >
                    {nav.name}
                  </Link>

                  {/* Dropdown for Desktop */}
                  {nav.subLinks && (
                    <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-md mt-2 w-40">
                      {nav.subLinks.map((sub, idx) => (
                        <Link
                          key={idx}
                          to={sub.link}
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-indigo-600 focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {Navlinks.map((nav) => (
            <div key={nav.name}>
              {/* Main link */}
              <Link
                to={nav.link}
                onClick={() =>
                  setOpenDropdown(openDropdown === nav.name ? null : nav.name)
                }
                className="w-full text-left text-gray-700 px-3 py-2 rounded-md text-base font-medium flex justify-between items-center hover:bg-gray-100"
              >
                {nav.name}

                {nav.subLinks && (
                  <span>{openDropdown === nav.name ? "▲" : "▼"}</span>
                )}
              </Link>

              {/* Dropdown for Mobile */}
              {nav.subLinks && openDropdown === nav.name && (
                <div className="pl-6 space-y-1">
                  {nav.subLinks.map((sub, idx) => (
                    <Link
                      key={idx}
                      to={sub.link}
                      className="block px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-md"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};
export default Navbar;
