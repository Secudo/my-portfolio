
export const profile = {
  name: "Mar Jen Rico Yarcia",
  title: "Software Engineer | Web Developer | Full Stack Developer",
summary:
    "Full-stack software engineer with experience across Vue.js, Quasar, Laravel, PHP, MySQL, and modern web interfaces.",
  about: [
    "As a Software Engineer at TINGCLOUD, I contributed to projects using expertise in PhpMyAdmin, MySQL, and Bootstrap, supporting development initiatives by applying technical skills and collaborating on practical solutions.",
    "A Bachelor's degree in Computer Engineering from Universidad de Manila shaped my foundation in programming and technology. With a professional background spanning multiple roles, I bring experience in both backend and frontend development, including previous positions at LEGACY GLOBAL COMMERCIAL SERVICES CO. and KonganBuddies Marketing Inc.",
  ],
  education: {
    degree: "Bachelor of Science in Computer Engineering",
    school: "Universidad de Manila",
  },  
  location: "Tondo, Metro Manila",
  email: "yarcia.marjenrico@gmail.com",
  github: "https://github.com/Secudo",
  linkedin: "https://linkedin.com/in/mar-jen-rico-yarcia-5802171b4",
  telegram: "https://t.me/MARJEN_TOP",
};

export const skills = [
  {
    category: "Frontend & UI",
    items: [
      {
        name: "HTML",
        context: "5 experiences (TINGCLOUD and 4 other companies)",
      },
      {
        name: "Cascading Style Sheets (CSS)",
        context: "5 experiences (TINGCLOUD and 4 other companies)",
      },
      {
        name: "SCSS",
        context: "Modular styling and UI stylesheets",
      },
      {
        name: "JavaScript",
        context: "4 experiences (TINGCLOUD and 3 other companies)",
      },
      {
        name: "Vue.js",
        context: "2 experiences (TINGCLOUD and 1 other company)",
      },
      {
        name: "Quasar Framework",
        context: "2 experiences (TINGCLOUD and 1 other company)",
      },
      {
        name: "React.js",
        context: "Full-stack Developer at Bentacos Corporation",
      },
      {
        name: "Bootstrap",
        context: "Back End Developer at LEGACY GLOBAL COMMERCIAL SERVICES CO.",
      },
      {
        name: "jQuery",
        context: "Back End Developer at JNJKons enterprise",
      },
    ],
  },
  {
    category: "Backend & Mobile",
    items: [
      {
        name: "PHP",
        context: "Web & backend development",
      },
      {
        name: "Laravel",
        context: "2 experiences (Bentacos Corporation and 1 other company)",
      },
      {
        name: "Java",
        context: "2 experiences at LEGACY GLOBAL COMMERCIAL SERVICES CO. and 1 other company",
      },
      {
        name: "Android Studio",
        context: "Back End Developer at LEGACY GLOBAL COMMERCIAL SERVICES CO.",
      },
    ],
  },
  {
    category: "Databases & Tools",
    items: [
      {
        name: "SQL",
        context: "Back End Developer at JNJKons enterprise",
      },
      {
        name: "MySQL",
        context: "Back End Developer at LEGACY GLOBAL COMMERCIAL SERVICES CO.",
      },
      {
        name: "PhpMyAdmin",
        context: "Back End Developer at LEGACY GLOBAL COMMERCIAL SERVICES CO.",
      },
      {
        name: "XAMPP",
        context: "2 experiences at LEGACY GLOBAL COMMERCIAL SERVICES CO. and 1 other company",
      },
      {
        name: "SQL Server Management Studio",
        context: "Full-stack Developer at Bentacos Corporation",
      },
      {
        name: "GIT",
        context: "Version control and repository workflows",
      },
      {
        name: "Figma",
        context: "UI/UX layouts and design assets",
      },
      {
        name: "BlogSpot",
        context: "Custom layouts, templates, and publishing (e.g., Paper & Party Co.)",
      },
    ],
  },
];

