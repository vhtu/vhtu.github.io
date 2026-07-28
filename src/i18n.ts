import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// English translations
const resources = {
  en: {
    translation: {
      "nav": {
        "about": "About",
        "teaching": "Teaching",
        "research": "Research",
        "statistics": "Statistics",
        "contact": "Contact"
      },
      "hero": {
        "greeting": "Hi, I am",
        "role": "Lecturer | Researcher | PhD Candidate",
        "description": "I am a lecturer and researcher in Information Technology with over 13 years of teaching experience. Currently working at FPT University Can Tho Campus and pursuing a PhD in Information Systems.",
        "download_cv": "Download CV",
        "view_pubs": "View Publications",
        "contact_me": "Contact Me"
      },
      "about": {
        "title": "About Me",
        "education": "Education",
        "experience": "Work Experience"
      },
      "teaching": {
        "title": "Teaching"
      },
      "research": {
        "title": "Research",
        "interests": "Research Interests",
        "publications": "Publications",
        "view_pub": "View Publication"
      },
      "stats": {
        "title": "Statistics",
        "experience": "Years of Experience",
        "courses": "Courses Taught",
        "publications": "Publications",
        "citations": "Citations",
        "hindex": "h-index"
      },
      "contact": {
        "title": "Contact",
        "name": "Your Name",
        "email": "Your Email",
        "message": "Your Message",
        "send": "Send Message"
      }
    }
  },
  vi: {
    translation: {
      "nav": {
        "about": "Giới thiệu",
        "teaching": "Giảng dạy",
        "research": "Nghiên cứu",
        "statistics": "Thống kê",
        "contact": "Liên hệ"
      },
      "hero": {
        "greeting": "Xin chào, tôi là",
        "role": "Giảng viên | Nhà nghiên cứu | Nghiên cứu sinh",
        "description": "Tôi là giảng viên và nhà nghiên cứu trong lĩnh vực Công nghệ thông tin với hơn 13 năm kinh nghiệm giảng dạy. Hiện đang công tác tại Đại học FPT Cần Thơ và theo học chương trình nghiên cứu sinh ngành Hệ thống thông tin.",
        "download_cv": "Tải CV",
        "view_pubs": "Xem công bố",
        "contact_me": "Liên hệ tôi"
      },
      "about": {
        "title": "Giới thiệu",
        "education": "Học vấn",
        "experience": "Kinh nghiệm làm việc"
      },
      "teaching": {
        "title": "Giảng dạy"
      },
      "research": {
        "title": "Nghiên cứu",
        "interests": "Hướng nghiên cứu quan tâm",
        "publications": "Công bố khoa học",
        "view_pub": "Xem bài báo"
      },
      "stats": {
        "title": "Thống kê",
        "experience": "Năm kinh nghiệm",
        "courses": "Môn học đã dạy",
        "publications": "Bài báo khoa học",
        "citations": "Lượt trích dẫn",
        "hindex": "h-index"
      },
      "contact": {
        "title": "Liên hệ",
        "name": "Tên của bạn",
        "email": "Email của bạn",
        "message": "Tin nhắn",
        "send": "Gửi tin nhắn"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "vi", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
