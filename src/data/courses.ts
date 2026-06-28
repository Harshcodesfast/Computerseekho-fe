// Mock course data — in production, this would come from a Java/.NET backend API
export interface Course {
  id: string;
  name: string;
  ageGroup: string;
  category: string;
  duration: string;
  shortDescription: string;
  fullDescription: string;
  eligibility: string;
  batchSchedule: string;
  syllabus: { topic: string; subtopics: string[] }[];
  careerProspects: string[];
}

export const courses: Course[] = [
  {
    id: "kiddy-keys",
    name: "Kiddy Keys",
    ageGroup: "Kids (3-6)",
    category: "Certificate",
    duration: "3 Months",
    shortDescription: "Fun introduction to computers for toddlers with interactive games, drawing, and basic mouse/keyboard skills.",
    fullDescription: "Kiddy Keys is a specially designed program for children aged 3-6 years. Through interactive games, colorful activities, and guided exercises, children learn basic computer skills including mouse handling, keyboard familiarity, and creative drawing using kid-friendly software.",
    eligibility: "Age 3-6 years. No prior experience required.",
    batchSchedule: "Weekends: Sat & Sun 10:00 AM – 12:00 PM",
    syllabus: [
      { topic: "Introduction to Computers", subtopics: ["What is a computer?", "Parts of a computer", "Switching on/off"] },
      { topic: "Mouse Skills", subtopics: ["Clicking", "Double clicking", "Dragging", "Drawing with mouse"] },
      { topic: "Keyboard Fun", subtopics: ["Letters and numbers", "Typing name", "Simple words"] },
      { topic: "Creative Drawing", subtopics: ["MS Paint basics", "Colors and shapes", "Free drawing"] },
    ],
    careerProspects: ["Builds foundation for digital literacy", "Develops fine motor skills", "Prepares for school computer classes"],
  },
  {
    id: "fun-with-computers",
    name: "Fun with Computers",
    ageGroup: "School Students (7-10)",
    category: "Certificate",
    duration: "6 Months",
    shortDescription: "Engaging computer course for school children covering typing, internet basics, and introductory programming.",
    fullDescription: "Fun with Computers is designed for school-going children aged 7-10. The course covers essential computer skills including typing, internet safety, basic document creation, and an introduction to block-based programming through Scratch.",
    eligibility: "Age 7-10 years. Basic reading ability required.",
    batchSchedule: "Weekdays after school: Mon-Fri 4:00 PM – 5:30 PM",
    syllabus: [
      { topic: "Typing Mastery", subtopics: ["Home row keys", "Speed building", "Accuracy exercises"] },
      { topic: "Internet Basics", subtopics: ["Web browsing", "Search engines", "Internet safety"] },
      { topic: "Document Creation", subtopics: ["MS Word basics", "Formatting text", "Adding images"] },
      { topic: "Scratch Programming", subtopics: ["Block-based coding", "Simple animations", "Interactive stories"] },
    ],
    careerProspects: ["Strong computer foundation", "Introduction to logical thinking", "School project assistance"],
  },
  {
    id: "mscit",
    name: "MSCIT",
    ageGroup: "College Students",
    category: "Certificate",
    duration: "3 Months",
    shortDescription: "Maharashtra State Certificate in Information Technology — the official IT literacy program of the Government of Maharashtra.",
    fullDescription: "MSCIT (Maharashtra State Certificate in Information Technology) is a flagship IT literacy course designed by MKCL. It covers essential computer skills required for government jobs and general IT proficiency. The course includes hands-on training on operating systems, office applications, internet, and email.",
    eligibility: "SSC pass or equivalent. Age 14+.",
    batchSchedule: "Morning: 9:00 AM – 11:00 AM | Evening: 6:00 PM – 8:00 PM",
    syllabus: [
      { topic: "Computer Fundamentals", subtopics: ["Hardware & Software", "Operating System", "File Management"] },
      { topic: "MS Office Suite", subtopics: ["Word Processing", "Spreadsheets", "Presentations"] },
      { topic: "Internet & Email", subtopics: ["Web Browsing", "Email Communication", "Online Services"] },
      { topic: "Digital Financial Services", subtopics: ["Online Banking", "UPI & Wallets", "Cyber Security"] },
    ],
    careerProspects: ["Government job eligibility", "Office administration", "Data entry operator"],
  },
  {
    id: "tally",
    name: "Tally with GST",
    ageGroup: "Working Professionals",
    category: "Certificate",
    duration: "2 Months",
    shortDescription: "Complete Tally ERP 9 training with GST implementation for accounting professionals and business owners.",
    fullDescription: "This comprehensive Tally course covers everything from basic accounting entries to advanced GST implementation. Students learn inventory management, payroll processing, and financial reporting using Tally ERP 9. Ideal for commerce graduates, accountants, and business owners.",
    eligibility: "Basic computer knowledge. Commerce background preferred.",
    batchSchedule: "Weekday Evenings: 7:00 PM – 9:00 PM | Weekends: 10:00 AM – 1:00 PM",
    syllabus: [
      { topic: "Tally Fundamentals", subtopics: ["Company creation", "Ledger groups", "Voucher entry"] },
      { topic: "Inventory Management", subtopics: ["Stock groups", "Purchase & Sales", "Stock reports"] },
      { topic: "GST in Tally", subtopics: ["GST setup", "GST invoicing", "GSTR returns", "E-way bills"] },
      { topic: "Advanced Features", subtopics: ["Payroll", "TDS", "Bank Reconciliation", "MIS Reports"] },
    ],
    careerProspects: ["Accountant", "Tax consultant", "Business owner", "Bookkeeper"],
  },
  {
    id: "pg-dac",
    name: "PG-DAC",
    ageGroup: "College Students",
    category: "PG Diploma",
    duration: "6 Months",
    shortDescription: "Post Graduate Diploma in Advanced Computing — C-DAC's flagship course for software development careers.",
    fullDescription: "PG-DAC (Post Graduate Diploma in Advanced Computing) is C-DAC ACTS' premier program designed to transform engineering graduates into industry-ready software professionals. The rigorous 6-month program covers full-stack development, database technologies, and software engineering practices with guaranteed placement support.",
    eligibility: "Engineering graduate (any branch) or MCA/MSc(CS/IT). Valid C-DAC CCEE score required.",
    batchSchedule: "Full-time: Mon-Sat 9:30 AM – 5:30 PM",
    syllabus: [
      { topic: "Core Java & Advanced Java", subtopics: ["OOP Concepts", "Collections", "Servlets & JSP", "Spring Framework", "Hibernate"] },
      { topic: "Web Technologies", subtopics: ["HTML5/CSS3", "JavaScript", "React.js", "Node.js", "REST APIs"] },
      { topic: "Database Technologies", subtopics: ["SQL Server", "MongoDB", "Database Design", "Query Optimization"] },
      { topic: ".NET Technologies", subtopics: ["C#", "ASP.NET Core", "Entity Framework", "Web API"] },
      { topic: "Software Development", subtopics: ["Agile/Scrum", "Git & DevOps", "Design Patterns", "Project Work"] },
    ],
    careerProspects: ["Software Developer", "Full Stack Developer", "System Analyst", "Technical Lead", "Solutions Architect"],
  },
  {
    id: "pg-dbda",
    name: "PG-DBDA",
    ageGroup: "College Students",
    category: "PG Diploma",
    duration: "6 Months",
    shortDescription: "Post Graduate Diploma in Big Data Analytics — specialized course for data science and analytics careers.",
    fullDescription: "PG-DBDA (Post Graduate Diploma in Big Data Analytics) is C-DAC's specialized program focused on data science, machine learning, and big data technologies. Graduates are equipped to handle large-scale data processing, predictive analytics, and business intelligence solutions.",
    eligibility: "Engineering graduate or MCA/MSc with strong mathematical aptitude. Valid C-DAC CCEE score.",
    batchSchedule: "Full-time: Mon-Sat 9:30 AM – 5:30 PM",
    syllabus: [
      { topic: "Statistics & Mathematics", subtopics: ["Probability", "Linear Algebra", "Statistical Inference", "Hypothesis Testing"] },
      { topic: "Programming for Data Science", subtopics: ["Python", "R Programming", "SQL", "Data Structures"] },
      { topic: "Machine Learning", subtopics: ["Supervised Learning", "Unsupervised Learning", "Deep Learning", "NLP"] },
      { topic: "Big Data Technologies", subtopics: ["Hadoop", "Spark", "Kafka", "Hive & HBase"] },
      { topic: "Data Visualization & BI", subtopics: ["Tableau", "Power BI", "D3.js", "Dashboard Design"] },
    ],
    careerProspects: ["Data Scientist", "Data Analyst", "ML Engineer", "BI Developer", "Data Engineer"],
  },
  {
    id: "e-dac",
    name: "e-DAC",
    ageGroup: "College Students",
    category: "Diploma",
    duration: "4 Months",
    shortDescription: "Express DAC — an accelerated computing diploma for quick entry into the IT industry.",
    fullDescription: "e-DAC is an accelerated version of the DAC program, designed for graduates who want to quickly transition into IT careers. The 4-month intensive program covers core programming, web development, and database management with placement assistance.",
    eligibility: "Any graduate with aptitude for IT. C-DAC entrance test.",
    batchSchedule: "Full-time: Mon-Sat 9:30 AM – 5:30 PM",
    syllabus: [
      { topic: "Core Programming", subtopics: ["C/C++ Fundamentals", "Java Programming", "OOP Concepts"] },
      { topic: "Web Development", subtopics: ["HTML/CSS/JS", "React Basics", "Backend with Node.js"] },
      { topic: "Database Management", subtopics: ["SQL", "MySQL", "MongoDB Basics"] },
      { topic: "Project Work", subtopics: ["Mini Project", "Team Collaboration", "Presentation Skills"] },
    ],
    careerProspects: ["Junior Developer", "Web Developer", "Database Administrator", "QA Engineer"],
  },
  {
    id: "java-fullstack",
    name: "Java Full Stack Development",
    ageGroup: "Working Professionals",
    category: "Diploma",
    duration: "4 Months",
    shortDescription: "Comprehensive Java full-stack development course for working professionals looking to upskill.",
    fullDescription: "This intensive Java Full Stack Development course is designed for working professionals. Covering both frontend and backend technologies, students build real-world applications using Java, Spring Boot, React, and cloud deployment. Weekend and evening batches available.",
    eligibility: "Basic programming knowledge. Any graduate.",
    batchSchedule: "Weekends: Sat & Sun 9:00 AM – 5:00 PM",
    syllabus: [
      { topic: "Core Java", subtopics: ["Java 17 Features", "Collections Framework", "Multithreading", "Stream API"] },
      { topic: "Spring Ecosystem", subtopics: ["Spring Boot", "Spring MVC", "Spring Security", "Microservices"] },
      { topic: "Frontend Development", subtopics: ["React.js", "TypeScript", "State Management", "REST Integration"] },
      { topic: "DevOps & Cloud", subtopics: ["Docker", "AWS Basics", "CI/CD Pipeline", "Deployment"] },
    ],
    careerProspects: ["Full Stack Developer", "Java Developer", "Backend Engineer", "Tech Lead"],
  },
];

export const ageGroups = ["Kids (3-6)", "School Students (7-10)", "College Students", "Working Professionals", "Senior Citizens"];
export const categories = ["Certificate", "Diploma", "PG Diploma"];
