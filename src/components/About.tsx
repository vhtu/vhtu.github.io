import { useTranslation } from 'react-i18next';
import { SectionReveal } from './SectionReveal';
import timelineData from '../data/timeline.json';
import { GraduationCap, Briefcase } from 'lucide-react';

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 bg-gray-50/50 dark:bg-gray-800/20">
      <div className="container mx-auto px-6 md:px-12">
        <SectionReveal direction="up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            {t('about.title')}
            <div className="w-20 h-1.5 bg-gradient-to-r from-primary-500 to-primary-300 mx-auto mt-4 rounded-full" />
          </h2>
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Education Timeline */}
          <div>
            <SectionReveal direction="right">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-white dark:bg-gray-800 rounded-xl text-primary-500 shadow-sm border border-gray-100 dark:border-gray-700">
                  <GraduationCap size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{t('about.education')}</h3>
              </div>
            </SectionReveal>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[1.125rem] before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary-500/20 before:via-gray-200 dark:before:via-gray-700 before:to-transparent">
              {timelineData.education.map((item, index) => (
                <SectionReveal key={item.id} direction="up" delay={index * 0.15} className="relative pl-12">
                  <div className="absolute left-0 top-1.5 flex items-center justify-center w-9 h-9 rounded-full border-4 border-white dark:border-gray-900 bg-primary-500 shadow-md">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>
                  <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                    <span className="inline-block px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-semibold rounded-full mb-3">
                      {item.year} • {item.status}
                    </span>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug">
                      {item.degree}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 font-medium">{item.institution}</p>
                    {item.major && <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Major: {item.major}</p>}
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Experience Timeline */}
          <div>
            <SectionReveal direction="left">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-white dark:bg-gray-800 rounded-xl text-primary-500 shadow-sm border border-gray-100 dark:border-gray-700">
                  <Briefcase size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{t('about.experience')}</h3>
              </div>
            </SectionReveal>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[1.125rem] before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary-500/20 before:via-gray-200 dark:before:via-gray-700 before:to-transparent">
              {timelineData.experience.map((item, index) => (
                <SectionReveal key={item.id} direction="up" delay={index * 0.15} className="relative pl-12">
                  <div className="absolute left-0 top-1.5 flex items-center justify-center w-9 h-9 rounded-full border-4 border-white dark:border-gray-900 bg-primary-500 shadow-md">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>
                  <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                    <span className="inline-block px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-semibold rounded-full mb-3">
                      {item.period}
                    </span>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug">
                      {item.position}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">{item.department}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">{item.institution}</p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
