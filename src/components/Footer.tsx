import { FileCode2, UserSquare2, BookOpen, GraduationCap, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-950 text-gray-400 py-16 border-t border-gray-900 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-center md:text-left">
            <a href="#" className="text-3xl font-extrabold text-white tracking-tighter mb-2 block">
              VHT<span className="text-primary-500">.</span>
            </a>
            <p className="text-gray-500 font-medium max-w-sm">
              Empowering the future through education and research in Information Technology.
            </p>
          </div>

          <div className="flex gap-4">
            <a href="https://scholar.google.com/citations?user=zfPRwAoAAAAJ&hl=vi" target="_blank" rel="noopener noreferrer" className="p-3.5 bg-gray-900 hover:bg-primary-500 text-gray-400 hover:text-white rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/20" title="Google Scholar">
              <GraduationCap size={22} />
            </a>
            <a href="https://www.researchgate.net/profile/Hoang-Tu-Vo?ev=prf_overview" target="_blank" rel="noopener noreferrer" className="p-3.5 bg-gray-900 hover:bg-primary-500 text-gray-400 hover:text-white rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/20" title="ResearchGate">
              <BookOpen size={22} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="p-3.5 bg-gray-900 hover:bg-primary-500 text-gray-400 hover:text-white rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/20" title="GitHub (Coming Soon)">
              <FileCode2 size={22} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="p-3.5 bg-gray-900 hover:bg-primary-500 text-gray-400 hover:text-white rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/20" title="LinkedIn (Coming Soon)">
              <UserSquare2 size={22} />
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-medium">
            © {new Date().getFullYear()} Võ Hoàng Tú. All Rights Reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors group"
          >
            Back to top
            <div className="p-2 bg-gray-900 rounded-full group-hover:bg-primary-500 transition-colors">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
