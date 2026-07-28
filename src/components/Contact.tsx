import { useTranslation } from 'react-i18next';
import { SectionReveal } from './SectionReveal';
import { Mail, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6 md:px-12">
        <SectionReveal direction="up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            {t('contact.title')}
            <div className="w-20 h-1.5 bg-gradient-to-r from-primary-500 to-primary-300 mx-auto mt-4 rounded-full" />
          </h2>
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 max-w-5xl mx-auto">
          <SectionReveal direction="right">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-white leading-tight">Let's discuss something <span className="text-primary-500">cool</span> together</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-10 leading-relaxed text-lg">
                I'm always open to discussing research collaborations, teaching opportunities, or just having a chat about technology.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-5 group">
                  <div className="p-4 bg-primary-50 dark:bg-primary-900/30 text-primary-500 rounded-2xl group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300 shadow-sm border border-primary-100 dark:border-primary-900">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-lg">Email</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Updating...</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-5 group">
                  <div className="p-4 bg-primary-50 dark:bg-primary-900/30 text-primary-500 rounded-2xl group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300 shadow-sm border border-primary-100 dark:border-primary-900">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-lg">Location</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Can Tho, Vietnam</p>
                  </div>
                </div>
              </div>

              {/* Placeholder for QR Code */}
              <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 flex flex-col items-center max-w-[220px] shadow-sm">
                <div className="w-32 h-32 bg-white dark:bg-gray-900 rounded-xl mb-4 flex items-center justify-center border border-gray-100 dark:border-gray-700 shadow-inner">
                  <span className="text-gray-400 font-medium">QR Code</span>
                </div>
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Scan to connect</p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal direction="left">
            <form className="space-y-6 bg-white dark:bg-gray-800 p-8 md:p-10 rounded-[2rem] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1">
                  {t('contact.name')}
                </label>
                <input 
                  type="text" 
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 border-2 border-transparent focus:border-primary-500 focus:bg-white dark:focus:bg-gray-900 outline-none transition-all dark:text-white font-medium"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1">
                  {t('contact.email')}
                </label>
                <input 
                  type="email" 
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 border-2 border-transparent focus:border-primary-500 focus:bg-white dark:focus:bg-gray-900 outline-none transition-all dark:text-white font-medium"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1">
                  {t('contact.message')}
                </label>
                <textarea 
                  rows={5}
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 border-2 border-transparent focus:border-primary-500 focus:bg-white dark:focus:bg-gray-900 outline-none transition-all resize-none dark:text-white font-medium"
                  placeholder="How can I help you?"
                />
              </div>
              <button 
                type="button"
                className="w-full py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all hover:-translate-y-1 active:scale-95 shadow-lg shadow-primary-500/30 text-lg"
              >
                {t('contact.send')} <Send size={20} />
              </button>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
