import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import Lightbox from '../components/Lightbox';

import projectRes1 from '../assets/images/project-residential-1.png';
import projectRes2 from '../assets/images/project-residential-2.png';
import projectCom1 from '../assets/images/project-commercial-1.png';
import projectCom2 from '../assets/images/project-commercial-2.png';
import projectReno from '../assets/images/project-renovation.png';
import projectInt from '../assets/images/project-interior.png';
import projectPaint from '../assets/images/project-painting.png';

const categories = ['All', 'Residential', 'Commercial', 'Renovation', 'Interior'];

const projects = [
  {
    image: projectRes1,
    title: 'Modern Villa Estate',
    category: 'Residential',
    description: 'A luxurious 5-bedroom villa with contemporary architecture and smart home features.',
  },
  {
    image: projectCom1,
    title: 'Skyline Office Tower',
    category: 'Commercial',
    description: 'A 12-story corporate office building with LEED-certified sustainable design.',
  },
  {
    image: projectReno,
    title: 'Heritage Home Revival',
    category: 'Renovation',
    description: 'Complete restoration of a 1920s heritage home preserving its original character.',
  },
  {
    image: projectInt,
    title: 'Luxury Penthouse Interior',
    category: 'Interior',
    description: 'High-end interior fit-out for a premium penthouse apartment in the city center.',
  },
  {
    image: projectRes2,
    title: 'Countryside Manor',
    category: 'Residential',
    description: 'A sprawling countryside estate with modern amenities and eco-friendly design.',
  },
  {
    image: projectCom2,
    title: 'Metro Retail Complex',
    category: 'Commercial',
    description: 'A multi-use retail and entertainment center in the heart of downtown.',
  },
  {
    image: projectPaint,
    title: 'Coastal Residence Refresh',
    category: 'Renovation',
    description: 'Complete exterior renovation and waterproofing for a beachfront property.',
  },
  {
    image: projectRes1,
    title: 'Hillside Retreat',
    category: 'Residential',
    description: 'A contemporary hillside home with panoramic views and cantilevered design.',
  },
  {
    image: projectInt,
    title: 'Corporate Lounge Design',
    category: 'Interior',
    description: 'An upscale corporate lounge with custom millwork and premium finishes.',
  },
];

export default function OurWork() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxData, setLightboxData] = useState({ isOpen: false, image: '', title: '' });

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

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
              Portfolio
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Our Work</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explore our portfolio of completed projects that showcase our expertise and commitment to excellence across all construction disciplines.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Gallery */}
      <section className="py-24 bg-brand-gray-200 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-brand-yellow-500 text-brand-gray-900 shadow-lg shadow-brand-yellow-500/30'
                    : 'bg-white text-brand-gray-700 hover:bg-brand-gray-300 border border-brand-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Project Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProjectCard
                    {...project}
                    index={i}
                    onClick={() =>
                      setLightboxData({
                        isOpen: true,
                        image: project.image,
                        title: project.title,
                      })
                    }
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-brand-gray-600">
              <p className="text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Lightbox
        image={lightboxData.image}
        title={lightboxData.title}
        isOpen={lightboxData.isOpen}
        onClose={() => setLightboxData({ ...lightboxData, isOpen: false })}
      />
    </>
  );
}
