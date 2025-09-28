import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Carousel from './Carousel';

const Services = () => {
  const { t } = useTranslation();

  return (
    <section id="services" className="relative min-h-screen bg-gray-900">
      <motion.h2 
        className="absolute top-8 left-1/2 transform -translate-x-1/2 text-4xl md:text-5xl font-bold text-white text-center z-20"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {t('services.title')}
      </motion.h2>
      <Carousel />
    </section>
  );
};

export default Services;