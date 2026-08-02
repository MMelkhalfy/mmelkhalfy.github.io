const translations = {
  en: {
    "name": "Mohamed Mohamed",
    "nav-home": "Home",
    "nav-works": "My Works",
    "nav-contact": "Contact",
    "hero-title": "Designing Digital <br class='hidden sm:block'> Experiences",
    "hero-desc": "I am a frontend developer focused on crafting sleek, functional websites, custom web layouts, and interactive applications.",
    "btn-works": "View Projects",
    "btn-contact": "Contact Me",
    "works-title": "Selected Works",
    "works-subtitle": "A showcase of custom platforms, web portals, and system architectures built recently.",
    "p1-title": "Fire Craft Server Portal",
    "p1-desc": "A complete front-end codebase redesign featuring a customized layout asset framework, smooth-scrolling mechanics, and optimized UI architecture for a multiplayer community ecosystem.",
    "p2-title": "Astralis SMP Platform",
    "p2-desc": "Front-end web architecture built to manage, display, and coordinate systems for a dedicated custom multiplayer SMP project network.",
    "launch-link": "Launch Portal &rarr;",
    "live-link": "View Live Site &rarr;",
    "contact-title": "Get In Touch",
    "contact-desc": "Have a server frontend project in mind or want to collaborate on clean layout engineering? Let's connect.",
    "contact-btn": "Say Hello",
    "footer-built": "Built with pure HTML & Tailwind CSS"
  },
  ar: {
    "name": "محمد محمد",
    "nav-home": "الرئيسية",
    "nav-works": "أعمالي",
    "nav-contact": "تواصل معي",
    "hero-title": "تصميم وتطوير <br class='hidden sm:block'> التجارب الرقمية",
    "hero-desc": "أنا مطور واجهات أمامية متخصص في تصميم مواقع ويب أنيقة وعملية، وتنسيقات مخصصة، وتطبيقات تفاعلية.",
    "btn-works": "عرض المشاريع",
    "btn-contact": "تواصل معي",
    "works-title": "أعمال مختارة",
    "works-subtitle": "استعراض للمنصات المخصصة، بوابات الويب، وهندسة الأنظمة التي تم بناؤها مؤخراً.",
    "p1-title": "بوابة خادم Fire Craft",
    "p1-desc": "إعادة تصميم كاملة للواجهة الأمامية تتضمن إطار عمل مخصص للأصول، وآليات تمرير سلسة، وبنية واجهة مستخدم محسنة لنظام مجتمع الألعاب متعدد اللاعبين.",
    "p2-title": "منصة Astralis SMP",
    "p2-desc": "بنية ويب للواجهة الأمامية تم بناؤها لإدارة وعرض وتنسيق الأنظمة لشبكة مشاريع SMP مخصصة ومتعددة اللاعبين.",
    "launch-link": "إطلاق البوابة &larr;",
    "live-link": "عرض الموقع الحي &larr;",
    "contact-title": "تواصل معي",
    "contact-desc": "هل لديك مشروع واجهة أمامية لخادم في ذهنك أو تريد التعاون في هندسة تنسيقات نظيفة؟ دعنا نتواصل.",
    "contact-btn": "قل مرحباً",
    "footer-built": "بنيت باستخدام HTML خالص و Tailwind CSS"
  }
};

let currentLang = 'en';

function setupTranslation() {
  const langToggleBtn = document.getElementById('lang-toggle');

  if (!langToggleBtn) {
    console.warn("Could not find '#lang-toggle' yet. Retrying in 100ms...");
    setTimeout(setupTranslation, 100); 
    return;
  }

  console.log("Button hooked up successfully!");
  
  langToggleBtn.onclick = () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    langToggleBtn.textContent = currentLang === 'en' ? 'العربية' : 'English';
    
    if (currentLang === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
      document.documentElement.lang = 'en';
    }
    
    document.querySelectorAll('[data-translate]').forEach(element => {
      const translationKey = element.getAttribute('data-translate');
      if (translations[currentLang][translationKey]) {
        element.innerHTML = translations[currentLang][translationKey];
      }
    });
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupTranslation);
} else {
  setupTranslation();
}