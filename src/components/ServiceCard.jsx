import { motion } from 'framer-motion';

export default function ServiceCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl p-8 shadow-lg shadow-black/5 hover:shadow-2xl hover:shadow-brand-yellow-500/10 border border-brand-gray-300 hover:border-brand-yellow-500/50 transition-all duration-500 relative overflow-hidden"
    >
      {/* Accent corner */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-yellow-500/10 to-transparent rounded-bl-full transition-all duration-500 group-hover:w-32 group-hover:h-32" />

      <div className="w-14 h-14 bg-brand-yellow-100 group-hover:bg-brand-yellow-500 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 relative z-10">
        <Icon className="text-brand-yellow-600 group-hover:text-brand-gray-900 transition-colors duration-500" size={28} />
      </div>
      <h3 className="text-xl font-bold text-brand-gray-900 mb-3 relative z-10">{title}</h3>
      <p className="text-brand-gray-600 text-sm leading-relaxed relative z-10">{description}</p>
      
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 w-0 h-1 bg-brand-yellow-500 group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
}
