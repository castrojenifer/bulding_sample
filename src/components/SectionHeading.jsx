import { motion } from 'framer-motion';

export default function SectionHeading({ title, subtitle, light = false }) {
  return (
    <div className="text-center mb-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className={`text-4xl md:text-5xl font-bold mb-4 ${
          light ? 'text-white' : 'text-brand-gray-900'
        }`}
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-20 h-1 bg-brand-yellow-500 mx-auto mb-4 origin-center"
      />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`text-lg max-w-2xl mx-auto ${
            light ? 'text-gray-400' : 'text-brand-gray-600'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
