// --- Theme Toggle ---
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

// Check saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  body.classList.add('dark');
  icon.classList.replace('fa-moon', 'fa-sun');
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  if (body.classList.contains('dark')) {
    icon.classList.replace('fa-moon', 'fa-sun');
    localStorage.setItem('theme', 'dark');
  } else {
    icon.classList.replace('fa-sun', 'fa-moon');
    localStorage.setItem('theme', 'light');
  }
});

// --- Mobile Menu ---
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');

mobileBtn.addEventListener('click', () => {
  mobileNav.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('active');
  });
});

// --- Header Scroll Effect ---
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// --- Typewriter Effect ---
const words = ["Computer Vision", "Information Systems", "Artificial Intelligence", "Software Engineering"];
let i = 0;
let timer;
let isDeleting = false;
let textIndex = 0;
const typewriterText = document.getElementById('typewriter-text');

function type() {
  const currentWord = words[i];
  if (isDeleting) {
    typewriterText.textContent = currentWord.substring(0, textIndex - 1);
    textIndex--;
  } else {
    typewriterText.textContent = currentWord.substring(0, textIndex + 1);
    textIndex++;
  }

  let typingSpeed = 100;
  if (isDeleting) typingSpeed /= 2;

  if (!isDeleting && textIndex === currentWord.length) {
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && textIndex === 0) {
    isDeleting = false;
    i = (i + 1) % words.length;
    typingSpeed = 500;
  }
  
  setTimeout(type, typingSpeed);
}
type();

// --- Scroll Reveal Animation ---
const revealOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('active');
    
    // If it's the stats section, animate the counters
    if (entry.target.classList.contains('stat-item')) {
      animateCounters(entry.target);
    }
    
    observer.unobserve(entry.target);
  });
}, revealOptions);

function observeReveals() {
  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach(el => revealObserver.observe(el));
}
observeReveals();

// Counter Animation helper
function animateCounters(el) {
  const valueEl = el.querySelector('.stat-value-num');
  if (!valueEl || valueEl.classList.contains('animated')) return;
  valueEl.classList.add('animated');
  
  const target = parseInt(valueEl.getAttribute('data-target'));
  const duration = 2000; // 2s
  const step = target / (duration / 16); // 60fps
  let current = 0;
  
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      valueEl.textContent = target;
      clearInterval(timer);
    } else {
      valueEl.textContent = Math.floor(current);
    }
  }, 16);
}

// --- JSON Data Embedded ---
const DB = {
  timeline: {
    "education": [
      {
        "id": 3,
        "degree": "PhD Candidate in Information Systems",
        "institution": "University / Institute",
        "year": "2025 - Present",
        "status": "In Progress"
      },
      {
        "id": 2,
        "degree": "Master of Information Systems",
        "institution": "Can Tho University",
        "year": "2014",
        "status": "Completed"
      },
      {
        "id": 1,
        "degree": "Bachelor of Computer Science",
        "institution": "Can Tho University",
        "major": "Computer Science",
        "year": "2011",
        "status": "Completed"
      }
    ],
    "experience": [
      {
        "id": 2,
        "position": "Lecturer",
        "department": "Faculty of Information Technology",
        "institution": "FPT University Can Tho Campus",
        "period": "September 2022 – Present"
      },
      {
        "id": 1,
        "position": "Lecturer",
        "department": "Faculty of Information and Communication Technology",
        "institution": "Can Tho Economic - Technical College",
        "period": "October 2012 – August 2022"
      }
    ]
  },
  teaching: [
    {
      "id": 1,
      "name": "Computer Vision",
      "description": "Introduction to image processing, feature extraction, and deep learning models for vision.",
      "category": "AI",
      "icon": "Eye"
    },
    {
      "id": 2,
      "name": "Java Web Application Development",
      "description": "Building robust web applications using Java Enterprise technologies.",
      "category": "Software Engineering",
      "icon": "Code"
    },
    {
      "id": 3,
      "name": "Hibernate and Spring Framework",
      "description": "Advanced enterprise application development with Spring Boot and Hibernate ORM.",
      "category": "Software Engineering",
      "icon": "Layers"
    },
    {
      "id": 4,
      "name": "Object-Oriented Programming",
      "description": "Core concepts of OOP including inheritance, polymorphism, encapsulation, and abstraction.",
      "category": "Programming",
      "icon": "Box"
    },
    {
      "id": 5,
      "name": "Data Structures and Algorithms",
      "description": "Fundamental data structures and algorithm analysis techniques.",
      "category": "Computer Science",
      "icon": "Database"
    },
    {
      "id": 6,
      "name": "Programming Fundamentals",
      "description": "Introduction to programming concepts and logic building.",
      "category": "Programming",
      "icon": "Terminal"
    },
    {
      "id": 7,
      "name": "Introduction to Computer Science",
      "description": "Overview of computer systems, networks, and basic computation theory.",
      "category": "Computer Science",
      "icon": "Cpu"
    },
    {
      "id": 8,
      "name": "Computer Organization and Architecture",
      "description": "Inner workings of computer systems, memory hierarchy, and CPU design.",
      "category": "Computer Science",
      "icon": "Server"
    },
    {
      "id": 9,
      "name": "Software Requirement",
      "description": "Eliciting, analyzing, and documenting software requirements.",
      "category": "Software Engineering",
      "icon": "FileText"
    },
    {
      "id": 10,
      "name": "Software Architecture and Design",
      "description": "Designing scalable, maintainable software architectures and design patterns.",
      "category": "Software Engineering",
      "icon": "PenTool"
    },
    {
      "id": 11,
      "name": "OOP with Java Lab",
      "description": "Practical sessions on implementing Object-Oriented principles using Java.",
      "category": "Programming",
      "icon": "Monitor"
    }
  ],
  publications: [
    {
      "id": 1,
      "title": "A Survey on Computer Vision Techniques for Traffic Sign Recognition",
      "year": 2024,
      "venue": "IEEE Access",
      "citations": 45,
      "link": "#"
    },
    {
      "id": 2,
      "title": "Machine Learning Approaches in Educational Technology: A Systematic Review",
      "year": 2023,
      "venue": "Journal of Educational Computing Research",
      "citations": 32,
      "link": "#"
    },
    {
      "id": 3,
      "title": "Applying Deep Learning for Anomaly Detection in Information Systems",
      "year": 2022,
      "venue": "International Conference on Information Systems",
      "citations": 28,
      "link": "#"
    },
    {
      "id": 4,
      "title": "Software Architecture Patterns for Scalable AI Applications",
      "year": 2021,
      "venue": "Software Engineering Journal",
      "citations": 56,
      "link": "#"
    }
  ],
  stats: {
    "experience_years": 13,
    "courses_taught": 15,
    "publications": 20,
    "citations": 150,
    "h_index": 5
  }
};

