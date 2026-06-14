import { motion } from 'framer-motion';
import { HiStar } from 'react-icons/hi';

export default function TestimonialCard({ name, role, image, rating, review, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-white rounded-2xl p-8 shadow-lg shadow-black/5 border border-brand-gray-300 hover:border-brand-yellow-500/30 hover:shadow-xl transition-all duration-500 relative"
    >
      {/* Quote mark */}
      <div className="absolute top-4 right-6 text-6xl text-brand-yellow-500/15 font-serif leading-none select-none">
        "
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <HiStar
            key={i}
            className={i < rating ? 'text-brand-yellow-500' : 'text-brand-gray-400'}
            size={20}
          />
        ))}
      </div>

      {/* Review */}
      <p className="text-brand-gray-700 text-sm leading-relaxed mb-6 relative z-10">
        "{review}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-yellow-500/30"
          loading="lazy"
        />
        <div>
          <h4 className="font-semibold text-brand-gray-900">{name}</h4>
          <p className="text-brand-gray-600 text-sm">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}
