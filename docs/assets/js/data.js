/* ==========================================================================
   ⚙️ فایل پیکربندی سایت — اینجا رو ویرایش کن تا سایتت شخصی بشه
   --------------------------------------------------------------------------
   • displayName / email / descriptionها رو با اطلاعات خودت جایگزین کن
   • پروژه‌های دستی رو در آرایه projects اضافه کن
   • اگر fetchFromGitHub = true باشد، ریپوهای عمومی گیتهاب هم خودکار اضافه می‌شوند
   ========================================================================== */

window.SITE_DATA = {
  // ----- هویت و لینک‌ها -----
  githubUsername: "leilawalz",
  handle: "@leilawalz",
  displayName: { fa: "لیلا", en: "Leila" }, // ← نام خودت رو اینجا بذار
  domain: "leilalz.ir",
  email: "hello@leilalz.ir",               // ← ایمیل واقعی خودت رو بذار

  // ----- ریپوهای عمومی گیتهاب به‌صورت خودکار خوانده شوند؟ -----
  fetchFromGitHub: true,
  excludeRepos: ["leilawalz", "leilawalzzz", "leilaalz"], // ریپوهای خالی/تکراری رو مخفی کن

  // ----- در حال یادگیری -----
  learning: {
    fa: ["HTML & CSS", "JavaScript", "Git & GitHub", "Responsive / RTL", "Algorithms"],
    en: ["HTML & CSS", "JavaScript", "Git & GitHub", "Responsive / RTL", "Algorithms"]
  },

  // ----- گروه‌های مهارت -----
  skills: [
    {
      icon: "🌐",
      title: { fa: "فرانت‌اند", en: "Front-end" },
      items: ["HTML5", "CSS3", "JavaScript", "Flexbox / Grid", "RTL & Accessibility"]
    },
    {
      icon: "🔧",
      title: { fa: "ابزارها و دیپلوی", en: "Tools & Deploy" },
      items: ["Git", "GitHub", "GitHub Pages", "Cloudflare DNS", "VS Code"]
    },
    {
      icon: "🧠",
      title: { fa: "مبانی", en: "Fundamentals" },
      items: ["Problem Solving", "Algorithms", "Data Structures", "Web Fundamentals"]
    }
  ],

  // ----- پروژه‌های معرفی‌شده (دستی) -----
  // برای هر پروژه جدید یک شیء مشابه اضافه کن؛ category یکی از:
  // "web" | "practice" | "tool"
  projects: [
    {
      name: "leilawalz",
      icon: "🏠",
      category: "web",
      title: { fa: "سایت شخصی و پروفایل گیتهاب", en: "Portfolio & GitHub Profile" },
      description: {
        fa: "هم پروفایل گیتهاب و هم سایت شخصی دو زبانه با GitHub Pages و دامنه اختصاصی leilalz.ir.",
        en: "My bilingual GitHub profile and personal portfolio, deployed with GitHub Pages on leilalz.ir."
      },
      tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      repo: "https://github.com/leilawalz/leilawalz",
      demo: "https://leilalz.ir"
    }
  ],

  // ----- لینک‌های ارتباطی -----
  contact: [
    { icon: "💻", label: { fa: "گیتهاب", en: "GitHub" }, url: "https://github.com/leilawalz" },
    { icon: "📫", label: { fa: "ایمیل", en: "Email" }, url: "mailto:EMAIL" }, // EMAIL با مقدار email بالا جایگزین می‌شود
    { icon: "🌐", label: { fa: "وبسایت", en: "Website" }, url: "https://leilalz.ir" }
  ],

  // ----- متن‌های رابط کاربری (دو زبانه) -----
  i18n: {
    fa: {
      pageTitle: "@leilawalz | سایت شخصی",
      metaDescription: "سایت شخصی و نمونه کارهای leilawalz؛ دانشجو و توسعه‌دهنده در مسیر یادگیری وب.",
      navAbout: "درباره",
      navProjects: "پروژه‌ها",
      navSkills: "مهارت‌ها",
      navContact: "ارتباط",
      heroBadge: "در حال یادگیری و ساختن 🎯",
      heroHello: "سلام، من",
      heroSuffix: "هستم 👋",
      heroRole: "دانشجو و توسعه‌دهنده در مسیر یادگیری وب",
      heroDesc: "اینجا پروژه‌های تمرینی، تجربه‌ها و کارهایی رو می‌ذارم که قدم‌به‌قدم یاد می‌گیرم و می‌سازم. هر بازخوردی برام ارزشمنده.",
      btnProjects: "ببین پروژه‌هام رو →",
      btnGithub: "گیتهاب ↗",
      cardRole: "Student & aspiring developer",
      cardStatus: "learning & building ✨",
      cardLocation: "🌍 Internet",
      cardFooter: "متن رو از data.js ویرایش کن",
      eyebrowAbout: "01 / درباره من",
      aboutTitle: "یه معرفی کوتاه",
      aboutP1: "دانشجو هستم و مسیر توسعه وب رو از صفر شروع کردم. به ساخت رابط‌های کاربری تمیز، رسپانسیو و با جزئیات درست علاقه دارم.",
      aboutP2: "هر پروژه برام یه فرصت یادگیریه: از ساخت یه صفحه ساده تا کار با Git، GitHub Pages و دامنه اختصاصی. این متن رو می‌تونی به‌راحتی در docs/assets/js/data.js تغییر بدی.",
      stat1: "همیشه در حال یادگیری",
      stat2: "پروژه‌های تمرینی و عملی",
      stat3: "باز به بازخورد و همکاری",
      eyebrowProjects: "02 / نمونه کارها",
      projectsTitle: "پروژه‌ها",
      projectsSub: "پروژه‌هایی از ریپوهای عمومی گیتهابم به‌علاوه کارهای معرفی‌شده در data.js",
      filterAll: "همه",
      filterWeb: "وب",
      filterPractice: "تمرینی",
      filterTool: "ابزار / کد",
      projectsEmpty: "هنوز پروژه‌ای اضافه نشده؛ به محض ساخت ریپو عمومی اینجا ظاهر میشه.",
      noDescriptionFa: "توضیحی برای این ریپو نوشته نشده است.",
      eyebrowSkills: "03 / مهارت‌ها",
      skillsTitle: "مهارت‌ها و ابزارها",
      eyebrowContact: "04 / ارتباط",
      contactTitle: "باهم حرف بزنیم؟",
      contactDesc: "اگر سؤالی، پیشنهادی یا بازخوردی داری، خوشحال میشم پیام بدی.",
      footerMade: "ساخته شده با GitHub Pages",
      footerTop: "بازگشت به بالا ↑",
      repoLabel: "سورس کد ↗",
      demoLabel: "دمو ↗"
    },
    en: {
      pageTitle: "@leilawalz | Portfolio",
      metaDescription: "Personal portfolio and projects of leilawalz; a student learning web development.",
      navAbout: "About",
      navProjects: "Projects",
      navSkills: "Skills",
      navContact: "Contact",
      heroBadge: "Learning & building 🎯",
      heroHello: "Hi, I'm",
      heroSuffix: "👋",
      heroRole: "Student & aspiring web developer",
      heroDesc: "This is where I share my practice projects, experiments, and everything I build step by step while learning. Any feedback is highly appreciated.",
      btnProjects: "See my projects →",
      btnGithub: "GitHub ↗",
      cardRole: "Student & aspiring developer",
      cardStatus: "learning & building ✨",
      cardLocation: "🌍 Internet",
      cardFooter: "Edit this text in data.js",
      eyebrowAbout: "01 / About me",
      aboutTitle: "A little introduction",
      aboutP1: "I'm a student who started web development from scratch. I enjoy building clean, responsive interfaces with attention to detail.",
      aboutP2: "Every project is a chance to learn: from a simple page to working with Git, GitHub Pages, and a custom domain. You can easily edit this text in docs/assets/js/data.js.",
      stat1: "Always learning",
      stat2: "Practice & real projects",
      stat3: "Open to feedback & collaboration",
      eyebrowProjects: "02 / Selected work",
      projectsTitle: "Projects",
      projectsSub: "Projects from my public GitHub repositories plus the ones listed in data.js",
      filterAll: "All",
      filterWeb: "Web",
      filterPractice: "Practice",
      filterTool: "Code / Tool",
      projectsEmpty: "No projects yet; they'll show up here as soon as you create a public repository.",
      noDescriptionEn: "No description provided for this repository yet.",
      eyebrowSkills: "03 / Skills",
      skillsTitle: "Skills & tools",
      eyebrowContact: "04 / Contact",
      contactTitle: "Let's talk!",
      contactDesc: "If you have a question, suggestion, or feedback, I'd love to hear from you.",
      footerMade: "Built with GitHub Pages",
      footerTop: "Back to top ↑",
      repoLabel: "Source ↗",
      demoLabel: "Live demo ↗"
    }
  }
};
