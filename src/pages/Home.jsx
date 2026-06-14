import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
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
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import TestimonialCard from '../components/TestimonialCard';
import QuoteForm from '../components/QuoteForm';
import Lightbox from '../components/Lightbox';

import heroBg from '../assets/images/hero-bg.png';
import projectRes1 from '../assets/images/project-residential-1.png';
import projectRes2 from '../assets/images/project-residential-2.png';
import projectCom1 from '../assets/images/project-commercial-1.png';
import projectCom2 from '../assets/images/project-commercial-2.png';
import projectReno from '../assets/images/project-renovation.png';
import projectInt from '../assets/images/project-interior.png';
import testimonial1 from '../assets/images/testimonial-1.png';
import testimonial2 from '../assets/images/testimonial-2.png';
import testimonial3 from '../assets/images/testimonial-3.png';

const services = [
  {
    icon: HiHome,
    title: 'Residential Construction',
    description:
      'Custom homes built to your specifications with premium materials and expert craftsmanship that stands the test of time.',
  },
  {
    icon: HiOfficeBuilding,
    title: 'Commercial Buildings',
    description:
      'State-of-the-art commercial spaces designed for productivity, efficiency, and lasting impressions.',
  },
  {
    icon: HiColorSwatch,
    title: 'Interior Works',
    description:
      'Transform your interiors with custom finishes, modern fixtures, and designs that reflect your unique style.',
  },
  {
    icon: HiRefresh,
    title: 'Renovation',
    description:
      'Breathe new life into existing spaces with our comprehensive renovation solutions for homes and businesses.',
  },
  {
    icon: HiSparkles,
    title: 'Painting & Waterproofing',
    description:
      'Professional painting and waterproofing services that protect and beautify your property for years to come.',
  },
];

const featuredProjects = [
  { image: projectRes1, title: 'Modern Villa Estate', category: 'Residential' },
  { image: projectCom1, title: 'Skyline Office Tower', category: 'Commercial' },
  { image: projectReno, title: 'Heritage Home Revival', category: 'Renovation' },
  { image: projectInt, title: 'Luxury Penthouse Interior', category: 'Interior' },
  { image: projectRes2, title: 'Countryside Manor', category: 'Residential' },
  { image: projectCom2, title: 'Metro Retail Complex', category: 'Commercial' },
];

const testimonials = [
  {
    name: 'Robert Mitchell',
    role: 'Homeowner',
    image: testimonial1,
    rating: 5,
    review:
      'BuildPro exceeded all our expectations. From the initial consultation to the final walkthrough, their professionalism and attention to detail were exceptional. Our dream home became a reality.',
  },
  {
    name: 'Sarah Johnson',
    role: 'Business Owner',
    image: testimonial2,
    rating: 5,
    review:
      'We hired BuildPro for our office renovation and the results were phenomenal. They completed the project on time, within budget, and the quality of work is outstanding.',
  },
  {
    name: 'James Anderson',
    role: 'Property Developer',
    image: testimonial3,
    rating: 5,
    review:
      'Working with BuildPro on our commercial project was an absolute pleasure. Their team is skilled, reliable, and truly dedicated to delivering premium quality work.',
  },
];

const stats = [
  { number: '500+', label: 'Projects Completed' },
  { number: '15+', label: 'Years Experience' },
  { number: '350+', label: 'Happy Clients' },
  { number: '50+', label: 'Expert Team' },
];

function AnimatedCounter({ target, label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold text-brand-yellow-500 mb-2">{target}</div>
      <div className="text-gray-400 text-sm font-medium tracking-wide uppercase">{label}</div>
    </motion.div>
  );
}

