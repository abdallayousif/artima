import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslation } from 'react-i18next';
import useLanguage from '../hooks/useLanguage';

const About = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Team members data
  const teamMembers = [
    {
      name: "Ahmed Al-Mansoori",
      role: "Creative Director",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "10+ years in digital design and brand strategy"
    },
    {
      name: "Sarah Johnson",
      role: "Marketing Expert",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "Digital marketing specialist with proven results"
    },
    {
      name: "Mohammed Hassan",
      role: "Motion Designer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "Award-winning animation and video production"
    }
  ];

  // Statistics data
  const stats = [
    { number: "200+", label: t('about.stats.projects') },
    { number: "50+", label: t('about.stats.clients') },
    { number: "5+", label: t('about.stats.years') },
    { number: "98%", label: t('about.stats.satisfaction') }
  ];

  // Animation variants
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Main About Section */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Image Section */}
          <motion.div
            className={`order-2 lg:order-1 ${isRTL ? 'lg:order-2' : ''}`}
            variants={itemVariants}
          >
            <div className="relative">
              <motion.img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Artima Team"
                className="rounded-lg shadow-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
              <motion.div
                className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-lg shadow-lg"
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <div className="text-3xl font-bold">5+</div>
                <div className="text-sm">{t('about.experienceYears')}</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            className={`order-1 lg:order-2 ${isRTL ? 'lg:order-1 text-right' : ''}`}
            variants={itemVariants}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-dark mb-6"
              variants={itemVariants}
            >
              {t('about.title')}
            </motion.h2>
            
            <motion.p
              className="text-lg text-gray-600 mb-6 leading-relaxed"
              variants={itemVariants}
            >
              {t('about.description')}
            </motion.p>

            <motion.p
              className="text-lg text-gray-600 mb-8 leading-relaxed"
              variants={itemVariants}
            >
              {t('about.mission')}
            </motion.p>

            {/* Statistics */}
            <motion.div
              className="grid grid-cols-2 gap-4 mb-8"
              variants={containerVariants}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center p-4 bg-gray-50 rounded-lg"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, backgroundColor: "#f8fafc" }}
                >
                  <div className="text-2xl font-bold text-primary">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.button
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('about.learnMore')}
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-dark mb-4">
            {t('about.teamTitle')}
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('about.teamDescription')}
          </p>
        </motion.div>

        {/* Team Members Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-semibold text-dark mb-2">{member.name}</h4>
                <p className="text-primary font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div
          className="mt-20 bg-gradient-to-r from-blue-50 to-indigo-100 rounded-2xl p-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className={`text-center mb-8 ${isRTL ? 'rtl-direction' : ''}`}>
            <h3 className="text-2xl md:text-3xl font-bold text-dark mb-4">
              {t('about.valuesTitle')}
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              {t('about.valuesDescription')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "💡", title: t('about.innovation'), description: t('about.innovationDesc') },
              { icon: "🎯", title: t('about.excellence'), description: t('about.excellenceDesc') },
              { icon: "🤝", title: t('about.collaboration'), description: t('about.collaborationDesc') }
            ].map((value, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-white rounded-lg shadow-sm"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h4 className="text-lg font-semibold text-dark mb-2">{value.title}</h4>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;