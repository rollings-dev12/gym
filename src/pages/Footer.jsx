import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-200 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo */}
        <div className="flex flex-col items-start md:items-start">
          <a href="/" className="flex items-center space-x-2 mb-4">
            <img
              className="h-12 w-20 object-contain"
              src="logo.jpg"
              alt="Logo"
            />
            <span className="text-2xl font-bold text-white">Fitness Club</span>
          </a>
          <p className="text-gray-400 max-w-xs">
            Achieve your fitness goals with personalized training, expert
            guidance, and a supportive community.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-red-500 transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500 transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500 transition-colors">
                Classes
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500 transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Email: info@gymname.com</li>
            <li>Phone: +123 456 7890</li>
            <li>Address: 123 Fitness St, City, Country</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a
              href="#"
              className="hover:text-red-500 transition-transform transform hover:scale-110"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href="#"
              className="hover:text-red-500 transition-transform transform hover:scale-110"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="#"
              className="hover:text-red-500 transition-transform transform hover:scale-110"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="#"
              className="hover:text-red-500 transition-transform transform hover:scale-110"
            >
              <FaLinkedinIn size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Fitness Club. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
