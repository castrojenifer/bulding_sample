import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  HiHome,
  HiOfficeBuilding,
  HiColorSwatch,
  HiRefresh,
  HiSparkles,
  HiArrowRight,
  HiCheck,
} from 'react-icons/hi';
import SectionHeading from '../components/SectionHeading';

import projectRes1 from '../assets/images/project-residential-1.png';
import projectCom1 from '../assets/images/project-commercial-1.png';
import projectInt from '../assets/images/project-interior.png';
import projectReno from '../assets/images/project-renovation.png';
import projectPaint from '../assets/images/project-painting.png';

const services = [
  {
    icon: HiHome,
    title: 'Residential Construction',
    description:
      'From custom dream homes to multi-unit developments, we bring your residential vision to life with meticulous attention to detail and premium craftsmanship.',
    image: projectRes1,
    features: [
      'Custom home design & build',
      'Multi-family housing',
      'Luxury villas & estates',
      'Energy-efficient construction',
      'Smart home integration',
      'Landscape & exterior design',
    ],
  },
  {
    icon: HiOfficeBuilding,
    title: 'Commercial Buildings',
    description:
      'State-of-the-art commercial construction services designed to create productive, efficient, and impressive business spaces that drive success.',
    image: projectCom1,
    features: [
      'Office buildings & towers',
      'Retail & shopping centers',
      'Industrial facilities',
      'Hospitality & restaurants',
      'Healthcare facilities',
      'LEED-certified construction',
    ],
  },
  {
    icon: HiColorSwatch,
    title: 'Interior Works',
    description:
      'Transform any space into a masterpiece with our comprehensive interior construction services. From concept to completion, we create interiors that inspire.',
    image: projectInt,
    features: [
      'Custom cabinetry & millwork',
      'Flooring & tile installation',
      'Ceiling & wall treatments',
      'Electrical & lighting design',
      'Plumbing & fixture installation',
      'Premium finish selections',
    ],
  },
  {
    icon: HiRefresh,
    title: 'Renovation',
    description:
      'Breathe new life into existing spaces with our comprehensive renovation services. We modernize, upgrade, and transform properties to exceed expectations.',
    image: projectReno,
    features: [
      'Kitchen & bath remodeling',
      'Whole-home renovation',
      'Structural modifications',
      'Historic restoration',
      'Addition & expansion',
      'Code compliance upgrades',
    ],
  },
  {
    icon: HiSparkles,
    title: 'Painting & Waterproofing',
    description:
      'Protect and beautify your property with our professional painting and waterproofing services. Long-lasting finishes that withstand the test of time.',
    image: projectPaint,
    features: [
      'Interior & exterior painting',
      'Surface preparation & repair',
      'Waterproofing & sealing',
      'Epoxy floor coatings',
      'Decorative finishes & textures',
      'Anti-corrosion treatments',
    ],
  },
];

export default function Services() {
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
              What We Do
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Our Services</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Comprehensive construction solutions from concept to completion. We deliver
              excellence in every service we provide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  i % 2 === 1 ? 'lg:direction-rtl' : ''
                }`}
              >
                {/* Image */}
                <div className={`relative ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-gray-900/50 to-transparent" />
                  </div>
                  {/* Floating accent */}
                  <div className={`absolute -bottom-6 ${i % 2 === 1 ? '-right-6' : '-left-6'} w-24 h-24 bg-brand-yellow-500 rounded-2xl flex items-center justify-center shadow-xl`}>
                    <service.icon className="text-brand-gray-900" size={40} />
                  </div>
                </div>

                {/* Content */}
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="inline-flex items-center gap-2 bg-brand-yellow-100 text-brand-yellow-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                    <service.icon size={16} />
                    Service {String(i + 1).padStart(2, '0')}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-brand-gray-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-brand-gray-600 leading-relaxed mb-8">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-brand-yellow-500 rounded-full flex items-center justify-center shrink-0">
                          <HiCheck className="text-brand-gray-900" size={12} />
                        </div>
                        <span className="text-brand-gray-700 text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 bg-brand-yellow-500 hover:bg-brand-yellow-600 text-brand-gray-900 px-8 py-3.5 rounded-full font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-brand-yellow-500/30"
                  >
                    Get a Quote
                    <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-yellow-500/10 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              Every project is unique. Contact us to discuss your specific requirements and
              we'll create a tailored plan just for you.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-brand-yellow-500 hover:bg-brand-yellow-600 text-brand-gray-900 px-10 py-4 rounded-full font-bold tracking-wide transition-all duration-300 hover:shadow-xl hover:shadow-brand-yellow-500/30 hover:scale-105"
            >
              Start Your Project
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
