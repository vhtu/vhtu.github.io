import { useTranslation } from 'react-i18next';
import { SectionReveal } from './SectionReveal';
import teachingData from '../data/teaching.json';
import * as Icons from 'lucide-react';

const DynamicIcon = ({ name, size = 24, className = '' }: { name: string, size?: number, className?: string }) => {
  // @ts-ignore
  const IconComponent = Icons[name];
  return IconComponent ? <IconComponent size={size} className={className} /> : <Icons.Book size={size} className={className} />;
};

export default function Teaching() {
  const { t } = useTranslation();

  return (
    <section id="teaching" className="py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6 md:px-12">
        <SectionReveal direction="up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            {t('teaching.title')}
            <div className="w-20 h-1.5 bg-gradient-to-r from-primary-500 to-primary-300 mx-auto mt-4 rounded-full" />
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachingData.map((course, index) => (
            <SectionReveal key={course.id} direction="up" delay={index * 0.1}>
              <div className="group relative p-8 rounded-3xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-primary-500/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary-500/10 transition-colors" />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3.5 rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-500 dark:text-primary-400 border border-primary-100 dark:border-primary-900/50">
                      <DynamicIcon name={course.icon} size={28} />
                    </div>
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                      {course.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 leading-snug">
                    {course.name}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed flex-grow">
                    {course.description}
                  </p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
