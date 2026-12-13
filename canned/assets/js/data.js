// Sample Minimal Valid Base64 PDF for mock certificate preview
const SAMPLE_CERT_PDF = "data:application/pdf;base64,JVBERi0xLjQKJeLjz9MKMSAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMiAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL1R5cGUgL1BhZ2VzCi9LaWRzIFszIDA clocklCi9Db3VudCAxCj4+CmVuZG9iagozIDAgb2JqCjw8Ci9UeXBlIC9QYWdlCi9QYXJlbnQgMiAwIFIKL01lZGlhQm94IFswIDAgNTk1IDg0Ml0KL0NvbnRlbnRzIDQgMCBSCi9SZXNvdXJjZXMgPDwKL0ZvbnQgPDwKL0YxIDUgMCBSCj4+Cj4+Cj4+CmVuZG9iago0IDAgb2JqCjw8Ci9MZW5ndGggMTg5Cj4+CnN0cmVhbQpCVAovRjEgMjQgVGYKNTAgNzUwIFRkCihTRVJQSUZJQ0FURSBPRiBDT01QTEVUSU9OKSBUagowIC00MCBUZAovRjEgMTYgVGYKKFNyaXBhdHVtIFVuaXZlcnNpdHkgLSBJQ1QgUG9ydGZvbGlvIFZlcmlmaWNhdGlvbikgVGoKMCAtdGhpcnR5IFRkCihTdHVkZW50OiBBcm5vbiBCb29ueWFwb3JuICdBQicpIFRqCjAgLTMwIFRkCihDcmVkZW50aWFsIElEOiBDRVJULVNQVS1JQ1QtMjAyNCkgVGoKRVQKZW5kc3RyZWFtCmVuZG9iago1IDAgb2JqCjw8Ci9UeXBlIC9Gb250Ci9TdWJ0eXBlIC9UeXBlMQovQmFzZUZvbnQgL0hlbHZldGljYS1Cb2xkCj4+CmVuZG9iagp4cmVmCjAgNgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTUgMDAwMDAgbiAKMDAwMDAwMDA2OCAwMDAwMCBuIAowMDAwMDAwMTI1IDAwMDAwIG4gCjAwMDAwMDAyNDQgMDAwMDAgbiAKMDAwMDAwMDQ4NiAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9TaXplIDYKL1Jvb3QgMSAwIFIKPj4Kc3RhcnR4cmVmCjU3NQolJUVPRg==";

