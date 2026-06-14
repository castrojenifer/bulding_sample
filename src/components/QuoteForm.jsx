import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { HiUser, HiPhone, HiMail, HiChat } from 'react-icons/hi';
import { useState } from 'react';

const services = [
  'Residential Construction',
  'Commercial Buildings',
  'Interior Works',
  'Renovation',
  'Painting & Waterproofing',
];

export default function QuoteForm({ dark = false }) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log('Quote form data:', data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClasses = dark
    ? 'bg-brand-gray-800 border-brand-gray-700 text-white placeholder-gray-500 focus:border-brand-yellow-500 focus:ring-brand-yellow-500/20'
    : 'bg-white border-brand-gray-300 text-brand-gray-900 placeholder-brand-gray-500 focus:border-brand-yellow-500 focus:ring-brand-yellow-500/20';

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
          className="bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-xl text-center font-medium"
        >
          ✓ Thank you! We'll get back to you within 24 hours.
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
            className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 text-sm transition-all duration-300 focus:ring-4 outline-none ${inputClasses}`}
          />
          {errors.name && (
            <p className="text-red-400 text-xs mt-1 ml-1">{errors.name.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="relative">
          <HiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-500" size={18} />
          <input
            {...register('phone', { required: 'Phone is required' })}
            type="tel"
            placeholder="Phone Number"
            className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 text-sm transition-all duration-300 focus:ring-4 outline-none ${inputClasses}`}
          />
          {errors.phone && (
            <p className="text-red-400 text-xs mt-1 ml-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Email */}
        <div className="relative">
          <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-500" size={18} />
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'Invalid email address',
              },
            })}
            type="email"
            placeholder="Email Address"
            className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 text-sm transition-all duration-300 focus:ring-4 outline-none ${inputClasses}`}
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1 ml-1">{errors.email.message}</p>
          )}
        </div>

        {/* Service */}
        <div className="relative">
          <select
            {...register('service', { required: 'Please select a service' })}
            className={`w-full px-4 py-3.5 rounded-xl border-2 text-sm transition-all duration-300 focus:ring-4 outline-none appearance-none cursor-pointer ${inputClasses}`}
          >
            <option value="">Select a Service</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="text-red-400 text-xs mt-1 ml-1">{errors.service.message}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="relative">
        <HiChat className="absolute left-4 top-4 text-brand-gray-500" size={18} />
        <textarea
          {...register('message', { required: 'Message is required' })}
          rows="4"
          placeholder="Tell us about your project..."
          className={`w-full pl-12 pr-4 py-3.5 rounded-xl border-2 text-sm transition-all duration-300 focus:ring-4 outline-none resize-none ${inputClasses}`}
        />
        {errors.message && (
          <p className="text-red-400 text-xs mt-1 ml-1">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-brand-yellow-500 hover:bg-brand-yellow-600 text-brand-gray-900 py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-brand-yellow-500/30 hover:scale-[1.02] active:scale-[0.98]"
      >
        Request Free Quote →
      </button>
    </motion.form>
  );
}
