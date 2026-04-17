import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ExternalLink, Code2, ShieldCheck, Globe, Zap, Languages, Github } from 'lucide-react';

const Portfolio = () => {
  const [lang, setLang] = useState('en');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const content = {
    en: {
      title: "Mohamed Elkhalfy",
      role: "Freelance Developer",
      tagline: "ESTABLISHED 2022",
      bio: "A veteran of the modern web with over four years of experience architecting high-performance digital environments. Specializing in responsive systems and clean, scalable code.",
      work: "Selected Works",
      stats: ["4+ Years", "Bilingual", "Available", "Egypt"],
      projects: [
        {
          title: "AlamCraft Ecosystem",
          desc: "A comprehensive digital hub for a community server, featuring bilingual support and optimized UI/UX components.",
          tags: ["React", "i18next", "Optimization"]
        },
        {
          title: "Astralis Platform",
          desc: "A sleek, high-conversion landing page designed with advanced CSS architecture and smooth interactivity.",
          tags: ["Tailwind", "Responsive", "JS"]
        }
      ]
    },
    ar: {
      title: "محمد الخليفي",
      role: "مطور مستقل",
      tagline: "تأسس في ٢٠٢٢",
      bio: "خبير في الويب الحديث مع أكثر من أربع سنوات من الخبرة في بناء البيئات الرقمية عالية الأداء. متخصص في الأنظمة الاستجابية والكود النظيف والقابل للتوسع.",
      work: "أعمال مختارة",
      stats: ["+٤ سنوات", "ثنائي اللغة", "متاح", "مصر"],
      projects: [
        {
          title: "نظام عالم كرافت",
          desc: "مركز رقمي شامل لخادم مجتمعي، يتميز بدعم ثنائي اللغة ومكونات واجهة مستخدم محسنة.",
          tags: ["React", "i18next", "Optimization"]
        },
        {
          title: "منصة أستراليس",
          desc: "صفحة هبوط أنيقة وعالية التحويل مصممة بمعمارية CSS متقدمة وتفاعل سلس.",
          tags: ["Tailwind", "Responsive", "JS"]
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <div 
      className={`min-h-screen bg-[#050505] text-[#e5e7eb] selection:bg-cyan-500/30 font-sans antialiased overflow-x-hidden`}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-cyan-500 z-50 origin-[0%]" style={{ scaleX }} />

      {/* Background Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] inset-inline-start-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] inset-inline-end-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      {/* Navigation / Language Toggle */}
      <nav className="fixed top-6 inset-inline-end-6 z-40">
        <button 
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-full hover:bg-white/10 transition-all text-sm font-medium"
        >
          <Languages size={16} className="text-cyan-400" />
          {lang === 'en' ? 'العربية' : 'English'}
        </button>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        
        {/* HERO SECTION */}
        <section className="flex flex-col lg:flex-row items-center gap-16 mb-40 mt-12">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-[2.5rem] overflow-hidden border border-white/10 transition-all duration-700 group-hover:border-cyan-500/50">
              <img 
                src="/your-photo.jpg" 
                alt={t.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className={`absolute -bottom-4 ${lang === 'en' ? '-right-4' : '-left-4'} bg-cyan-500 text-black px-6 py-2 rounded-full font-bold text-xs tracking-widest uppercase`}>
              {t.role}
            </div>
          </motion.div>

          <div className="flex-1 text-center lg:text-start">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-cyan-500 font-mono tracking-[0.3em] mb-4 text-sm">{t.tagline}</motion.p>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-r from-white via-gray-300 to-gray-600 bg-clip-text text-transparent leading-[0.9]"
            >
              {t.title}
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-400 max-w-xl leading-relaxed mx-auto lg:mx-0"
            >
              {t.bio}
            </motion.p>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="mb-40">
          <div className="flex items-center gap-4 mb-16">
            <h3 className="text-3xl font-bold">{t.work}</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.projects.map((project, index) => (
              <motion.a
                key={index}
                href={index === 0 ? "https://alamcraft.github.io" : "https://mmelkhalfy.github.io/astralis/"}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -10 }}
                className="group p-10 rounded-[2rem] bg-white/[0.03] border border-white/5 backdrop-blur-sm transition-all hover:bg-white/[0.06] hover:border-cyan-500/30"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-500 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                    <Globe size={24} />
                  </div>
                  <ExternalLink size={20} className="text-gray-600 group-hover:text-cyan-400 transition-colors" />
                </div>
                <h4 className="text-2xl font-bold mb-4">{project.title}</h4>
                <p className="text-gray-400 leading-relaxed mb-8 text-lg">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-[0.2em] border border-white/10 px-4 py-1.5 rounded-full text-gray-500 font-bold bg-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* STATS BENTO */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <Zap size={20} />, label: lang === 'en' ? "Exp." : "الخبرة", val: t.stats[0] },
            { icon: <Code2 size={20} />, label: lang === 'en' ? "Stack" : "اللغات", val: t.stats[1] },
            { icon: <ShieldCheck size={20} />, label: lang === 'en' ? "Status" : "الحالة", val: t.stats[2] },
            { icon: <Github size={20} />, label: lang === 'en' ? "Source" : "المصدر", val: "Open" },
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02 }}
              className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center text-center hover:border-white/20 transition-colors"
            >
              <div className="text-cyan-500 mb-4 p-3 bg-cyan-500/5 rounded-xl">{stat.icon}</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-bold">{stat.label}</div>
              <div className="text-xl font-bold tracking-tight">{stat.val}</div>
            </motion.div>
          ))}
        </section>

      </main>

      <footer className="py-20 border-t border-white/5 text-center">
        <p className="text-gray-600 text-sm tracking-widest uppercase">
          © {new Date().getFullYear()} {t.title} — {t.role}
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;