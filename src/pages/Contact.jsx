import { motion } from 'framer-motion';
import {
  HiPhone,
  HiMail,
  HiLocationMarker,
  HiClock,
} from 'react-icons/hi';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import QuoteForm from '../components/QuoteForm';

const contactInfo = [
  {
    icon: HiPhone,
    title: 'Call Us',
    details: ['+1 (123) 456-7890', '+1 (123) 456-7891'],
    action: 'tel:+11234567890',
  },
  {
    icon: HiMail,
    title: 'Email Us',
    details: ['info@buildpro.com', 'quotes@buildpro.com'],
    action: 'mailto:info@buildpro.com',
  },
  {
    icon: HiLocationMarker,
    title: 'Visit Us',
    details: ['123 Construction Ave', 'Builder City, BC 10001'],
    action: null,
  },
  {
    icon: HiClock,
    title: 'Working Hours',
    details: ['Mon - Fri: 8:00 AM - 6:00 PM', 'Sat: 9:00 AM - 2:00 PM'],
    action: null,
  },
];

const socialLinks = [
  { icon: FaFacebookF, href: '#', label: 'Facebook', color: 'hover:bg-[#1877F2]' },
  { icon: FaInstagram, href: '#', label: 'Instagram', color: 'hover:bg-[#E4405F]' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn', color: 'hover:bg-[#0A66C2]' },
  { icon: FaTwitter, href: '#', label: 'Twitter', color: 'hover:bg-[#1DA1F2]' },
];

export default function Contact() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-brand-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-yellow-500/10 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-brand-yellow-500 font-semibold text-sm tracking-widest uppercase mb-4 block">
              Get In Touch
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Contact Us</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Have a project in mind? We'd love to hear from you. Reach out to us and let's start building something amazing together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-24 bg-brand-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-2xl p-6 shadow-lg shadow-black/5 border border-brand-gray-300 hover:border-brand-yellow-500/50 hover:shadow-xl transition-all duration-500 text-center"
              >
                <div className="w-14 h-14 bg-brand-yellow-100 group-hover:bg-brand-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4 transition-all duration-500">
                  <info.icon
                    className="text-brand-yellow-600 group-hover:text-brand-gray-900 transition-colors duration-500"
                    size={24}
                  />
                </div>
                <h3 className="font-bold text-brand-gray-900 mb-2">{info.title}</h3>
                {info.details.map((detail) => (
                  <p key={detail} className="text-brand-gray-600 text-sm">
                    {info.action ? (
                      <a
                        href={info.action}
                        className="hover:text-brand-yellow-600 transition-colors"
                      >
                        {detail}
                      </a>
                    ) : (
                      detail
                    )}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Contact Form + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <SectionHeading title="Send Us a Message" subtitle="Fill out the form below and we'll get back to you as soon as possible." />
              <ContactForm />
            </div>

            {/* Map */}
            <div>
              <SectionHeading title="Find Us" subtitle="Visit our office to discuss your project in person." />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl overflow-hidden shadow-xl border border-brand-gray-300 h-[400px]"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.305935303!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1630000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="BuildPro Location"
                />
              </motion.div>
            </div>
          </div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 text-center"
          >
            <h3 className="text-2xl font-bold text-brand-gray-900 mb-2">Follow Us</h3>
            <p className="text-brand-gray-600 mb-6">Stay connected with us on social media</p>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-12 h-12 bg-brand-gray-900 text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl ${social.color} hover:text-white`}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-brand-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-brand-yellow-500/10 via-transparent to-transparent" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeading
            title="Request a Free Quote"
            subtitle="Tell us about your project and get a personalized estimate within 24 hours."
            light
          />
          <div className="bg-brand-gray-800 rounded-2xl p-8 border border-brand-gray-700">
            <QuoteForm dark />
          </div>
        </div>
      </section>
    </>
  );
}
