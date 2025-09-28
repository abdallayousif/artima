import useLanguage from '../hooks/useLanguage';

const LanguageSwitcher = () => {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="flex items-center">
      <button
        onClick={() => changeLanguage('en')}
        className={`px-2 py-1 rounded-l-md ${language === 'en' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
      >
        EN
      </button>
      <button
        onClick={() => changeLanguage('ar')}
        className={`px-2 py-1 rounded-r-md ${language === 'ar' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
      >
        AR
      </button>
    </div>
  );
};

export default LanguageSwitcher;