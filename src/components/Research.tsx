import { useTranslation } from 'react-i18next';
import { SectionReveal } from './SectionReveal';
import publications from '../data/publications.json';
import { BookOpen, ExternalLink, Quote } from 'lucide-react';

export default function Research() {
  const { t } = useTranslation();

  return (
    <section id="research" className="py-24 bg-gray-50/50 dark:bg-gray-800/20">
      <div className="container mx-auto px-6 md:px-12">
        <SectionReveal direction="up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            {t('research.title')}
            <div className="w-20 h-1.5 bg-gradient-to-r from-primary-500 to-primary-300 mx-auto mt-4 rounded-full" />
          </h2>
        </SectionReveal>

        <div className="max-w-4xl mx-auto space-y-6">
          {publications.map((pub, index) => (
            <SectionReveal key={pub.id} direction="up" delay={index * 0.1}>
              <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all group relative overflow-hidden flex flex-col md:flex-row gap-6 items-start md:items-center hover:-translate-y-1">
                <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-500 shrink-0">
                  <BookOpen size={32} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-300">
                      {pub.year}
                    </span>
                    <span className="text-sm font-medium text-primary-500 flex items-center gap-1">
                      <Quote size={14} /> {pub.citations} Citations
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">
                    {pub.venue}
                  </p>
                </div>
                
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gray-50 hover:bg-primary-50 dark:bg-gray-700 dark:hover:bg-primary-900/30 text-gray-700 dark:text-gray-200 hover:text-primary-600 transition-colors shrink-0 font-medium border border-gray-200 dark:border-gray-600 hover:border-primary-200 dark:hover:border-primary-800 whitespace-nowrap"
                >
                  {t('research.view_pub')} <ExternalLink size={18} />
                </a>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
