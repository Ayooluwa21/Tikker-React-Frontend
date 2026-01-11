import { Link } from 'react-router-dom';
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from 'react-icons/fa';
import { SiX } from 'react-icons/si';
import {
  HiHome,
  HiCalendar,
  HiQuestionMarkCircle,
  HiMail,
  HiLockClosed,
  HiDocumentText,
} from 'react-icons/hi';
import { MdCookie } from 'react-icons/md';

export default function AppFooter() {
  const currentYear = new Date().getFullYear();

  const socialIcons = [
    {
      name: 'Facebook',
      icon: FaFacebook,
      url: 'https://facebook.com',
    },
    {
      name: 'X',
      icon: SiX,
      url: 'https://x.com',
    },
    {
      name: 'Instagram',
      icon: FaInstagram,
      url: 'https://instagram.com',
    },
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      url: 'https://linkedin.com',
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">🎫 Tikker</h3>
            <p className="text-sm text-gray-400">
              Your go-to platform for event management and ticketing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <HiHome className="text-primary-400" /> Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-primary-400 transition flex items-center gap-2"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="text-gray-400 hover:text-primary-400 transition flex items-center gap-2"
                >
                  <HiCalendar className="w-4 h-4" /> Events
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="text-gray-400 hover:text-primary-400 transition"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <HiQuestionMarkCircle className="text-primary-400" /> Support
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary-400 transition"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary-400 transition flex items-center gap-2"
                >
                  <HiMail className="w-4 h-4" /> Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary-400 transition flex items-center gap-2"
                >
                  <HiLockClosed className="w-4 h-4" /> Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary-400 transition flex items-center gap-2"
                >
                  <HiDocumentText className="w-4 h-4" /> Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {socialIcons.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-primary-600 hover:bg-primary-700 flex items-center justify-center transition text-white"
                    title={social.name}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              &copy; {currentYear} Tikker. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition flex items-center gap-1"
              >
                <HiLockClosed className="w-4 h-4" /> Privacy
              </a>
              <span className="text-gray-600">•</span>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition flex items-center gap-1"
              >
                <HiDocumentText className="w-4 h-4" /> Terms
              </a>
              <span className="text-gray-600">•</span>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition flex items-center gap-1"
              >
                <MdCookie className="w-4 h-4" /> Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
