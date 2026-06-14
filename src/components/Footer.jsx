import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { HiPhone, HiMail, HiLocationMarker } from 'react-icons/hi';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Our Work', path: '/our-work' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
];

const services = [
  'Residential Construction',
  'Commercial Buildings',
  'Interior Works',
  'Renovation',
  'Painting & Waterproofing',
];

const socialLinks = [
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-gray-900 text-gray-400 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-brand-yellow-600 via-brand-yellow-500 to-brand-yellow-600" />

      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-yellow-500 rounded-lg flex items-center justify-center">
                <span className="text-brand-gray-900 font-black text-xl">B</span>
              </div>
              <span className="text-white font-bold text-2xl tracking-tight">
                Build<span className="text-brand-yellow-500">Pro</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Building excellence since 2005. We transform your vision into reality with quality craftsmanship and innovative construction solutions.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-brand-gray-800 hover:bg-brand-yellow-500 text-gray-400 hover:text-brand-gray-900 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6 relative">
              Quick Links
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-brand-yellow-500 -mb-2" />
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm hover:text-brand-yellow-500 transition-colors duration-300 hover:pl-2"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6 relative">
              Our Services
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-brand-yellow-500 -mb-2" />
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-sm hover:text-brand-yellow-500 transition-colors duration-300 hover:pl-2"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6 relative">
              Contact Us
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-brand-yellow-500 -mb-2" />
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <HiLocationMarker className="text-brand-yellow-500 mt-1 shrink-0" size={18} />
                <span className="text-sm">123 Construction Ave, Builder City, BC 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <HiPhone className="text-brand-yellow-500 shrink-0" size={18} />
                <a href="tel:+11234567890" className="text-sm hover:text-brand-yellow-500 transition-colors">
                  +1 (123) 456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <HiMail className="text-brand-yellow-500 shrink-0" size={18} />
                <a href="mailto:info@buildpro.com" className="text-sm hover:text-brand-yellow-500 transition-colors">
                  info@buildpro.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} BuildPro Construction. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-brand-yellow-500 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-brand-yellow-500 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
