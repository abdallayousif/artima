import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslation } from 'react-i18next';
import useLanguage from '../hooks/useLanguage';

const Blog = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPost, setSelectedPost] = useState(null);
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
      content: `In 2024, web design continues to evolve with emerging technologies. We're seeing increased adoption of AI-powered design tools, advanced micro-interactions, and immersive 3D experiences. At Artima, we're leveraging these trends to create websites that not only look stunning but also drive conversions.

Key trends include:
• Dark mode optimization
• Advanced scroll-triggered animations
• AI-generated content personalization
• Voice user interface integration
• Sustainable web design practices

These innovations allow us to create more engaging and effective digital experiences for our clients.`,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "Sarah Johnson",
      date: "2024-01-15",
      readTime: "5 min read",
      tags: ["Web Design", "Trends", "UX/UI"]
    },
    {
      id: 2,
      title: "Maximizing ROI with Digital Marketing",
      category: "digital-marketing",
      excerpt: "Learn how to optimize your digital marketing strategy for better return on investment.",
      content: `Digital marketing is constantly evolving, and staying ahead requires strategic planning and data-driven decisions. At Artima, we help businesses maximize their ROI through:

1. **Data Analytics**: Using advanced analytics to track user behavior and campaign performance
2. **Personalization**: Creating tailored experiences based on user data and preferences
3. **Automation**: Implementing marketing automation to streamline processes
4. **Multi-channel Strategy**: Coordinating efforts across social media, email, and search

Our approach has helped clients achieve up to 300% increase in conversion rates through strategic optimization.`,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "Michael Chen",
      date: "2024-01-12",
      readTime: "7 min read",
      tags: ["Digital Marketing", "ROI", "Strategy"]
    },
    {
      id: 3,
      title: "The Power of Motion Graphics in Storytelling",
      category: "motion-graphics",
      excerpt: "Discover how motion graphics can transform your brand storytelling and engagement.",
      content: `Motion graphics have become an essential tool for modern brand storytelling. They combine visual appeal with narrative power to create memorable experiences. Here's why they work:

**Visual Engagement**: Motion captures attention 60% more effectively than static images
**Emotional Connection**: Animated elements can evoke specific emotions and reinforce brand identity
**Information Retention**: Viewers retain 95% of a message when they watch it in a video vs. 10% when reading it
**Versatility**: From explainer videos to social media content, motion graphics adapt to various platforms

At Artima, we've helped brands increase engagement by up to 400% through strategic motion graphics.`,
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "Emma Rodriguez",
      date: "2024-01-08",
      readTime: "6 min read",
      tags: ["Motion Graphics", "Animation", "Storytelling"]
    },
    {
      id: 4,
      title: "Building Responsive Websites That Convert",
      category: "web-design",
      excerpt: "Best practices for creating responsive websites that drive conversions across all devices.",
      content: `Responsive design is no longer optional - it's essential. But true responsiveness goes beyond screen size adaptation. It's about creating seamless experiences that convert visitors into customers.

**Key Principles:**
- Mobile-first approach
- Performance optimization
- Intuitive navigation
- Fast loading times
- Accessibility compliance

**Results We've Achieved:**
- 40% increase in mobile conversions
- 60% reduction in bounce rates
- 25% improvement in page speed scores

Our responsive design framework ensures your website performs excellently on any device.`,
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "David Kim",
      date: "2024-01-05",
      readTime: "8 min read",
      tags: ["Responsive Design", "Conversion", "Web Development"]
    },
    {
      id: 5,
      title: "Social Media Strategy for B2B Companies",
      category: "digital-marketing",
      excerpt: "Effective social media strategies specifically tailored for B2B businesses.",
      content: `B2B social media requires a different approach than B2C. It's about building authority, generating leads, and nurturing professional relationships.

**Our B2B Social Media Framework:**

1. **LinkedIn Optimization**: Professional branding and content strategy
2. **Thought Leadership**: Sharing industry insights and expertise
3. **Lead Generation**: Strategic content that drives qualified leads
4. **Community Building**: Engaging with industry professionals
5. **Analytics & ROI**: Tracking performance and business impact

**Case Study**: We helped a SaaS company generate 250+ qualified leads through targeted LinkedIn campaigns in just 3 months.`,
      image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "Lisa Anderson",
      date: "2024-01-02",
      readTime: "6 min read",
      tags: ["B2B", "Social Media", "Lead Generation"]
    },
    {
      id: 6,
      title: "3D Animation in Modern Marketing",
      category: "motion-graphics",
      excerpt: "How 3D animation is revolutionizing product demonstrations and brand presentations.",
      content: `3D animation has moved beyond entertainment into powerful marketing tool. It allows brands to showcase products and concepts in ways that were previously impossible.

**Applications in Marketing:**
- Product demonstrations and virtual tours
- Architectural visualization
- Medical and technical explanations
- Brand story animations
- Interactive web experiences

**Benefits:**
- 94% higher engagement than 2D content
- Better product understanding
- Increased sharing on social media
- Higher conversion rates

We're using cutting-edge 3D animation techniques to help brands stand out in crowded markets.`,
      image: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      author: "James Wilson",
      date: "2023-12-28",
      readTime: "7 min read",
      tags: ["3D Animation", "Marketing", "Visualization"]
    }
  ];

  // Categories
  const categories = [
    { key: 'all', label: t('blog.categories.all'), count: blogPosts.length },
    { key: 'web-design', label: t('blog.categories.webDesign'), count: blogPosts.filter(post => post.category === 'web-design').length },
    { key: 'digital-marketing', label: t('blog.categories.digitalMarketing'), count: blogPosts.filter(post => post.category === 'digital-marketing').length },
    { key: 'motion-graphics', label: t('blog.categories.motionGraphics'), count: blogPosts.filter(post => post.category === 'motion-graphics').length }
  ];

  // Filtered posts
  const filteredPosts = activeCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  // 3D card animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0,
      y: 50,
      rotateY: -15
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    },
    hover: {
      y: -10,
      rotateY: 5,
      scale: 1.02,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <section id="blog" className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4">
        {/* Section Header with 3D Effect */}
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
            {t('blog.title')}
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t('blog.subtitle')}
          </motion.p>
        </motion.div>

        {/* 3D Category Filters */}
        <motion.div
          className={`flex flex-wrap justify-center gap-4 mb-12 ${isRTL ? 'rtl-direction' : ''}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.key}
              onClick={() => setActiveCategory(category.key)}
              className={`relative px-6 py-3 rounded-full font-medium transition-all duration-300 overflow-hidden ${
                activeCategory === category.key
                  ? 'bg-primary text-white shadow-2xl'
                  : 'bg-white text-gray-600 hover:bg-gray-50 shadow-lg'
              }`}
              whileHover={{ 
                scale: 1.05,
                y: -2
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">
                {category.label} ({category.count})
              </span>
              {activeCategory === category.key && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"
                  layoutId="activeCategory"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* 3D Blog Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          ref={ref}
        >
          <AnimatePresence>
            {filteredPosts.map((post) => (
              <motion.article
                key={post.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                whileHover="hover"
                className="bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer group perspective-1000"
                onClick={() => setSelectedPost(post)}
              >
                {/* 3D Card Container */}
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
                  
                  {/* Category Badge with 3D effect */}
                  <motion.div
                    className="absolute top-4 left-4"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <span className="bg-white text-primary px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                      {categories.find(cat => cat.key === post.category)?.label}
                    </span>
                  </motion.div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <motion.h3 
                    className="text-xl font-bold text-dark mb-3 leading-tight"
                    whileHover={{ color: "#3B82F6" }}
                  >
                    {post.title}
                  </motion.h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-2">
                      <span>{post.author}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>
                    <span>{post.readTime}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 2).map((tag, index) => (
                      <motion.span
                        key={index}
                        className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                        whileHover={{ scale: 1.05 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                    {post.tags.length > 2 && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        +{post.tags.length - 2}
                      </span>
                    )}
                  </div>

                  {/* Read More Button with 3D effect */}
                  <motion.button
                    className="w-full mt-4 bg-gradient-to-r from-primary to-blue-600 text-white py-2 rounded-lg font-semibold shadow-lg"
                    whileHover={{ 
                      scale: 1.02,
                      y: -2,
                      boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t('blog.readMore')}
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button with 3D Effect */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-xl font-semibold shadow-2xl"
            whileHover={{ 
              scale: 1.05,
              y: -3,
              backgroundColor: "#3B82F6",
              color: "white"
            }}
            whileTap={{ scale: 0.95 }}
          >
            {t('blog.loadMore')}
          </motion.button>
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

// 3D Blog Modal Component
const BlogModal = ({ post, onClose, isRTL, t }) => {
  const modalRef = useRef();

  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  // Close on ESC key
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
        {/* Modal Header with Image */}
        <div className="relative">
          <motion.img
            src={post.image}
            alt={post.title}
            className="w-full h-64 md:h-80 object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          />
          <motion.button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white text-gray-600 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            ×
          </motion.button>
        </div>

        {/* Modal Content */}
        <div className="p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <span className="font-medium">{post.author}</span>
                <span>•</span>
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-dark mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag, index) => (
                <motion.span
                  key={index}
                  className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium"
                  whileHover={{ scale: 1.05 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* Content */}
            <div className="prose max-w-none text-gray-700 leading-relaxed">
              {post.content.split('\n\n').map((paragraph, index) => (
                <motion.p
                  key={index}
                  className="mb-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Action Buttons */}
            <motion.div
              className="flex gap-4 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.button
                className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold shadow-lg"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                {t('blog.shareArticle')}
              </motion.button>
              <motion.button
                className="flex-1 border border-primary text-primary py-3 rounded-xl font-semibold"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                {t('blog.saveForLater')}
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Blog;