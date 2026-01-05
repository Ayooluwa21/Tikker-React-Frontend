import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-primary-700 text-white'
        : 'text-gray-100 hover:bg-primary-500'
    }`;

  return (
    <nav className="bg-primary-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <NavLink
              to="/"
              className="text-2xl font-bold text-white hover:text-primary-100 transition"
            >
              🎫 Tikker
            </NavLink>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/events" className={navLinkClass}>
              Events
            </NavLink>
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
          </div>

          {/* Auth Links */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink
              to="/login"
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-100 hover:bg-primary-500 transition"
            >
              Login
            </NavLink>
            <NavLink
              to="/register"
              className="px-4 py-2 rounded-md text-sm font-medium bg-white text-primary-600 hover:bg-primary-100 transition"
            >
              Register
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-100 hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition"
            >
              {isOpen ? (
                <HiX className="h-6 w-6" />
              ) : (
                <HiMenuAlt3 className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-3 space-y-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-base font-medium ${
                  isActive
                    ? 'bg-primary-700 text-white'
                    : 'text-gray-100 hover:bg-primary-500'
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/events"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-base font-medium ${
                  isActive
                    ? 'bg-primary-700 text-white'
                    : 'text-gray-100 hover:bg-primary-500'
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              Events
            </NavLink>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-base font-medium ${
                  isActive
                    ? 'bg-primary-700 text-white'
                    : 'text-gray-100 hover:bg-primary-500'
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </NavLink>
            <div className="px-3 py-2 space-y-2 border-t border-primary-500">
              <NavLink
                to="/login"
                className="block text-center px-3 py-2 rounded-md text-base font-medium text-gray-100 hover:bg-primary-500 transition"
                onClick={() => setIsOpen(false)}
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="block text-center px-3 py-2 rounded-md text-base font-medium bg-white text-primary-600 hover:bg-primary-100 transition"
                onClick={() => setIsOpen(false)}
              >
                Register
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