const INITIAL_DATA = {
  profile: {
    nickname: "JAY",
    nameTh: "เจตนิพัทธ์ อุตมกูล",
    nameEn: "JATENIPHAT UT-TAMAKUL",
    titleTh: "ปัจจุบัน: นักศึกษาชั้นปีที่ 2 คณะเทคโนโลยีสารสนเทศ",
    titleEn: "Right Now : 2nd Year Student, School of Information Technology",
    universityTh: "มหาวิทยาลัยศรีปทุม (SPU)",
    universityEn: "Sripatum University (SPU)",
    facultyTh: "คณะเทคโนโลยีสารสนเทศ",
    facultyEn: "School of Information Technology",
    majorTh: "สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)",
    majorEn: "Information and Communication Technology (ICT)",
    gpax: "3.69",
    email: "justask-jay@w.evernorth.dev",
    github: "https://github.com/j-nothing-j",
    linkedin: "https://linkedin.com/in/jateniphatutk",
    avatar: "/canned/assets/pic/portrait.webp"
  },
  
  education: {
    degreeTh: "วิทยาศาสตรบัณฑิต (วท.บ.)",
    degreeEn: "Bachelor of Science (B.Sc.)",
    majorTh: "สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)",
    majorEn: "Information and Communication Technology (ICT)",
    institutionTh: "มหาวิทยาลัยศรีปทุม บางเขน (SPU)",
    institutionEn: "Sripatum University, Bangkhen (SPU)",
    facultyTh: "คณะเทคโนโลยีสารสนเทศ",
    facultyEn: "School of Information Technology",
    period: "2025 -> ",
    statusTh: "กำลังศึกษาชั้นปีที่ 2",
    statusEn: "2nd Year Student",
    highlightsTh: [
      "ได้รับทุนการศึกษา 'ทุนเรียนดี (Gifted)' ประจำปีการศึกษา 2569 จนถึงปัจจุบัน",
      "ได้รับการคัดเลือกเป็นผลงาน ดีเด่น บนเวทีแสดงผลงาน SPU:SIT ICT Showcase",
    ],
    highlightsEn: [
      "Awarded the 'Gifted' Academic Excellence Scholarship (2025 – Present)",
      "1st Runner-Up in the SPU Smart Campus Hackathon representing School of IT",
    ],
    coursework: [
      "Web Architecture & Full-Stack Development",
      "Cloud Infrastructure & Serverless Computing",
      "Database Systems & Data Modeling (SQL & NoSQL)",
      "Computer Networks & Cybersecurity Fundamentals",
      "Software Engineering & Agile Methodologies"
    ]
  },

  skills: {
    programming: {
      titleTh: "1. ภาษาโปรแกรม (Programming Languages)",
      titleEn: "1. Programming Languages",
      icon: "code",
      items: [
        { name: "JavaScript (ES6+)"},
        { name: "C++"},
        { name: "Python"},
        { name: "SQL (SQLite/PostgreSQL)"},
        { name: "PHP"},
        { name: "Bash / Shell Scripting"},
      ]
    },
    frontend: {
      titleTh: "2. การพัฒนาหน้าบ้าน (Frontend)",
      titleEn: "2. Frontend Development",
      icon: "layout",
      items: [
        { name: "HTML5"},
        { name: "CSS3"},
        { name: "Tailwind CSS"},
        { name: "React.js"},
        { name: "Next.js"},
        { name: "Vue.js 3"},
        { name: "Web APIs"}
      ]
    },
    backend: {
      titleTh: "3. ระบบหลังบ้านและฐานข้อมูล (Backend & Database)",
      titleEn: "3. Backend & Database",
      icon: "database",
      items: [
        { name: "Node.js & Express"},
        { name: "Django (Python)"},
        { name: "Cloudflare Workers & D1 (Edge)"},
        { name: "RESTful API Design"},
        { name: "PostgreSQL / MySQL"},
        { name: "Cloudflare R2 Object Storage"},
        { name: "Authentication (JWT & OAuth2)"}
      ]
    },
    networking: {
      titleTh: "4. เครือข่ายและโทรคมนาคม (Networking & Telecom)",
      titleEn: "4. Networking & Telecom",
      icon: "network",
      items: [
        { name: "TCP/IP & Subnetting"},
        { name: "Routing & Switching"},
        { name: "VLAN"},
        { name: "Mobile Broadband (LTE/5G)"},
        { name: "OpenWrt"},
        { name: "Wireshark"},
        { name: "Nmap"},
        { name: "MikroTik RouterOS"},
        { name: "Amarture Radio (HAM)"},
        { name: "EMEGENCY Radio Communication (CB/FRS/GMRS)"},
      ]
    },
    iotSecurity: {
      titleTh: "5. IoT และความปลอดภัย (IoT & Security)",
      titleEn: "5. IoT & Security",
      icon: "shield",
      items: [
        { name: "Home Assistant OS"},
        { name: "Zigbee"},
        { name: "Burp Suite"},
        { name: "PGP / GPG"},
      ]
    },
    tools: {
      titleTh: "6. เครื่องมือและการทำงาน (Tools & DevOps)",
      titleEn: "6. Tools & DevOps",
      icon: "tool",
      items: [
        { name: "Git"},
        { name: "GitHub Actions / Pages"},
        { name: "Docker & Podman"},
        { name: "Linux Environment"},
        { name: "Proxmox VE"},
        { name: "VMware vSphere"},
        { name: "Cloudflare Environment"},
        { name: "Postman"},
      ]
    }
  },

  experience: [
    {
      roleTh: "วิศวกรโครงการ (Project Engineer)",
      roleEn: "Project Engineer",
      companyTh: "บริษัท หัวเว่ย เทคโนโลยี่ (ประเทศไทย) จำกัด",
      companyEn: "HUAWEI TECHNOLOGIES (THAILAND) CO.,LTD.",
      typeTh: "เต็มเวลา (Full-time)",
      typeEn: "Full-time",
      periodTh: "ธ.ค. 2024 - ก.ย. 2025",
      periodEn: "Dec 2024 - Sep 2025",
      descriptionTh: "เป็นหนึ่งในทีมวิศวกรรม ภายใน 'โครงการควบรวมและยกระดับโครงข่ายโทรคมนาคม TRUE และ DTAC ประเทศไทย'",
      descriptionEn: "Part of the engineering team in the 'Thailand TRUE/DTAC Consolidation Mobile Broadband Project'.",
      tags: ["Human Support", "Network Engineering", "Project Management", "Telecommunications"]
    },
    {
      roleTh: "ผู้ประสานงานด้านเทคนิคและสนับสนุนระบบ ICT",
      roleEn: "IT Technician Coordinator",
      companyTh: "บริษัท เคซี ซัคเซส เอ็นจิเนียริ่ง จำกัด",
      companyEn: "KC SUCCESS ENGINEERING CO.,LTD.",
      typeTh: "เต็มเวลา (Full-time)",
      typeEn: "Full-time",
      periodTh: "เม.ย. 2024 - ธ.ค. 2024",
      periodEn: "Apr 2024 - Dec 2024",
      descriptionTh: "ดูแลและบำรุงรักษาฮาร์ดแวร์เครือข่าย และเซิร์ฟเวอร์ของบริษัท ให้คำปรึกษาและสนับสนุนด้านเทคนิคแก่ทีมงาน",
      descriptionEn: "Maintained network hardware and servers for the company, providing technical consultation and support to the team.",
      tags: ["Linux", "SQL", "Human Support"]
    },
    {
      roleTh: "อาสาหน่วยแพทย์กู้ชีวิต",
      roleEn: "Volunteer Medical Team",
      companyTh: "มูลนิธิวชิรพยาบาล ในพระอุปถัมภ์ฯ",
      companyEn: "Vajira Hospital Foundation",
      typeTh: "อาสาสมัคร (Volunteer)",
      typeEn: "Volunteer",
      periodTh: "ม.ค. 2026 - ปัจจุบัน",
      periodEn: "Jan 2026 - Present",
      descriptionTh: "เป็นอาสาสมัครในหน่วยแพทย์กู้ชีวิตของมูลนิธิวชิรพยาบาล ให้การช่วยเหลือและสนับสนุนด้านการแพทย์ฉุกเฉินแก่ผู้ป่วยและผู้บาดเจ็บในสถานการณ์ต่าง ๆ",
      descriptionEn: "Volunteer in the emergency medical team of the Vajira Hospital Foundation, providing technical support and information systems to assist emergency patients.",
      tags: ["Volunteer", "Medical Support", "First Aid", "Emergency Response"]
    }
  ],

  projects: [
    {
      id: "proj-1",
      // Word-origin card shown when hovering / holding the name in the title
      nameInfo: {
        term: "Medbay",
        joiner: "+",
        parts: [
          { strong: "Med", faded: "ical", ipa: "/ˈmɛdɪkl/", th: '(เมดิคัล) "การแพทย์" หรือ "เวชกรรม"', en: '"medical": relating to medicine' },
          { strong: "Bay", faded: "", ipa: "/beɪ/", th: '(เบย์) "มุม" หรือ "อ่าวน้ำ"', en: '"bay": a section or compartment' }
        ],
        noteTh: 'รวมกัน = "ห้องพยาบาล" แบบที่ใช้เรียกบนเรือและยานอวกาศ',
        noteEn: 'Together: "medical bay", the sick bay on a ship or starship'
      },
      titleTh: "SPU Medbay : ระบบบริหารจัดการห้องพยาบาลอัจฉริยะ",
      titleEn: "SPU Medbay : Smart Campus Health Center Management System",
      category: "Full-Stack",
      descriptionTh: "เว็บแอปพลิเคชันบริหารจัดการห้องพยาบาลอัจฉริยะ ที่ออกแบบและพัฒนาขึ้นจากความต้องการของผู้ใช้งานจริง มุ่งเน้นการแก้ปัญหาและยกระดับคุณภาพชีวิตในการทำงาน ของบุคลากรทางการแพทย์ เปลี่ยนห้องพยาบาล แบบเดิมให้เป็นห้องพยาบาลอัจฉริยะ อย่างเต็มรูปแบบ",
      descriptionEn: "A smart health center management system designed and developed based on real user needs, focusing on solving problems and enhancing the quality of work life for medical staff, transforming traditional health centers into fully intelligent ones.",
      tags: ["Python", "Django", "PostgreSQL", "Docker", "RESTful API", "Smart Campus", "Wellbeing"],
      image: "https://media1.tenor.com/m/_gfqfXAP08IAAAAC/polish-cow-cow.gif",
      status: "active", // "active" | "completed" | "in-progress" | "prototype" | "paused"
      period: "2025 - Now", // e.g. "2025" or "2024 – 2025"; empty = hidden
      owner: "ศูนย์ให้คำปรึกษาสุขภาวะ กลุ่มงานกิจการนักศึกษา มหาวิทยาลัยศรีปทุม"             // e.g. "SPU ICT Dept." or your name; empty = hidden
    },
    {
      id: "proj-2",
      nameInfo: {
        term: "AEGIS",
        layout: "acronym",
        ipa: "/ˈiːdʒɪs/",
        parts: [
          { strong: "A", faded: "dvanced" },
          { strong: "E", faded: "nvironment" },
          { strong: "", faded: "for" },
          { strong: "G", faded: "uardianship," },
          { strong: "I", faded: "ntelligent" },
          { strong: "S", faded: "ystem" }
        ],
        noteTh: '(อี-จิส) "โล่ของเทพซูส" ในตำนานกรีก หมายถึง "การปกป้องคุ้มครอง"',
        noteEn: 'The shield of Zeus in Greek myth, meaning "protection" or "guardianship"'
      },
      titleTh: "SPU AEGIS : โครงการยกระดับสภาพแวดล้อมอัจฉริยะ เพื่อความปลอดภัยของบุคลากรและนักศึกษามหาวิทยาลัยศรีปทุม",
      titleEn: "SPU AEGIS : Advanced Environment for Guardianship, Intelligent System",
      category: "AIOT",
      descriptionTh: "AEGIS : \"Advanced Environment for Guardianship, Intelligent System\" ระบบต้นแบบสำหรับบริหารจัดการอุปกรณ์อัจฉริยะ เพื่อสนับสนุนด้านความปลอดภัยและการดูแลบุคลากรและนักศึกษาภายในมหาวิทยาลัยศรีปทุม",
      descriptionEn: "A prototype system for managing smart devices to support safety and care for staff and students within SPU.",
      tags: ["Linux", "IOT", "Zigbee", "Home Assistant OS", "Emergency Response", "Smart Campus", "Wellbeing"],
      image: "https://media.tenor.com/x9efZijA7aYAAAAM/fsh-spin.gif",
      status: "active",
      period: "2026 - Now",
      owner: "กลุ่มงานกิจการนักศึกษา มหาวิทยาลัยศรีปทุม"
    }
  ],

  certifications: [
    {
      id: "cert-1",
      titleTh: "Cloudflare Certified Associate: Serverless & Edge Computing",
      titleEn: "Cloudflare Certified Associate: Serverless & Edge Computing",
      issuer: "Cloudflare Academy",
      dateTh: "พ.ย. 2024",
      dateEn: "Nov 2024",
      credentialId: "CF-CERT-8849201",
      pdfUrl: SAMPLE_CERT_PDF,
      pdfFilename: "Cloudflare_Associate_Certificate.pdf"
    }
  ]
};