export default function Home() {
  const [lightboxData, setLightboxData] = useState({ isOpen: false, image: '', title: '' });
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      {/* ============== HERO SECTION ============== */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div style={{ y: heroY }} className="absolute inset-0 -z-10">
          <img
            src={heroBg}
            alt="Construction site"
            className="w-full h-[120%] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-gray-900/95 via-brand-gray-900/80 to-brand-gray-900/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-gray-900 via-transparent to-transparent" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10"
        >
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-brand-yellow-500/10 border border-brand-yellow-500/30 text-brand-yellow-500 px-4 py-2 rounded-full text-sm font-medium mb-8"
            >
              <HiSparkles size={16} />
              Trusted by 350+ Happy Clients
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
            >
              Build Your Dream
              <br />
              <span className="gradient-text">With Confidence</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-xl text-gray-300 mb-4 font-light"
            >
              Residential • Commercial • Renovation Projects
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-gray-400 mb-10 max-w-xl leading-relaxed"
            >
              We bring precision, expertise, and passion to every project. From ground-breaking to
              the final finish, BuildPro delivers excellence you can trust.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="group bg-brand-yellow-500 hover:bg-brand-yellow-600 text-brand-gray-900 px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-xl hover:shadow-brand-yellow-500/30 hover:scale-105 flex items-center gap-2"
              >
                Get Free Quote
                <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/our-work"
                className="group bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-300 border border-white/20 hover:border-white/40 flex items-center gap-2 backdrop-blur-sm"
              >
                View Projects
                <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-brand-yellow-500 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ============== SERVICES SECTION ============== */}
      <section className="py-24 bg-brand-gray-200 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-brand-yellow-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeading
            title="Our Services"
            subtitle="Comprehensive construction solutions tailored to meet your unique needs and exceed your expectations."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============== STATS SECTION ============== */}
      <section className="py-20 bg-brand-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-yellow-500/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <AnimatedCounter key={stat.label} target={stat.number} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ============== FEATURED PROJECTS SECTION ============== */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-yellow-500/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeading
            title="Featured Projects"
            subtitle="Explore our portfolio of exceptional construction projects that showcase our commitment to quality and innovation."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, i) => (
              <ProjectCard
                key={project.title}
                {...project}
                index={i}
                onClick={() =>
                  setLightboxData({ isOpen: true, image: project.image, title: project.title })
                }
              />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/our-work"
              className="group inline-flex items-center gap-2 bg-brand-gray-900 hover:bg-brand-gray-800 text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-xl"
            >
              View All Projects
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============== WHY CHOOSE US SECTION ============== */}
      <section className="py-24 bg-brand-gray-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-brand-gray-900 mb-6">
                Why Choose <span className="gradient-text">BuildPro?</span>
              </h2>
              <p className="text-brand-gray-600 mb-8 leading-relaxed">
                With over 15 years of experience, we've built a reputation for delivering
                exceptional construction projects on time and within budget. Our commitment to
                quality, safety, and customer satisfaction sets us apart.
              </p>
              <div className="space-y-4">
                {[
                  'Licensed & Fully Insured',
                  'Premium Quality Materials',
                  'On-Time Project Delivery',
                  'Transparent Pricing',
                  'Dedicated Project Managers',
                  '5-Year Workmanship Warranty',
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 bg-brand-yellow-500 rounded-full flex items-center justify-center shrink-0">
                      <HiCheck className="text-brand-gray-900" size={14} />
                    </div>
                    <span className="text-brand-gray-700 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <img
                src={projectRes1}
                alt="Quality construction"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-yellow-500 text-brand-gray-900 p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-black">15+</div>
                <div className="text-sm font-semibold">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============== TESTIMONIALS SECTION ============== */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-brand-yellow-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeading
            title="Client Testimonials"
            subtitle="Don't just take our word for it — hear what our valued clients have to say about their experience."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard key={testimonial.name} {...testimonial} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============== QUOTE SECTION ============== */}
      <section className="py-24 bg-brand-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-yellow-500/10 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                title="Request a Free Quote"
                subtitle="Ready to start your project? Fill out the form and we'll get back to you within 24 hours with a detailed estimate."
                light
              />
              <div className="flex flex-col gap-4 mt-8">
                {[
                  'Free, no-obligation estimates',
                  'Personalized project consultation',
                  'Competitive and transparent pricing',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-brand-yellow-500 rounded-full flex items-center justify-center shrink-0">
                      <HiCheck className="text-brand-gray-900" size={12} />
                    </div>
                    <span className="text-gray-400 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-brand-gray-800 rounded-2xl p-8 border border-brand-gray-700">
              <QuoteForm dark />
            </div>
          </div>
        </div>
      </section>

      {/* ============== CTA BANNER ============== */}
      <section className="py-16 bg-brand-yellow-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-brand-yellow-600/50 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-gray-900 mb-2">
                Ready to Start Building?
              </h2>
              <p className="text-brand-gray-800 text-lg">
                Let's turn your vision into reality. Contact us today.
              </p>
            </div>
            <Link
              to="/contact"
              className="group bg-brand-gray-900 hover:bg-brand-gray-800 text-white px-10 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-xl flex items-center gap-2 shrink-0"
            >
              Contact Us Now
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        image={lightboxData.image}
        title={lightboxData.title}
        isOpen={lightboxData.isOpen}
        onClose={() => setLightboxData({ ...lightboxData, isOpen: false })}
      />
    </>
  );
}