const projectImages = import.meta.glob("../assets/projects/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

export const projects = [
  {
    id: 1,
    title: "Chore Up",
    description:
      "A web and mobile service-matching app designed to help unemployed individuals find work by showcasing their skills while allowing users to post and request tasks.",
    imageUrl: projectImages["../assets/projects/Chore_Up.png"],
    tech: ["Quasar", "Vue.js", "HTML", "JavaScript", "CSS", "Mobile-First Design"],
    repoUrl: "https://github.com/Secudo/ChoreUp",
    liveUrl: "https://secudo.github.io/ChoreUp/",
  },
  {
    id: 2,
    title: "Cinematic Archive",
    description:
      "A fan-built Marvel Universe archive featuring character and title details with direct streaming links connected to Disney+.",
    imageUrl: projectImages["../assets/projects/Cinematic_Archive.png"],
    tech: ["Quasar", "Vue.js", "HTML", "JavaScript", "CSS"],
    repoUrl: "https://github.com/Secudo/Marvel-Universe",
    liveUrl: "https://secudo.github.io/Marvel-Universe/",
  },
  {
    id: 3,
    title: "InfoTrition",
    description:
      "A health and wellness calculator that lets users compute their Body Mass Index (BMI) and assess their overall health status.",
    imageUrl: projectImages["../assets/projects/Infotrition.png"],
    tech: ["Quasar", "Vue.js", "HTML", "JavaScript", "CSS"],
    repoUrl: "https://github.com/Secudo/InfoTrition",
    liveUrl: "https://secudo.github.io/InfoTrition/",
  },
  {
    id: 4,
    title: "Marvel Studios Watch Guide",
    description:
      "An organized viewing guide that arranges Marvel movies in the recommended watch order for fans and newcomers.",
    imageUrl: projectImages["../assets/projects/marvel_studios.png"],
    tech: ["Quasar", "Vue.js", "HTML", "JavaScript", "CSS"],
    repoUrl: "https://github.com/Secudo/Marvel_universe",
    liveUrl: "https://secudo.github.io/Marvel_universe/",
  },
  {
    id: 5,
    title: "Paper & Party Co.",
    description:
      "An affiliate lifestyle and curation blog integrated with Pinterest traffic workflows and Amazon product recommendations.",
    imageUrl: projectImages["../assets/projects/PaperParty.png"],
    tech: ["HTML", "CSS", "Blogger"],
    repoUrl: "",
    liveUrl: "https://paperpartyco.blogspot.com",
  },
  {
    id: 6,
    title: "Becric — Rewards Roulette",
    category: "Web App Feature • Built from Scratch",
    status: "Completed",
    description:
      "Built from scratch as a rewards roulette feature for an existing web application to provide interactive reward incentives.",
    tech: ["JavaScript", "HTML", "CSS", "Web App Integration"],
    // Update filenames/extensions (.png / .jpg) to match what is inside src/assets/projects/
    media: [
      {
        type: "image",
        src: projectImages["../assets/projects/becric_1.jpg"],
        caption: "Roulette progress — Stage 1",
      },
      {
        type: "image",
        src: projectImages["../assets/projects/becric_2.jpg"],
        caption: "Roulette progress — Stage 2",
      },
      {
        type: "image",
        src: projectImages["../assets/projects/becric_3.jpg"],
        caption: "Roulette progress — Stage 3",
      },
    ],
    repoUrl: "",
    liveUrl: "",
  },
  {
    id: 7,
    title: "LegaVenture",
    category: "Mobile App (Android Studio) • Built Solo from Scratch",
    status: "In Progress",
    description:
      "Created solo from scratch in Android Studio as a company mobile project. Users can buy concert tickets in-app and receive a generated QR code to present to guards or at the venue.",
    tech: ["Android Studio", "Java", "QR Code Generation", "Mobile UI"],
    media: [
      {
        type: "image",
        src: projectImages["../assets/projects/legaventure_1.jpg"],
        caption: "Photo 1 — Concert ticket selection",
      },
      {
        type: "image",
        src: projectImages["../assets/projects/legaventure_2.jpg"],
        caption: "Photo 2 — Generated entry QR code",
      },
      {
        type: "video",
        src: `${import.meta.env.BASE_URL}projects/legaventure.mp4`,
        caption: "Video — App walkthrough",
      },
    ],
    repoUrl: "",
    liveUrl: "",
  },
  {
    id: 8,
    title: "Aldhabaan — Law Firm Website",
    category: "Bilingual Web & Backend • English ↔ Arabic",
    status: "Delivered",
    description:
      "Company law firm website with English-to-Arabic and Arabic-to-English translation, custom backend setup, and full entry of all translated sentences.",
    tech: ["Backend", "English ↔ Arabic", "HTML", "CSS", "JavaScript"],
    media: [
      {
        type: "video",
        src: "./projects/aldhabaan_1.mp4",
        caption: "Video 1 — English ↔ Arabic translation & UI",
      },
        {
        type: "video",
        src: `${import.meta.env.BASE_URL}projects/aldhabaan_2.mp4`,
        caption: "Video 2 — Backend & translated content entry",
      },
    ],
    repoUrl: "",
    liveUrl: "",
  },
];
export const experience = [
  {
    id: 1,
    role: "Software Engineer",
    company: "TINGCLOUD",
    type: "Full-time",
    location: "Makati, National Capital Region, Philippines (On-site)",
    period: "Feb 2022 – Oct 4, 2026",
    tech: ["HTML", "Quasar Framework","JQuery","CSS","Vue.js","REST APIs","Git","CI/CD","VS Code","SQL Server","JavaScript"],
    points: [
      "Developed and maintained software solutions using HTML and the Quasar Framework.",
      "Collaborated on-site in Makati to deliver and support application features.",
    ],
  },
  {
    id: 2,
    role: "VUE JS Frontend Developer",
    company: "KonganBuddies Marketing Inc.",
    type: "Full-time",
    location: "Makati, National Capital Region, Philippines (On-site)",
    period: "Feb 2022 – Sep 2022",
    tech: ["HTML","JQuery","CSS","Vue.js","REST APIs","Git","CI/CD","VS Code","SQL Server","JavaScript"],
    points: [
      "Built interactive frontend components and interfaces using Vue.js and JavaScript.",
      "Worked on-site in Makati alongside the team to implement UI features.",
    ],
  },
  {
    id: 3,
    role: "Full-stack Developer",
    company: "Bentacos Corporation",
    type: "Full-time",
    location: "Greenhills, San Juan (On-site)",
    period: "Oct 2021 – Dec 2021",
    tech: ["Laravel","PHP", "React","HTML","CSS","JavaScript","REST APIs","Git","CI/CD","VS Code","SQL Server","Figma"],
    points: [
      "Developed full-stack features across backend and frontend layers using Laravel and HTML.",
      "Supported application workflows on-site in Greenhills, San Juan.",
    ],
  },
  {
    id: 4,
    role: "Back End Developer",
    company: "LEGACY GLOBAL COMMERCIAL SERVICES CO.",
    type: "Full-time",
    location: "Saudi Arabia (Remote)",
    period: "Nov 2020 – Oct 2021",
    tech: ["Laravel","PHP","CSS", "HTML","JavaScript","REST APIs","CI/CD","VS Code","SQL Server","XAMPP","MySQL"],
    points: [
      "Built and maintained backend functionality and server-side logic with Laravel and HTML.",
      "Collaborated remotely with international stakeholders.",
    ],
  },
  {
    id: 5,
    role: "Back End Developer",
    company: "JNJKons enterprise",
    type: "Internship",
    location: "",
    period: "Jun 2019 – Jul 2019",
    tech: ["HTML", "CSS","JavaScript","JQuery","Bootstrap","PHP","MySQL"],
    points: [
      "Assisted with backend development tasks and web layout styling using HTML and CSS.",
      "Gained foundational industry experience during a two-month internship.",
    ],
  },
];

const certPdfs = import.meta.glob("../assets/certificates/*.pdf", {
  query: "?url",
  import: "default",
  eager: true,
});

// Optional: if you convert each PDF to a .webp or .png preview image in the same folder
const certImages = import.meta.glob("../assets/certificates/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

export const certificates = [
  {
    id: 1,
    title: "Mindtech",
    issuer: "Mindtech | TESDA Accredited",
    date: "2021",
    imageUrl: certImages["../assets/certificates/Mindtech.png"],
    pdfUrl: certPdfs["../assets/certificates/Mindtech.pdf"],
  },
  {
    id: 2,
    title: "CCNA Routing and Switching",
    issuer: "Cisco / Training Provider",
    date: "2019",
    imageUrl: certImages["../assets/certificates/CCNA.png"],
    pdfUrl: certPdfs["../assets/certificates/CCNA.pdf"],
  },
  {
    id: 3,
    title: "Cisco Networking Academy",
    issuer: "VP & General Manager | Cisco Networking Academy",
    date: "2019",
    imageUrl: certImages["../assets/certificates/cisco.png"],
    pdfUrl: certPdfs["../assets/certificates/cisco.pdf"],
  },
  {
    id: 4,
    title: "Dean's List",
    issuer: "Universidad De Manila / College",
    date: "2019",
    imageUrl: certImages["../assets/certificates/dean.png"],
    pdfUrl: certPdfs["../assets/certificates/dean.pdf"],
  },
  {
    id: 5,
    title: "Best In BPR Case Study Presentation",
    issuer: "MIS Professor",
    date: "2019",
    imageUrl: certImages["../assets/certificates/MIS.png"],
    pdfUrl: certPdfs["../assets/certificates/MIS.pdf"],
  },
  {
    id: 6,
    title: "Arduino Workshop",
    issuer: "Tinkerspace",
    date: "2018",
    imageUrl: certImages["../assets/certificates/tinkerspace.png"],
    pdfUrl: certPdfs["../assets/certificates/tinkerspace.pdf"],
  },
  {
    id: 7,
    title: "CET Universidad De Manila",
    issuer: "UCpESS-ICpEP",
    date: "2017",
    imageUrl: certImages["../assets/certificates/CET.png"],
    pdfUrl: certPdfs["../assets/certificates/CET.pdf"],
  },
  {
    id: 8,
    title: "Rotary",
    issuer: "Rotary Club",
    date: "2016",
    imageUrl: certImages["../assets/certificates/rotary.png"],
    pdfUrl: certPdfs["../assets/certificates/rotary.pdf"],
  },
];