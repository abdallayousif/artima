import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import useLanguage from '../hooks/useLanguage';

const Hero = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-white pt-20 overflow-hidden">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 hero-gradient"></div>
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade"></div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-center">
          <motion.div 
            className="md:w-1/2 mb-10 md:mb-0"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {t('hero.subtitle')}
            </p>
            <motion.button 
              className="bg-primary text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('hero.cta')}
            </motion.button>
          </motion.div>
          
          <motion.div 
            className={`md:w-1/2 md:translate-x-6 lg:translate-x-16 ${isRTL ? 'xl:-translate-x-19' : 'xl:translate-x-19'}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-4 pt-36">
                <div className="w-[11rem] h-[11rem] md:h-[14rem] lg:h-[16rem] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1470&auto=format&fit=crop"
                    alt="Collaboration 1"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[11rem] h-[11rem] md:h-[14rem] lg:h-[16rem] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=1470&auto=format&fit=crop"
                    alt="Collaboration 2"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4 ">
                <div className="w-[11rem] h-[11rem] md:h-[14rem] lg:h-[16rem] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1470&auto=format&fit=crop"
                    alt="Collaboration 3"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[11rem] h-[11rem] md:h-[14rem] lg:h-[16rem] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=1470&auto=format&fit=crop"
                    alt="Collaboration 4"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4 md:pt-30">
                <div className="w-[11rem] h-[11rem] md:h-[14rem] lg:h-[16rem] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1470&auto=format&fit=crop"
                    alt="Collaboration 5"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;