// --- Render Embedded Data ---
function loadData() {
  try {
    // Timeline
    const timeline = DB.timeline;
    const eduHtml = timeline.education.map(item => `
      <div class="timeline-item reveal">
        <span class="timeline-badge">${item.year} • ${item.status}</span>
        <h4>${item.degree}</h4>
        <p>${item.institution}</p>
        ${item.major ? `<p style="font-size: 0.85rem; margin-top: 0.5rem; opacity: 0.8">Major: ${item.major}</p>` : ''}
      </div>
    `).join('');
    document.getElementById('education-timeline').innerHTML = eduHtml;
    
    const expHtml = timeline.experience.map(item => `
      <div class="timeline-item reveal">
        <span class="timeline-badge">${item.period}</span>
        <h4>${item.position}</h4>
        <p><strong>${item.department}</strong></p>
        <p>${item.institution}</p>
      </div>
    `).join('');
    document.getElementById('experience-timeline').innerHTML = expHtml;

    // Teaching
    const teaching = DB.teaching;
    const iconMap = {
      'Eye': 'fa-eye', 'Code': 'fa-code', 'Layers': 'fa-layer-group', 'Box': 'fa-box',
      'Database': 'fa-database', 'Terminal': 'fa-terminal', 'Cpu': 'fa-microchip',
      'Server': 'fa-server', 'FileText': 'fa-file-alt', 'PenTool': 'fa-pen-nib', 'Monitor': 'fa-desktop'
    };
    
    const teachingHtml = teaching.map(course => `
      <div class="teaching-card reveal">
        <div class="teaching-card-header">
          <div class="teaching-icon"><i class="fas ${iconMap[course.icon] || 'fa-book'}"></i></div>
          <span class="teaching-badge">${course.category}</span>
        </div>
        <h3>${course.name}</h3>
        <p>${course.description}</p>
      </div>
    `).join('');
    document.getElementById('teaching-grid').innerHTML = teachingHtml;

    // Publications
    const pubs = DB.publications;
    const pubsHtml = pubs.map(pub => `
      <div class="research-card reveal">
        <div class="research-icon"><i class="fas fa-book-open"></i></div>
        <div class="research-content">
          <div class="research-meta">
            <span class="research-year">${pub.year}</span>
            <span class="research-citations"><i class="fas fa-quote-right"></i> ${pub.citations} Citations</span>
          </div>
          <h3 class="research-title">${pub.title}</h3>
          <p class="research-venue">${pub.venue}</p>
        </div>
        <a href="${pub.link}" target="_blank" class="btn btn-outline research-link"><span data-i18n="research.view_pub">View</span> <i class="fas fa-external-link-alt"></i></a>
      </div>
    `).join('');
    document.getElementById('research-list').innerHTML = pubsHtml;

    // Stats
    const stats = DB.stats;
    const statsHtml = `
      <div class="stat-item reveal">
        <div class="stat-icon"><i class="fas fa-calendar-alt"></i></div>
        <div class="stat-value"><span class="stat-value-num" data-target="${stats.experience_years}">0</span>+</div>
        <div class="stat-label" data-i18n="stats.experience">Năm kinh nghiệm</div>
      </div>
      <div class="stat-item reveal">
        <div class="stat-icon"><i class="fas fa-users"></i></div>
        <div class="stat-value"><span class="stat-value-num" data-target="${stats.courses_taught}">0</span>+</div>
        <div class="stat-label" data-i18n="stats.courses">Môn học</div>
      </div>
      <div class="stat-item reveal">
        <div class="stat-icon"><i class="fas fa-book"></i></div>
        <div class="stat-value"><span class="stat-value-num" data-target="${stats.publications}">0</span></div>
        <div class="stat-label" data-i18n="stats.publications">Bài báo</div>
      </div>
      <div class="stat-item reveal">
        <div class="stat-icon"><i class="fas fa-quote-right"></i></div>
        <div class="stat-value"><span class="stat-value-num" data-target="${stats.citations}">0</span>+</div>
        <div class="stat-label" data-i18n="stats.citations">Trích dẫn</div>
      </div>
      <div class="stat-item reveal">
        <div class="stat-icon"><i class="fas fa-award"></i></div>
        <div class="stat-value"><span class="stat-value-num" data-target="${stats.h_index}">0</span></div>
        <div class="stat-label" data-i18n="stats.hindex">h-index</div>
      </div>
    `;
    document.getElementById('stats-grid').innerHTML = statsHtml;
    
    // Re-observe new DOM elements for reveal animation
    observeReveals();
    
    // Re-apply translations for dynamically generated content
    applyTranslation();

  } catch (error) {
    console.error("Error rendering data:", error);
  }
}

