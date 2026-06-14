import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { HiUser, HiMail, HiChat, HiTag } from 'react-icons/hi';
import { useState } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log('Contact form data:', data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      {submitted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-500/10 border border-green-500/30 text-green-600 p-4 rounded-xl text-center font-medium"
        >
          ✓ Message sent! We'll respond within 24 hours.
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Name */}
        <div className="relative">
          <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-500" size={18} />
          <input
            {...register('name', { required: 'Name is required' })}
            type="text"
            placeholder="Your Name"
            className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-brand-gray-300 bg-white text-brand-gray-900 placeholder-brand-gray-500 text-sm transition-all duration-300 focus:border-brand-yellow-500 focus:ring-4 focus:ring-brand-yellow-500/20 outline-none"
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1 ml-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="relative">
          <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-500" size={18} />
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
            })}
            type="email"
            placeholder="Email Address"
            className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-brand-gray-300 bg-white text-brand-gray-900 placeholder-brand-gray-500 text-sm transition-all duration-300 focus:border-brand-yellow-500 focus:ring-4 focus:ring-brand-yellow-500/20 outline-none"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1 ml-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div className="relative">
        <HiTag className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-500" size={18} />
        <input
          {...register('subject', { required: 'Subject is required' })}
          type="text"
          placeholder="Subject"
          className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-brand-gray-300 bg-white text-brand-gray-900 placeholder-brand-gray-500 text-sm transition-all duration-300 focus:border-brand-yellow-500 focus:ring-4 focus:ring-brand-yellow-500/20 outline-none"
        />
        {errors.subject && (
          <p className="text-red-500 text-xs mt-1 ml-1">{errors.subject.message}</p>
        )}
      </div>

      {/* Message */}
      <div className="relative">
        <HiChat className="absolute left-4 top-4 text-brand-gray-500" size={18} />
        <textarea
          {...register('message', { required: 'Message is required' })}
          rows="5"
          placeholder="Your Message"
          className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-brand-gray-300 bg-white text-brand-gray-900 placeholder-brand-gray-500 text-sm transition-all duration-300 focus:border-brand-yellow-500 focus:ring-4 focus:ring-brand-yellow-500/20 outline-none resize-none"
        />
        {errors.message && (
          <p className="text-red-500 text-xs mt-1 ml-1">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-brand-yellow-500 hover:bg-brand-yellow-600 text-brand-gray-900 py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-brand-yellow-500/30 hover:scale-[1.02] active:scale-[0.98]"
      >
        Send Message →
      </button>
    </motion.form>
  );
}
