// All the text on the site comes from here.
// To add a new project, job, certificate or degree, copy one of the
// objects in that list and change the values.

const portfolio = {
  profile: {
    name: "Rahul Reddy Marreddy",
    initials: "RR",
    // with 2 roles they show as "Role x Role"
    roles: ["Full-Stack Developer with AI skills"],
    tagline: "I don't just build software. I connect business challenges with technology, turning real-world problems into practical, scalable digital solutions.",
    availability: "Open to full-time roles & projects",
    location: "Hatfield, UK",
    photo: "assets/photo.png",
    // put "assets/resume.pdf" here to get a download button
    resume: "",
    about: [
      "I think like a business analyst and build like a software developer. With a background in Computer Science and an MSc in International Business, I bring a combination of technical knowledge, analytical thinking, and commercial awareness to every project.",
      "My passion lies in full-stack development, building applications with React, Node.js, Express.js, and relational databases. I believe great software is more than clean code and attractive interfaces, it should solve meaningful problems, improve efficiency, and deliver measurable business value."
    ]
  },

  // page = which page the link is highlighted on, cta = show it as a button
  nav: [
    { label: "About", href: "index.html#about" },
    { label: "Expertise", href: "index.html#expertise" },
    { label: "Work", href: "work.html", page: "work" },
    { label: "Projects", href: "projects.html", page: "projects" },
    { label: "Contact", href: "index.html#contact", cta: true }
  ],

  stats: [
    { value: "2+", label: "Years building for the web" },
    { value: "15+", label: "Projects shipped end to end" },
    { value: "4", label: "AI agents & RAG apps built" }
  ],

  // one card for each of these, in this order
  // icon is the name of an icon in icons.js
  expertise: {
    tech: {
      title: "Technology",
      icon: "code",
      text: "I build fast, maintainable full-stack apps with the MERN stack and clean, accessible front-ends.",
      groups: [
        { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Responsive design"] },
        { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT auth"] },
        { title: "Data & tools", items: ["MongoDB", "MySQL", "Git & GitHub", "Postman", "Vercel / Render"] }
      ]
    },
    business: {
      title: "Business",
      icon: "chart",
      text: "I turn goals into clear requirements, size the opportunity, and talk comfortably with founders, ops and finance teams.",
      groups: [
        { title: "Strategy", items: ["Business analysis", "Market research", "Pricing & unit economics", "Competitor analysis"] },
        { title: "Process", items: ["Requirements gathering", "User stories", "Process mapping (BPMN)", "Agile / Scrum"] },
        { title: "Data", items: ["KPI design", "Excel & Power BI", "SQL reporting", "Stakeholder reporting"] }
      ]
    },
    ai: {
      title: "AI",
      icon: "sparkles",
      text: "I add AI where it pays for itself: agents that take real actions, and search that understands meaning, not just keywords.",
      groups: [
        { title: "Foundations", items: ["LLMs", "Prompt engineering", "Embeddings", "Vector search", "RAG"] },
        { title: "Agents", items: ["AI agents", "Tool / function calling", "Multi-step workflows", "MCP", "Evals & guardrails"] },
        { title: "Stack", items: ["Gemini API", "OpenAI / Claude APIs", "LangChain", "pgvector / Pinecone", "Vertex AI"] }
      ]
    }
  },

  // newest first. the home page only shows the first 2
  experience: [
    {
      role: "Software Development Job Simulation",
      company: "Datacom",
      companyUrl: "https://www.theforage.com/simulations/datacom/software-development-l47g",
      type: "Virtual Job Simulation · Forage",
      location: "Online · Remote",
      start: "Oct 2025",
      end: "Oct 2025",
      summary: "Completed a practical software development simulation focused on reviewing existing web applications, identifying software defects, analysing customer requirements, and improving application functionality.",
      highlights: [
        "Reviewed a cinema web application and analysed customer feedback to identify bugs and functional limitations.",
        "Prepared a structured report outlining software defects, new feature requests, and recommended improvements.",
        "Practised root cause analysis, debugging, and software defect resolution.",
        "Evaluated application functionality and opportunities to improve user experience.",
        "Developed technical documentation, critical thinking, and professional communication skills.",
        "Gained practical exposure to industry-style software development and maintenance workflows."
      ],
      tags: ["Software Development", "Debugging", "Root Cause Analysis", "Software Testing", "Software Evaluation", "Requirements Analysis", "Problem Solving", "Technical Documentation"]
    },
    {
      role: "Sales Analyst - Sales Team",
      company: "Piramal Finance",
      companyUrl: "https://www.piramalfinance.com/",
      type: "Full-time",
      location: "Vijayawada · India · On-site",
      start: "June 2023",
      end: "May 2024",
      summary: "Worked closely with the sales team to analyse sales performance, identify business growth opportunities, and support data-driven decision-making through reporting, interactive dashboards, and presentations.",
      highlights: [
        "Developed interactive Power BI dashboards to monitor sales performance, targets, trends, and key performance indicators.",
        "Used advanced Microsoft Excel, including pivot tables, lookup functions, and formulas, to analyse and manage sales data.",
        "Collaborated with the sales team to identify performance gaps and opportunities for revenue growth.",
        "Prepared and delivered business presentations communicating sales insights and performance reports.",
        "Supported data-driven decision-making by transforming raw sales data into actionable business insights."
      ],
      tags: ["Power BI", "Advanced Excel", "Data Analysis", "Sales Analytics", "Data Visualisation", "KPI Reporting", "Business Analysis", "PowerPoint", "Presentation Skills", "Team Collaboration"]
    },
    {
      role: "Independent Web Developer",
      company: "Self-employed",
      companyUrl: "",
      type: "Freelance & Personal Projects",
      location: "Remote",
      start: "2025",
      end: "Present",
      summary: "Developing personal projects alongside continuous technical learning and building websites for local businesses, with a focus on responsive design, functionality, and practical business solutions.",
      highlights: [
        "Designed and developed responsive websites for local businesses based on their requirements.",
        "Built personal projects to strengthen front-end and full-stack development skills.",
        "Translated business requirements into functional and user-friendly web interfaces.",
        "Practised API integration, database management, and dynamic web application development.",
        "Used Git and GitHub for version control and project management.",
        "Continuously improved technical skills through hands-on development, debugging, and problem-solving.",
        "Focused on clean code, reusable components, responsive design, and user experience."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Express.js", "SQL", "REST APIs", "Git", "GitHub", "Responsive Design", "Web Development"]
    }
  ],

  // category also becomes a filter button on projects.html
  // featured: true puts it on the home page (if none are featured it shows the first 3)
  // image is optional, e.g. "assets/projects/blackjack.jpg"
  projects: [
    {
      title: "Blackjack-21",
      category: "frontend",
      year: "2026",
      summary: "An interactive Blackjack game built with JavaScript, featuring card generation, score calculation, and game-state management.",
      impact: "Demonstrates JavaScript fundamentals, conditional logic, DOM manipulation, and interactive game development.",
      tags: ["HTML", "CSS", "JavaScript"],
      image: "",
      links: {
        code: "https://github.com/Rahulreddym1006/Black_jack_21",
        live: "https://black-jack-21-509clo4mh-rahulreddy1.vercel.app/"
      }
    },
    {
      title: "Password Generator",
      category: "frontend",
      year: "2026",
      summary: "A responsive password generator that creates random passwords through a simple and intuitive user interface.",
      impact: "Simplifies password creation and encourages better password security practices.",
      tags: ["HTML", "CSS", "JavaScript"],
      image: "",
      links: {
        code: "https://github.com/Rahulreddym1006/GeneratePass",
        live: "https://password-generator-rahulreddy1.vercel.app/"
      }
    },
    {
      title: "Unit Converter",
      category: "frontend",
      year: "2026",
      summary: "A responsive unit conversion application that allows users to convert between metric and imperial units through a simple interface.",
      impact: "Simplifies everyday unit conversions while demonstrating JavaScript calculations, event handling, and dynamic DOM updates.",
      tags: ["HTML", "CSS", "JavaScript"],
      image: "",
      links: {
        code: "https://github.com/Rahulreddym1006/unit_converter",
        live: "https://unitconverter-lake.vercel.app/"
      }
    }
  ],

  // courseUrl makes the title a link, url adds a "Verify credential" button
  certifications: [
    {
      title: "Scrimba Full-Stack Developer",
      issuer: "Online Bootcamp",
      date: "2025",
      summary: "Full-stack web development course covering HTML, CSS, JavaScript, TypeScrpt, React, Node.js, and MySQL.",
      skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js", "MySQL"],
      courseUrl: "https://scrimba.com/fullstack-path-c0fullstack",
      url: ""
    },
    {
      title: "Google AI Professional Certificate",
      issuer: "Google · Coursera",
      date: "2026",
      summary: "Google's program on putting AI to work: research, writing, data analysis, and building and deploying AI-powered apps.",
      skills: ["AI fundamentals", "Prompting", "AI for data analysis", "AI app building & deployment"],
      courseUrl: "https://www.coursera.org/organizations/mpsgei-guyanese-citizens/professional-certificates/google-ai",
      url: ""
    }
  ],

  education: [
    {
      degree: "BSc, Computer Science & Statistics",
      school: "Acharya Nagarjuna University",
      schoolUrl: "https://en.wikipedia.org/wiki/Acharya_Nagarjuna_University",
      location: "Guntur, India",
      start: "2020",
      end: "2023",
      grade: "CGPA 8.2 / 10",
      summary: "Minor in Business Management.",
      highlights: [
        "Final-year project: ShopLedger, an inventory analytics app for small retailers.",
        "Led the coding club's web team (40 members)."
      ]
    },
    {
      degree: "MSc, International Business",
      school: "University of Hertfordshire",
      schoolUrl: "https://www.herts.ac.uk/",
      location: "Hatfield, United Kingdom",
      start: "2024",
      end: "2026",
      grade: "Distinction",
      summary: "Focused on business analysis, strategic management, financial analysis, international business operations, and data-driven decision-making.",
      highlights: [
        "Major Research Project: Toyota Motor Corporation – Business Strategy and Profitability Improvement.",
        "Conducted financial ratio analysis, SWOT analysis, market research, and competitor analysis.",
        "Developed a 24-month strategic action plan targeting an increase in operating profit margin from 9.96% to 11.50%.",
        "Explored manufacturing automation, operational efficiency, and electric vehicle market expansion.",
        "Delivered multiple academic presentations, strengthening professional communication and presentation skills.",
        "Developed analytical thinking, strategic problem-solving, and business decision-making skills."
      ]
    },
    {
      degree: "Intermediate (MPC)",
      school: "Narayana Junior College",
      schoolUrl: "https://www.narayanajuniorcolleges.com/",
      location: "Hyderabad",
      start: "2018",
      end: "2020",
      grade: "75%",
      summary: "",
      highlights: []
    }
  ],

  // used for the hero icons, the contact cards and the footer
  // network has to match an icon name: linkedin, github, instagram, whatsapp, gmail or phone
  socials: [
    { network: "linkedin", label: "LinkedIn", value: "in/rahulreddymarreddy", url: "https://www.linkedin.com/in/rahulreddymarreddy" },
    { network: "github", label: "GitHub", value: "@Rahulreddym1006", url: "https://github.com/Rahulreddym1006" },
    { network: "instagram", label: "Instagram", value: "@rahulreddyonline", url: "https://www.instagram.com/rahulreddyonline" },
    { network: "whatsapp", label: "WhatsApp", value: "+44 75536 89264", url: "https://wa.me/447553689264" },
    { network: "gmail", label: "Gmail", value: "rahulreddyy.marreddy@gmail.com", url: "mailto:rahulreddyy.marreddy@gmail.com" },
    { network: "phone", label: "Phone", value: "+44 75536 89264", url: "tel:+447553689264" }
  ],

  // empty = the form opens the visitor's email app
  // later this will be my Express route, e.g. "/api/contact"
  contactForm: { endpoint: "" }
};