// --- i18n Translation ---
const dict = {
  vi: {
    "nav.about": "Giới thiệu",
    "nav.teaching": "Giảng dạy",
    "nav.research": "Nghiên cứu",
    "nav.statistics": "Thống kê",
    "nav.contact": "Liên hệ",
    "hero.greeting": "Xin chào, tôi là",
    "hero.description": "Tôi là giảng viên và nhà nghiên cứu trong lĩnh vực Công nghệ thông tin với hơn 13 năm kinh nghiệm giảng dạy. Hiện đang công tác tại Đại học FPT Cần Thơ và theo học chương trình nghiên cứu sinh ngành Hệ thống thông tin.",
    "hero.download_cv": "Tải CV",
    "hero.view_pubs": "Xem công bố",
    "about.title": "Giới thiệu",
    "about.education": "Học vấn",
    "about.experience": "Kinh nghiệm làm việc",
    "teaching.title": "Giảng dạy",
    "research.title": "Nghiên cứu",
    "research.view_pub": "Xem bài báo",
    "stats.experience": "Năm kinh nghiệm",
    "stats.courses": "Môn học đã dạy",
    "stats.publications": "Bài báo khoa học",
    "stats.citations": "Lượt trích dẫn",
    "stats.hindex": "h-index",
    "contact.title": "Liên hệ",
    "contact.name": "Tên của bạn",
    "contact.email": "Email của bạn",
    "contact.message": "Tin nhắn",
    "contact.send": "Gửi tin nhắn"
  },
  en: {
    "nav.about": "About",
    "nav.teaching": "Teaching",
    "nav.research": "Research",
    "nav.statistics": "Statistics",
    "nav.contact": "Contact",
    "hero.greeting": "Hi, I am",
    "hero.description": "I am a lecturer and researcher in Information Technology with over 13 years of teaching experience. Currently working at FPT University Can Tho Campus and pursuing a PhD in Information Systems.",
    "hero.download_cv": "Download CV",
    "hero.view_pubs": "View Publications",
    "about.title": "About Me",
    "about.education": "Education",
    "about.experience": "Work Experience",
    "teaching.title": "Teaching",
    "research.title": "Research",
    "research.view_pub": "View Publication",
    "stats.experience": "Years of Experience",
    "stats.courses": "Courses Taught",
    "stats.publications": "Publications",
    "stats.citations": "Citations",
    "stats.hindex": "h-index",
    "contact.title": "Contact",
    "contact.name": "Your Name",
    "contact.email": "Your Email",
    "contact.message": "Your Message",
    "contact.send": "Send Message"
  }
};

let currentLang = localStorage.getItem('lang') || 'vi';
document.getElementById('current-lang').textContent = currentLang.toUpperCase();

function applyTranslation() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[currentLang][key]) {
      if (el.tagName.toLowerCase() === 'input' || el.tagName.toLowerCase() === 'textarea') {
         el.placeholder = dict[currentLang][key];
      } else {
         el.textContent = dict[currentLang][key];
      }
    }
  });
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  currentLang = currentLang === 'vi' ? 'en' : 'vi';
  localStorage.setItem('lang', currentLang);
  document.getElementById('current-lang').textContent = currentLang.toUpperCase();
  applyTranslation();
});

// Init
document.getElementById('current-year').textContent = new Date().getFullYear();
loadData();
applyTranslation();
