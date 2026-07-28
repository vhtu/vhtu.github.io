import { useTranslation } from 'react-i18next';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { SectionReveal } from './SectionReveal';
import stats from '../data/stats.json';
import { Calendar, Users, BookOpen, Award, Quote } from 'lucide-react';

export default function Statistics() {
  const { t } = useTranslation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const statItems = [
    { label: t('stats.experience'), value: stats.experience_years, icon: Calendar, suffix: '+' },
    { label: t('stats.courses'), value: stats.courses_taught, icon: Users, suffix: '+' },
    { label: t('stats.publications'), value: stats.publications, icon: BookOpen, suffix: '' },
    { label: t('stats.citations'), value: stats.citations, icon: Quote, suffix: '+' },
    { label: t('stats.hindex'), value: stats.h_index, icon: Award, suffix: '' },
  ];

  return (
    <section id="statistics" className="py-24 bg-primary-600 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-800/60 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
          {statItems.map((item, index) => (
            <SectionReveal key={index} direction="up" delay={index * 0.1}>
              <div className="text-center group p-6 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 text-white mb-6 group-hover:bg-white/20 transition-all group-hover:scale-110 shadow-inner">
                  <item.icon size={32} />
                </div>
                <div className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight drop-shadow-md">
                  {inView ? <CountUp end={item.value} duration={2.5} /> : '0'}
                  {item.suffix}
                </div>
                <p className="text-primary-100 font-semibold text-sm uppercase tracking-widest opacity-90">
                  {item.label}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
