import { useTranslation } from 'react-i18next';
import { TypeAnimation } from 'react-type-animation';
import { Download, BookOpen } from 'lucide-react';
import { SectionReveal } from './SectionReveal';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-500/10 via-transparent to-transparent dark:from-primary-900/20 dark:via-transparent dark:to-transparent -z-10" />
      
      <div className="container mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <SectionReveal direction="up" delay={0.1}>
            <p className="text-primary-500 dark:text-primary-400 font-medium mb-4 text-lg">
              {t('hero.greeting')}
            </p>
          </SectionReveal>
          
          <SectionReveal direction="up" delay={0.2}>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white">
              Võ Hoàng Tú
            </h1>
          </SectionReveal>
          
          <SectionReveal direction="up" delay={0.3}>
            <div className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-300 mb-6 h-8">
              <TypeAnimation
                sequence={[
                  'Computer Vision', 2000,
                  'Information Systems', 2000,
                  'Artificial Intelligence', 2000,
                  'Software Engineering', 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-primary-500 dark:text-primary-400 font-semibold"
              />
            </div>
          </SectionReveal>
          
          <SectionReveal direction="up" delay={0.4}>
            <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-8 mx-auto md:mx-0">
              {t('hero.description')}
            </p>
          </SectionReveal>
          
          <SectionReveal direction="up" delay={0.5}>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <a
                href="#"
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-medium transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/30 active:scale-95"
              >
                <Download size={20} />
                {t('hero.download_cv')}
              </a>
              <a
                href="#research"
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 rounded-full font-medium transition-all hover:-translate-y-1 hover:shadow-md active:scale-95"
              >
                <BookOpen size={20} />
                {t('hero.view_pubs')}
              </a>
            </div>
          </SectionReveal>
        </div>
        
        <div className="flex-1 flex justify-center relative">
          <SectionReveal direction="left" delay={0.3}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative p-2 rounded-full bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=400&h=400"
                  alt="Profile"
                  className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full"
                />
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