// UI Translations Dictionary
const TRANSLATIONS = {
  th: {
    navBrand: "เจตนิพัทธ์ อ.",
    navSub: "JATENIPHAT U.",
    navHome: "ข้อมูลส่วนตัว",
    navEducation: "ประวัติการศึกษา",
    navSkills: "ทักษะความเชี่ยวชาญ",
    navExperience: "ประสบการณ์ทำงาน",
    navProjects: "ผลงานของฉัน",
    navCerts: "การฝึกอบรม & ใบรับรอง",
    navContact: "ติดต่อฉัน",
    projStatusLabel: "สถานะ",
    projOwnerLabel: "เจ้าของโปรเจกต์",
    statusActive: "ใช้งานอยู่",
    statusCompleted: "เสร็จสมบูรณ์",
    statusInProgress: "กำลังพัฒนา",
    statusPrototype: "ต้นแบบ",
    statusPaused: "พักโครงการ",
    navStatus: "พร้อมลุยทุกโอกาสและโปรเจกต์ใหม่ๆ ครับผม",
    themeToggle: "โหมดมืด/สว่าง",
    langToggle: "สลับภาษา",
    statusBadge: "MADE W/ 🧡",

    // Hero
    greeting: "สวัสดีครับ ผมชื่อ:",
    name: "อานนท์ บุญญาพร (AB)",
    roleTag: "วท.บ. เทคโนโลยีสารสนเทศและการสื่อสาร (ICT) ม.ศรีปทุม",
    heroBio: "นักศึกษาชั้นปีที่ 4 คณะเทคโนโลยีสารสนเทศ มหาวิทยาลัยศรีปทุม หลงใหลในการพัฒนา Modern Web Application, ระบบคลาวด์แบบ Serverless และการสร้าง UI/UX สไตล์ Neo-Brutalism ที่มีประสิทธิภาพสูง",
    btnContact: "✉️ ติดต่อ",
    btnResume: "📄 ดาวน์โหลด Resume",
    statGpaxLabel: "เกรดเฉลี่ยสะสม (GPAX)",
    statDegreeLabel: "สาขาวิชา",
    statDegreeVal: "ICT ศรีปทุม",
    statStatusLabel: "สถานะ",
    statStatusVal: "นักศึกษาปี 4",
    statCertLabel: "ใบรับรองมาตรฐาน",

    // Education
    eduTitle: "🎓 ประวัติการศึกษา",
    eduSubtitle: "เส้นทางการศึกษาระดับปริญญาตรี ณ มหาวิทยาลัยศรีปทุม (บางเขน)",
    eduFaculty: "คณะเทคโนโลยีสารสนเทศ",
    eduHighlightsTitle: "ผลงานและกิจกรรมเด่นระหว่างศึกษา:",
    eduCourseworkTitle: "รายวิชาสำคัญที่ผ่านการศึกษา (Key Coursework):",

    // Skills
    skillsTitle: "🛠️ ทักษะความเชี่ยวชาญ (Skills)",
    skillsSubtitle: "จัดกลุ่ม 6 หมวดหมู่เทคโนโลยีและเครื่องมือที่ใช้งานจริง",

    // Experience
    expTitle: "💼 ประสบการณ์ทำงาน (Work Experience)",
    expSubtitle: "ประวัติการฝึกงานและงานพาร์ทไทม์ที่สร้างสรรค์ผลงานจริง",

    // Projects
    projTitle: "📁 ผลงานของฉัน (My Projects)",
    projSubtitle: "ผลงานพัฒนาเว็บแอปพลิเคชันและโปรเจกต์ระดับโปรดักชัน",
    filterAll: "ทั้งหมด",
    filterFullStack: "Full-Stack",
    filterFrontend: "Frontend",
    filterBackend: "Backend",
    btnDemo: "🌐 ดูเว็บไซต์จริง",
    btnGithub: "💻 ดูซอร์สโค้ด",
    emptyProjects: "ไม่พบผลงานในหมวดหมู่นี้",

    // Certifications
    certTitle: "💻 การฝึกอบรมและใบรับรอง (Certifications)",
    certSubtitle: "การอบรมวิชาชีพ การสอบวัดระดับมาตรฐาน และใบประกาศนียบัตร",
    btnViewPdf: "📄 เปิดดู PDF",
    certIssuer: "ออกโดย:",
    certDate: "วันที่ได้รับ:",
    certId: "รหัสอ้างอิง:",

    // Modals
    modalPdfViewerTitle: "📄 แสดงตัวอย่างไฟล์เอกสาร PDF",

    // Footer
    footerRights: "MAKE W/🧡",


    // Toast
    toastThemeSwitched: "สลับโหมดการแสดงผลสำเร็จ",
    toastLangSwitched: "สลับภาษาเป็นภาษาไทยแล้ว"
  },
  en: {
    navBrand: "JATENIPHAT U.",
    navSub: "เจตนิพัทธ์ อ.",
    navHome: "Personal Details",
    navEducation: "Education",
    navSkills: "Skills",
    navExperience: "Work Experience",
    navProjects: "My Projects",
    navCerts: "Training & Certs",
    navContact: "Contact",
    projStatusLabel: "Status",
    projOwnerLabel: "Project Owner",
    statusActive: "Active",
    statusCompleted: "Completed",
    statusInProgress: "In Development",
    statusPrototype: "Prototype",
    statusPaused: "Paused",
    navStatus: "Open for every opportunity",
    themeToggle: "Dark/Light Mode",
    langToggle: "Switch Language",
    statusBadge: "MADE W/ 🧡",

    // Hero
    greeting: "Greetings, I'm",
    name: "JATENIPHAT U.",
    roleTag: "B.Sc. in ICT @ Sripatum University",
    heroBio: "Senior ICT student at Sripatum University passionate about Modern Web Applications, Serverless Edge Computing, and high-performance Neo-Brutalist UI/UX. Dedicated to transforming real-world challenges into robust digital solutions.",
    btnContact: "✉️ Get in Touch",
    btnResume: "📄 Download Resume",
    statGpaxLabel: "Cumulative GPAX",
    statDegreeLabel: "Degree Major",
    statDegreeVal: "ICT Sripatum",
    statStatusLabel: "Status",
    statStatusVal: "Sophomore.",
    statCertLabel: "Certifications",

    // Education
    eduTitle: "🎓 Education History",
    eduSubtitle: "Undergraduate Journey at Sripatum University (Bangkhen)",
    eduFaculty: "School of Information Technology",
    eduHighlightsTitle: "Key Academic Achievements:",
    eduCourseworkTitle: "Core Coursework:",

    // Skills
    skillsTitle: "🛠️ Technical Skills",
    skillsSubtitle: "Categorized into 6 core technology domains",

    // Experience
    expTitle: "💼 Work Experience",
    expSubtitle: "Internships and part-time professional roles",

    // Projects
    projTitle: "📁 My Projects",
    projSubtitle: "Production-ready web applications & full-stack implementations",
    filterAll: "All",
    filterFullStack: "Full-Stack",
    filterFrontend: "Frontend",
    filterBackend: "Backend",
    btnDemo: "🌐 Live Demo",
    btnGithub: "💻 Source Code",
    emptyProjects: "No projects found in this category.",

    // Certifications
    certTitle: "💻 Training & Certifications",
    certSubtitle: "Professional training, standard credentials & verified certificates",
    btnViewPdf: "📄 View PDF",
    certIssuer: "Issued by:",
    certDate: "Date:",
    certId: "Credential ID:",

    // Modals
    modalPdfViewerTitle: "📄 PDF Certificate Preview",

    // Footer
    footerRights: "MAKE W/🧡",

    // Toast
    toastThemeSwitched: "Theme toggled successfully",
    toastLangSwitched: "Language switched to English"
  }
};
