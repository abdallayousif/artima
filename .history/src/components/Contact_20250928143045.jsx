import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslation } from 'react-i18next';
import useLanguage from '../hooks/useLanguage';

const Contact = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [activeField, setActiveField] = useState(null);

  // Contact methods with 3D icons
  const contactMethods = [
    {
      icon: "📧",
      title: t('contact.methods.email'),
      value: "hello@artima.com",
      description: t('contact.methods.emailDesc'),
      color: "from-blue-500 to-cyan-500",
      action: "mailto:hello@artima.com"
    },
    {
      icon: "📞",
      title: t('contact.methods.phone'),
      value: "+1 (555) 123-4567",
      description: t('contact.methods.phoneDesc'),
      color: "from-green-500 to-teal-500",
      action: "tel:+15551234567"
    },
    {
      icon: "💬",
      title: t('contact.methods.whatsapp'),
      value: "+1 (555) 123-4567",
      description: t('contact.methods.whatsappDesc'),
      color: "from-green-400 to-emerald-600",
      action: "https://wa.me/15551234567"
    },
    {
      icon: "📍",
      title: t('contact.methods.location'),
      value: "Dubai, UAE",
      description: t('contact.methods.locationDesc'),
      color: "from-orange-500 to-red-500",
      action: "https://maps.google.com/?q=Dubai"
    }
  ];

  // Social media links
  const socialLinks = [
    { name: "Twitter", icon: "🐦", url: "#", color: "from-blue-400 to-blue-600" },
    { name: "LinkedIn", icon: "💼", url: "#", color: "from-blue-600 to-blue-800" },
    { name: "Instagram", icon: "📸", url: "#", color: "from-pink-500 to-purple-600" },
    { name: "Behance", icon: "🎨", url: "#", color: "from-blue-500 to-indigo-600" }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  // 3D animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0,
      y: 50,
      rotateX: -45
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.8,
      rotateY: -15
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      y: -10,
      rotateY: 5,
      scale: 1.05,
      transition: {
        duration: 0.3
      }
    }
  };

  const inputVariants = {
    inactive: {
      scale: 1,
      rotateX: 0,
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
    },
    active: {
      scale: 1.02,
      rotateX: 5,
      boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.3)",
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-dark mb-4"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            {t('contact.title')}
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t('contact.subtitle')}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information - 3D Cards */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            ref={ref}
          >
            <motion.h3 
              className="text-2xl font-bold text-dark mb-8"
              variants={itemVariants}
            >
              {t('contact.getInTouch')}
            </motion.h3>

            {/* Contact Methods */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={index}
                  href={method.action}
                  variants={cardVariants}
                  whileHover="hover"
                  className={`bg-white rounded-2xl p-6 shadow-xl border border-gray-100 cursor-pointer transform-gpu preserve-3d backface-hidden ${method.color} bg-gradient-to-br`}
                >
                  <div className="text-center">
                    <motion.div 
                      className="text-4xl mb-4"
                      whileHover={{ 
                        scale: 1.2,
                        rotateY: 180,
                        transition: { duration: 0.6 }
                      }}
                    >
                      {method.icon}
                    </motion.div>
                    <h4 className="text-lg font-semibold text-white mb-2">
                      {method.title}
                    </h4>
                    <p className="text-white/90 font-medium mb-2">
                      {method.value}
                    </p>
                    <p className="text-white/80 text-sm">
                      {method.description}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              className="mt-8"
              variants={itemVariants}
            >
              <h4 className="text-lg font-semibold text-dark mb-4">
                {t('contact.followUs')}
              </h4>
              <div className="flex justify-center space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${social.color} flex items-center justify-center text-white text-lg shadow-lg transform-gpu preserve-3d`}
                    whileHover={{ 
                      scale: 1.2,
                      y: -5,
                      rotateY: 180,
                      transition: { duration: 0.4 }
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form - 3D Effects */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="bg-white rounded-3xl shadow-2xl p-8 transform-gpu preserve-3d"
              whileHover={{ 
                rotateY: 2,
                rotateX: 1,
                transition: { duration: 0.3 }
              }}
            >
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      className="text-6xl mb-6"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                    >
                      🎉
                    </motion.div>
                    <h3 className="text-2xl font-bold text-dark mb-4">
                      {t('contact.successTitle')}
                    </h3>
                    <p className="text-gray-600">
                      {t('contact.successMessage')}
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <h3 className="text-2xl font-bold text-dark mb-6">
                      {t('contact.sendMessage')}
                    </h3>

                    {/* Name Field */}
                    <motion.div
                      className="relative"
                      variants={inputVariants}
                      animate={activeField === 'name' ? 'active' : 'inactive'}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('contact.name')}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        onFocus={() => setActiveField('name')}
                        onBlur={() => setActiveField(null)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                        required
                      />
                      <motion.div
                        className="absolute inset-0 rounded-xl border-2 border-transparent pointer-events-none"
                        initial={false}
                        animate={{
                          borderColor: activeField === 'name' ? '#3B82F6' : 'transparent',
                          boxShadow: activeField === 'name' ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : 'none'
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>

                    {/* Email Field */}
                    <motion.div
                      className="relative"
                      variants={inputVariants}
                      animate={activeField === 'email' ? 'active' : 'inactive'}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('contact.email')}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={() => setActiveField('email')}
                        onBlur={() => setActiveField(null)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                        required
                      />
                      <motion.div
                        className="absolute inset-0 rounded-xl border-2 border-transparent pointer-events-none"
                        initial={false}
                        animate={{
                          borderColor: activeField === 'email' ? '#3B82F6' : 'transparent',
                          boxShadow: activeField === 'email' ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : 'none'
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>

                    {/* Message Field */}
                    <motion.div
                      className="relative"
                      variants={inputVariants}
                      animate={activeField === 'message' ? 'active' : 'inactive'}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('contact.message')}
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        onFocus={() => setActiveField('message')}
                        onBlur={() => setActiveField(null)}
                        rows="5"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm resize-none"
                        required
                      />
                      <motion.div
                        className="absolute inset-0 rounded-xl border-2 border-transparent pointer-events-none"
                        initial={false}
                        animate={{
                          borderColor: activeField === 'message' ? '#3B82F6' : 'transparent',
                          boxShadow: activeField === 'message' ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : 'none'
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      className="w-full bg-gradient-to-r from-primary to-blue-600 text-white py-4 rounded-xl font-semibold shadow-lg transform-gpu preserve-3d"
                      whileHover={{ 
                        scale: 1.02,
                        y: -2,
                        rotateX: 5,
                        boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.4), 0 10px 10px -5px rgba(59, 130, 246, 0.3)"
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="relative z-10">{t('contact.send')}</span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-0"
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Floating 3D Elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full shadow-lg"
              animate={{
                y: [0, -10, 0],
                rotateZ: [0, 180, 360],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-6 h-6 bg-green-400 rounded-full shadow-lg"
              animate={{
                y: [0, 15, 0],
                rotateZ: [0, -180, -360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            />
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-dark text-center mb-8">
            {t('contact.visitUs')}
          </h3>
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform-gpu preserve-3d">
            <div className="h-64 md:h-96 bg-gradient-to-br from-gray-200 to-gray-300 relative">
              {/* Mock Map */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🗺️</div>
                  <p className="text-gray-600 font-medium">Interactive Map</p>
                  <p className="text-gray-500 text-sm">Dubai, United Arab Emirates</p>
                </div>
              </div>
              
              {/* Map Marker */}
              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                animate={{
                  y: [0, -10, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-8 h-8 bg-red-500 rounded-full shadow-lg flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-500 rotate-45 -mt-2"></div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;