import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslation } from 'react-i18next';
import useLanguage from '../hooks/useLanguage';

const Portfolio = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Portfolio items data
  const portfolioItems = [
    {
      id: 1,
      title: "E-commerce Platform",
      category: "web-design",
      description: "A modern e-commerce solution with advanced filtering and payment integration",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
      features: ["Responsive Design", "Payment Integration", "Admin Dashboard", "Product Management"]
    },
    {
      id: 2,
      title: "Brand Identity Design",
      category: "branding",
      description: "Complete brand identity package for a tech startup",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["Adobe Illustrator", "Photoshop", "Brand Guidelines"],
      liveUrl: "#",
      githubUrl: "#",
      features: ["Logo Design", "Color Palette", "Typography", "Brand Guidelines"]
    },
    {
      id: 3,
      title: "Social Media Campaign",
      category: "digital-marketing",
      description: "Viral social media campaign that increased engagement by 300%",
      image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["Facebook Ads", "Instagram", "Analytics", "Content Strategy"],
      liveUrl: "#",
      githubUrl: "#",
      features: ["Content Strategy", "Ad Campaigns", "Analytics", "Community Management"]
    },
    {
      id: 4,
      title: "Animated Explainer Video",
      category: "motion-graphics",
      description: "2D animated explainer video for a mobile application",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["After Effects", "Illustrator", "Premiere Pro"],
      liveUrl: "#",
      githubUrl: "#",
      features: ["2D Animation", "Voice Over", "Sound Design", "Character Design"]
    },
    {
      id: 5,
      title: "Corporate Website",
      category: "web-design",
      description: "Professional corporate website with CMS integration",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["WordPress", "PHP", "JavaScript", "Custom CMS"],
      liveUrl: "#",
      githubUrl: "#",
      features: ["CMS Integration", "Multi-language", "SEO Optimized", "Fast Loading"]
    },
    {
      id: 6,
      title: "Product Launch Video",
      category: "motion-graphics",
      description: "Dynamic product launch video with motion graphics",
      image: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["Cinema 4D", "After Effects", "DaVinci Resolve"],
      liveUrl: "#",
      githubUrl: "#",
      features: ["3D Animation", "Color Grading", "Sound Design", "Visual Effects"]
    }
  ];

  // Filter categories
  const filters = [
    { key: 'all', label: t('portfolio.filters.all') },
    { key: 'web-design', label: t('portfolio.filters.webDesign') },
    { key: 'digital-marketing', label: t('portfolio.filters.digitalMarketing') },
    { key: 'motion-graphics', label: t('portfolio.filters.motionGraphics') },
    { key: 'branding', label: t('portfolio.filters.branding') }
  ];

  // Filtered portfolio items
  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  // Animation variants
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const filterVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            {t('portfolio.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('portfolio.subtitle')}
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className={`flex flex-wrap justify-center gap-4 mb-12 ${isRTL ? 'rtl-direction' : ''}`}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.key
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
              variants={filterVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          ref={ref}
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="bg-white rounded-xl shadow-md overflow-hidden group cursor-pointer"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(item)}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <button className="bg-primary text-white px-6 py-2 rounded-full font-semibold">
                        {t('portfolio.viewProject')}
                      </button>
                    </div>
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white text-primary px-3 py-1 rounded-full text-sm font-medium">
                      {filters.find(f => f.key === item.category)?.label}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-dark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {item.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.slice(0, 3).map((tech, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {item.technologies.length > 3 && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        +{item.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
            {t('portfolio.loadMore')}
          </button>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            isRTL={isRTL}
            t={t}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

// Project Modal Component
const ProjectModal = ({ project, onClose, isRTL, t }) => {
  const modalRef = useRef();

  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleBackdropClick}
    >
      <motion.div
        ref={modalRef}
        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Modal Header */}
        <div className="relative">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-64 md:h-80 object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white text-gray-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            ×
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Project Details */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-dark mb-3">
                  {t('portfolio.modal.features')}
                </h4>
                <ul className={`grid grid-cols-1 md:grid-cols-2 gap-2 ${isRTL ? 'rtl-direction' : ''}`}>
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <span className="text-primary mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Project Info Sidebar */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-dark mb-4">
                {t('portfolio.modal.projectDetails')}
              </h4>
              
              {/* Technologies */}
              <div className="mb-6">
                <h5 className="font-medium text-gray-700 mb-2">
                  {t('portfolio.modal.technologies')}
                </h5>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-white text-gray-600 px-3 py-1 rounded text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                  {t('portfolio.modal.liveDemo')}
                </button>
                <button className="w-full border border-gray-300 text-gray-600 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                  {t('portfolio.modal.githubRepo')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Portfolio;