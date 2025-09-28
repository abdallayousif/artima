import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslation } from 'react-i18next';
import useLanguage from '../hooks/useLanguage';

const Blog = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const carouselRef = useRef();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Web Design in 2024",
      category: "web-design",
      excerpt: "Explore the latest trends in web design and how they're shaping user experiences.",
      content: `In 2024, web design continues to evolve with emerging technologies...`,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "Sarah Johnson",
      date: "2024-01-15",
      readTime: "5 min read",
      tags: ["Web Design", "Trends", "UX/UI"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "Maximizing ROI with Digital Marketing",
      category: "digital-marketing",
      excerpt: "Learn how to optimize your digital marketing strategy for better return on investment.",
      content: `Digital marketing is constantly evolving, and staying ahead requires strategic planning...`,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "Michael Chen",
      date: "2024-01-12",
      readTime: "7 min read",
      tags: ["Digital Marketing", "ROI", "Strategy"],
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: "The Power of Motion Graphics in Storytelling",
      category: "motion-graphics",
      excerpt: "Discover how motion graphics can transform your brand storytelling and engagement.",
      content: `Motion graphics have become an essential tool for modern brand storytelling...`,
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "Emma Rodriguez",
      date: "2024-01-08",
      readTime: "6 min read",
      tags: ["Motion Graphics", "Animation", "Storytelling"],
      color: "from-green-500 to-teal-500"
    },
    {
      id: 4,
      title: "Building Responsive Websites That Convert",
      category: "web-design",
      excerpt: "Best practices for creating responsive websites that drive conversions across all devices.",
      content: `Responsive design is no longer optional - it's essential...`,
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "David Kim",
      date: "2024-01-05",
      readTime: "8 min read",
      tags: ["Responsive Design", "Conversion", "Web Development"],
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      title: "Social Media Strategy for B2B Companies",
      category: "digital-marketing",
      excerpt: "Effective social media strategies specifically tailored for B2B businesses.",
      content: `B2B social media requires a different approach than B2C...`,
      image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "Lisa Anderson",
      date: "2024-01-02",
      readTime: "6 min read",
      tags: ["B2B", "Social Media", "Lead Generation"],
      color: "from-indigo-500 to-blue-500"
    },
    {
      id: 6,
      title: "3D Animation in Modern Marketing",
      category: "motion-graphics",
      excerpt: "How 3D animation is revolutionizing product demonstrations and brand presentations.",
      content: `3D animation has moved beyond entertainment into powerful marketing tool...`,
      image: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "James Wilson",
      date: "2023-12-28",
      readTime: "7 min read",
      tags: ["3D Animation", "Marketing", "Visualization"],
      color: "from-yellow-500 to-orange-500"
    }
  ];

  // Get card position in 3D space
  const getCardPosition = (index) => {
    const offset = (index - currentIndex + blogPosts.length) % blogPosts.length;
    
    if (offset === 0) return 'center';
    if (offset === 1) return 'right-1';
    if (offset === 2) return 'right-2';
    if (offset === 3) return 'right-3';
    if (offset === blogPosts.length - 1) return 'left-1';
    if (offset === blogPosts.length - 2) return 'left-2';
    if (offset === blogPosts.length - 3) return 'left-3';
    return 'hidden';
  };

  // Get 3D styles for each card position
  const getCardStyles = (position, color) => {
    const baseStyles = "absolute w-80 h-96 bg-white rounded-2xl shadow-2xl cursor-pointer transition-all duration-700 ease-out transform-gpu preserve-3d backface-hidden";
    
    const positionStyles = {
      'center': `z-30 scale-110 rotate-y-0 ${color} text-white`,
      'left-1': "z-20 -translate-x-80 scale-95 rotate-y-45 opacity-80",
      'left-2': "z-10 -translate-x-40 scale-90 rotate-y-60 opacity-60",
      'left-3': "z-5 -translate-x-20 scale-85 rotate-y-75 opacity-40",
      'right-1': "z-20 translate-x-80 scale-95 -rotate-y-45 opacity-80",
      'right-2': "z-10 translate-x-40 scale-90 -rotate-y-60 opacity-60",
      'right-3': "z-5 translate-x-20 scale-85 -rotate-y-75 opacity-40",
      'hidden': "opacity-0 pointer-events-none"
    };

    return `${baseStyles} ${positionStyles[position]}`;
  };

  // Navigate carousel
  const navigateCarousel = (direction) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    if (direction === 'next') {
      setCurrentIndex((prev) => (prev + 1) % blogPosts.length);
    } else {
      setCurrentIndex((prev) => (prev - 1 + blogPosts.length) % blogPosts.length);
    }
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 700);
  };

  // Auto-play
  useEffect(() => {
    if (!autoPlay || !inView) return;

    const interval = setInterval(() => {
      navigateCarousel('next');
    }, 4000);

    return () => clearInterval(interval);
  }, [autoPlay, currentIndex, inView]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        navigateCarousel('prev');
      } else if (e.key === 'ArrowRight') {
        navigateCarousel('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnimating]);

  // Touch/swipe support
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e) => {
      touchStartX = e.changedTouches[0].screenX;
      setAutoPlay(false);
    };

    const handleTouchEnd = (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    };

    const handleSwipe = () => {
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          navigateCarousel('next');
        } else {
          navigateCarousel('prev');
        }
      }
    };

    carousel.addEventListener('touchstart', handleTouchStart);
    carousel.addEventListener('touchend', handleTouchEnd);

    return () => {
      carousel.removeEventListener('touchstart', handleTouchStart);
      carousel.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isAnimating]);

  return (
    <section id="blog" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 overflow-hidden">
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
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            {t('blog.title')}
          </motion.h2>
          <motion.p 
            className="text-xl text-blue-200 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t('blog.subtitle')}
          </motion.p>
        </motion.div>

        {/* 3D Carousel Container */}
        <div 
          ref={carouselRef}
          className="relative h-[600px] perspective-2000 mt-12"
          onMouseEnter={() => setAutoPlay(false)}
          onMouseLeave={() => setAutoPlay(true)}
        >
          {/* Navigation Arrows */}
          <button 
            onClick={() => navigateCarousel('prev')}
            className={`absolute top-1/2 -translate-y-1/2 z-50 w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all duration-300 hover:bg-white/30 hover:scale-110 border border-white/30 ${
              isRTL ? 'right-4 md:right-8' : 'left-4 md:left-8'
            }`}
          >
            <span className={`text-2xl ${isRTL ? 'rotate-180' : ''}`}>‹</span>
          </button>

          <button 
            onClick={() => navigateCarousel('next')}
            className={`absolute top-1/2 -translate-y-1/2 z-50 w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all duration-300 hover:bg-white/30 hover:scale-110 border border-white/30 ${
              isRTL ? 'left-4 md:left-8' : 'right-4 md:right-8'
            }`}
          >
            <span className={`text-2xl ${isRTL ? 'rotate-180' : ''}`}>›</span>
          </button>

          {/* Auto-play Toggle */}
          <div className="absolute top-4 right-4 z-50">
            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className={`px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border transition-all ${
                autoPlay 
                  ? 'bg-green-500/20 text-green-300 border-green-400/30' 
                  : 'bg-red-500/20 text-red-300 border-red-400/30'
              }`}
            >
              {autoPlay ? '⏸️ Auto' : '▶️ Play'}
            </button>
          </div>

          {/* 3D Carousel Track */}
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              {blogPosts.map((post, index) => {
                const position = getCardPosition(index);
                if (position === 'hidden') return null;

                return (
                  <motion.div
                    key={post.id}
                    className={getCardStyles(position, post.color)}
                    onClick={() => position === 'center' && setSelectedPost(post)}
                    initial={{ opacity: 0, scale: 0.8, rotateY: position.includes('left') ? -90 : 90 }}
                    animate={{ 
                      opacity: position === 'hidden' ? 0 : 1,
                      scale: position === 'center' ? 1.1 : position.includes('left') || position.includes('right') ? 0.9 : 0.8,
                      rotateY: 0
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ 
                      duration: 0.7,
                      ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                    whileHover={position === 'center' ? { 
                      scale: 1.15,
                      y: -10,
                      transition: { duration: 0.3 }
                    } : {}}
                  >
                    {/* Card Content */}
                    <div className={`h-full rounded-2xl overflow-hidden ${
                      position === 'center' ? 'bg-gradient-to-br' : 'bg-white'
                    } ${post.color}`}>
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <motion.img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                        />
                        <div className={`absolute inset-0 ${
                          position === 'center' ? 'bg-black/20' : 'bg-black/40'
                        }`} />
                        
                        {/* Category Badge */}
                        <motion.div
                          className="absolute top-4 left-4"
                          whileHover={{ scale: 1.1 }}
                        >
                          <span className={`px-3 py-1 rounded-full text-sm font-medium shadow-lg ${
                            position === 'center' 
                              ? 'bg-white/20 backdrop-blur-sm text-white' 
                              : 'bg-white text-gray-700'
                          }`}>
                            {t(`blog.categories.${post.category}`)}
                          </span>
                        </motion.div>
                      </div>

                      {/* Content */}
                      <div className={`p-6 h-48 flex flex-col ${
                        position === 'center' ? 'text-white' : 'text-gray-800'
                      }`}>
                        <h3 className="text-xl font-bold mb-3 leading-tight line-clamp-2">
                          {post.title}
                        </h3>
                        
                        <p className={`text-sm mb-4 line-clamp-2 ${
                          position === 'center' ? 'text-blue-100' : 'text-gray-600'
                        }`}>
                          {post.excerpt}
                        </p>

                        {/* Meta Information */}
                        <div className="flex items-center justify-between text-sm mt-auto">
                          <div className="flex items-center space-x-2">
                            <span className={position === 'center' ? 'text-blue-200' : 'text-gray-500'}>
                              {post.author}
                            </span>
                          </div>
                          <span className={position === 'center' ? 'text-blue-200' : 'text-gray-500'}>
                            {post.readTime}
                          </span>
                        </div>
                      </div>

                      {/* Read More Indicator for Center Card */}
                      {position === 'center' && (
                        <motion.div
                          className="absolute bottom-4 right-4"
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 }}
                        >
                          <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                            <span className="text-white text-sm">👆 Read</span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-12">
          {blogPosts.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setAutoPlay(false);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-white scale-125' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Current Post Info */}
        <motion.div
          className="text-center mt-8"
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-white mb-2">
            {blogPosts[currentIndex].title}
          </h3>
          <p className="text-blue-200">
            by {blogPosts[currentIndex].author} • {blogPosts[currentIndex].date}
          </p>
        </motion.div>
      </div>

      {/* Blog Post Modal */}
      <AnimatePresence>
        {selectedPost && (
          <BlogModal
            post={selectedPost}
            onClose={() => setSelectedPost(null)}
            isRTL={isRTL}
            t={t}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

// Blog Modal Component
const BlogModal = ({ post, onClose, isRTL, t }) => {
  const modalRef = useRef();

  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.keyCode === 27) onClose();
    };
    document.addEventListener('keydown', handleEscKey);
    return () => document.removeEventListener('keydown', handleEscKey);
  }, [onClose]);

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
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        initial={{ 
          scale: 0.8, 
          opacity: 0,
          rotateY: -15 
        }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          rotateY: 0 
        }}
        exit={{ 
          scale: 0.8, 
          opacity: 0,
          rotateY: 15 
        }}
        transition={{ 
          duration: 0.5,
          type: "spring",
          stiffness: 300,
          damping: 30
        }}
      >
        {/* Modal content remains the same as previous implementation */}
        <div className="relative">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-64 md:h-80 object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white text-gray-600 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg"
          >
            ×
          </button>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <span className="font-medium">{post.author}</span>
              <span>•</span>
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-dark mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="prose max-w-none text-gray-700 leading-relaxed">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-4">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="flex gap-4 mt-8">
            <button className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold shadow-lg">
              {t('blog.shareArticle')}
            </button>
            <button className="flex-1 border border-primary text-primary py-3 rounded-xl font-semibold">
              {t('blog.saveForLater')}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Blog;