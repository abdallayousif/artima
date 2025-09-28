import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import useLanguage from '../hooks/useLanguage';

const Footer = () => {
  const { t } = useTranslation();
  const { language, changeLanguage, isRTL } = useLanguage();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const footerRef = useRef();

  // Floating shapes data
  const floatingShapes = [
    { type: 'circle', size: 'w-4 h-4', color: 'from-blue-400 to-cyan-400', position: 'top-10 left-10', delay: 0 },
    { type: 'square', size: 'w-6 h-6', color: 'from-purple-400 to-pink-400', position: 'top-20 right-20', delay: 0.5 },
    { type: 'triangle', size: 'w-5 h-5', color: 'from-green-400 to-teal-400', position: 'bottom-20 left-20', delay: 1 },
    { type: 'circle', size: 'w-3 h-3', color: 'from-orange-400 to-red-400', position: 'bottom-10 right-10', delay: 1.5 },
    { type: 'square', size: 'w-5 h-5', color: 'from-yellow-400 to-orange-400', position: 'top-1/2 left-1/4', delay: 2 },
    { type: 'triangle', size: 'w-4 h-4', color: 'from-indigo-400 to-blue-400', position: 'top-1/3 right-1/3', delay: 2.5 }
  ];

  // Quick links
  const quickLinks = [
    { name: t('footer.links.home'), href: '#home' },
    { name: t('footer.links.services'), href: '#services' },
    { name: t('footer.links.portfolio'), href: '#portfolio' },
    { name: t('footer.links.about'), href: '#about' },
    { name: t('footer.links.blog'), href: '#blog' },
    { name: t('footer.links.contact'), href: '#contact' }
  ];

  // Services links
  const services = [
    { name: t('footer.services.webDesign'), href: '#services' },
    { name: t('footer.services.digitalMarketing'), href: '#services' },
    { name: t('footer.services.motionGraphics'), href: '#services' },
    { name: t('footer.services.branding'), href: '#services' },
    { name: t('footer.services.seo'), href: '#services' },
    { name: t('footer.services.socialMedia'), href: '#services' }
  ];

  // Social media links
  const socialLinks = [
    { name: 'Twitter', icon: '🐦', url: '#', color: 'from-blue-400 to-blue-600', hoverColor: 'hover:from-blue-500 hover:to-blue-700' },
    { name: 'LinkedIn', icon: '💼', url: '#', color: 'from-blue-600 to-blue-800', hoverColor: 'hover:from-blue-700 hover:to-blue-900' },
    { name: 'Instagram', icon: '📸', url: '#', color: 'from-pink-500 to-purple-600', hoverColor: 'hover:from-pink-600 hover:to-purple-700' },
    { name: 'Behance', icon: '🎨', url: '#', color: 'from-blue-500 to-indigo-600', hoverColor: 'hover:from-blue-600 hover:to-indigo-700' },
    { name: 'Dribbble', icon: '🏀', url: '#', color: 'from-pink-400 to-red-500', hoverColor: 'hover:from-pink-500 hover:to-red-600' }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  // 3D animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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

  const floatingVariants = {
    float: {
      y: [0, -20, 0],
      rotate: [0, 5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const linkVariants = {
    initial: { scale: 1, x: 0 },
    hover: { 
      scale: 1.1,
      x: isRTL ? -5 : 5,
      color: "#3B82F6",
      transition: { duration: 0.3 }
    }
  };

  const socialVariants = {
    initial: { 
      scale: 1,
      rotateY: 0
    },
    hover: { 
      scale: 1.2,
      rotateY: 180,
      transition: { 
        duration: 0.6,
        type: "spring",
        stiffness: 200
      }
    }
  };

  const Shape = ({ shape, index }) => {
    if (shape.type === 'circle') {
      return (
        <motion.div
          className={`absolute ${shape.position} ${shape.size} rounded-full bg-gradient-to-r ${shape.color} shadow-lg`}
          variants={floatingVariants}
          initial="float"
          animate="float"
          transition={{ delay: shape.delay }}
        />
      );
    } else if (shape.type === 'square') {
      return (
        <motion.div
          className={`absolute ${shape.position} ${shape.size} rounded-lg bg-gradient-to-r ${shape.color} shadow-lg`}
          variants={floatingVariants}
          initial="float"
          animate="float"
          transition={{ delay: shape.delay }}
          style={{ rotate: 45 }}
        />
      );
    } else if (shape.type === 'triangle') {
      return (
        <motion.div
          className={`absolute ${shape.position} ${shape.size} bg-gradient-to-r ${shape.color} shadow-lg`}
          variants={floatingVariants}
          initial="float"
          animate="float"
          transition={{ delay: shape.delay }}
          style={{ 
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
          }}
        />
      );
    }
  };

  return (
    <footer 
      ref={footerRef}
      className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-hidden"
    >
      {/* Floating Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingShapes.map((shape, index) => (
          <Shape key={index} shape={shape} index={index} />
        ))}
        
        {/* Animated Grid Pattern */}
        <motion.div
          className="absolute inset-0 opacity-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 2 }}
        >
          <div className="grid grid-cols-12 gap-4 w-full h-full">
            {Array.from({ length: 144 }).map((_, i) => (
              <motion.div
                key={i}
                className="border border-white/20 rounded"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.3, 0] }}
                transition={{
                  duration: 3,
                  delay: Math.random() * 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Company Info */}
            <motion.div
              className="lg:col-span-1"
              variants={itemVariants}
            >
              <motion.div
                className="mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Artima
                </h3>
                <p className="text-blue-200 text-sm mt-2">
                  {t('footer.tagline')}
                </p>
              </motion.div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                {t('footer.description')}
              </p>

              {/* Language Switcher */}
              <motion.div 
                className="flex items-center space-x-2 mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <button
                  onClick={() => changeLanguage('en')}
                  className={`px-3 py-1 rounded-lg transition-all duration-300 ${
                    language === 'en' 
                      ? 'bg-white text-blue-900 shadow-lg' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => changeLanguage('ar')}
                  className={`px-3 py-1 rounded-lg transition-all duration-300 ${
                    language === 'ar' 
                      ? 'bg-white text-blue-900 shadow-lg' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  AR
                </button>
              </motion.div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-semibold mb-6 text-white">
                {t('footer.quickLinks')}
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li key={index}>
                    <motion.a
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-300 block"
                      variants={linkVariants}
                      initial="initial"
                      whileHover="hover"
                      onMouseEnter={() => setHoveredLink(`quick-${index}`)}
                      onMouseLeave={() => setHoveredLink(null)}
                    >
                      {link.name}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-semibold mb-6 text-white">
                {t('footer.ourServices')}
              </h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <motion.li key={index}>
                    <motion.a
                      href={service.href}
                      className="text-gray-300 hover:text-white transition-colors duration-300 block"
                      variants={linkVariants}
                      initial="initial"
                      whileHover="hover"
                      onMouseEnter={() => setHoveredLink(`service-${index}`)}
                      onMouseLeave={() => setHoveredLink(null)}
                    >
                      {service.name}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Newsletter */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-semibold mb-6 text-white">
                {t('footer.newsletter')}
              </h4>
              <p className="text-gray-300 mb-4">
                {t('footer.newsletterDesc')}
              </p>
              
              <AnimatePresence mode="wait">
                {isSubscribed ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="bg-green-500/20 border border-green-400/30 rounded-xl p-4 text-center"
                  >
                    <div className="text-2xl mb-2">🎉</div>
                    <p className="text-green-300 text-sm">
                      {t('footer.subscribed')}
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubscribe}
                    className="space-y-3"
                  >
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.02 }}
                      whileFocus={{ scale: 1.02 }}
                    >
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('footer.emailPlaceholder')}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm"
                        required
                      />
                    </motion.div>
                    <motion.button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold shadow-lg transform-gpu preserve-3d"
                      whileHover={{ 
                        scale: 1.05,
                        y: -2,
                        boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)"
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {t('footer.subscribe')}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center space-x-4 mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                className={`w-12 h-12 rounded-xl bg-gradient-to-r ${social.color} ${social.hoverColor} flex items-center justify-center text-white text-lg shadow-lg transform-gpu preserve-3d backdrop-blur-sm`}
                variants={socialVariants}
                initial="initial"
                whileHover="hover"
                whileTap={{ scale: 0.9 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-white/20 py-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-4">
            <div className={`flex flex-col md:flex-row justify-between items-center ${isRTL ? 'md:flex-row-reverse' : ''}`}>
              <motion.p
                className="text-gray-400 text-sm mb-4 md:mb-0"
                whileHover={{ scale: 1.05 }}
              >
                © 2024 Artima. {t('footer.rights')}
              </motion.p>
              
              <div className="flex space-x-6">
                {[
                  t('footer.privacy'),
                  t('footer.terms'),
                  t('footer.cookies')
                ].map((item, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-300"
                    whileHover={{ scale: 1.1, y: -2 }}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Background Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -top-32 -left-32"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -bottom-32 -right-32"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>
    </footer>
  );
};

export default Footer;