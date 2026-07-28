import { SectionReveal } from './SectionReveal';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    { name: "Student A", role: "Undergraduate", content: "Great lecturer, always inspiring us to learn more." },
    { name: "Dr. B", role: "Colleague", content: "A dedicated researcher and a wonderful team player." },
    { name: "Prof. C", role: "Collaborator", content: "His work in Computer Vision is highly impactful." },
  ];

  return (
    <section className="py-24 bg-gray-50/50 dark:bg-gray-800/20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <SectionReveal direction="up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            Testimonials
            <div className="w-20 h-1.5 bg-gradient-to-r from-primary-500 to-primary-300 mx-auto mt-4 rounded-full" />
          </h2>
        </SectionReveal>
        
        <div className="flex gap-6 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory hide-scrollbar">
          {testimonials.map((t, i) => (
            <div key={i} className="min-w-[320px] md:min-w-[400px] snap-center shrink-0">
              <SectionReveal direction="up" delay={i * 0.1} className="h-full">
                <div className="p-8 rounded-3xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-shadow h-full flex flex-col relative">
                  <div className="absolute top-0 right-0 p-4 opacity-5 text-primary-500">
                    <Quote size={80} />
                  </div>
                  <Quote size={32} className="text-primary-400 dark:text-primary-500 mb-6 relative z-10" />
                  <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed italic mb-8 flex-grow relative z-10">"{t.content}"</p>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-lg">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">{t.name}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{t.role}</p>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
