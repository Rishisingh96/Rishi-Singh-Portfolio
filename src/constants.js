// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import zidioLogo from './assets/company_logo/Zido-Devlopment.jpg';
import ypsilonLogo from './assets/company_logo/Ypsilon-Private-Limited.png';

// Education Section Logo's
import sageLogo from './assets/education_logo/Sage-University-Indore.jpg';
import drRamLogo from './assets/education_logo/Dr-Ram-Manohar-lohiya.png';
import uniqueScienceLogo from './assets/education_logo/Unique-Science-Acadmy.jpg';

// Project Section Logo's
import emailAIReplyLogo from './assets/work_logo/EmailAIReply.png';
import roomUnityLogo from './assets/work_logo/RoomUnity.png';
import bazzaroLogo from './assets/work_logo/Bazzaroapp.png';
import quizAppLogo from './assets/work_logo/Quizapp.png';
import electronicStoreLogo from './assets/work_logo/ElectronicStore.png';


export const SkillsInfo = [
  {
    title: 'Backend',
    skills: [
      { name: 'Spring Boot', logo: springbootLogo },
      { name: 'Spring Security', logo: springbootLogo },
      { name: 'RESTful APIs', logo: springbootLogo },
      {name:'Node.js', logo: nodejsLogo},
      {name:'Express.js', logo: expressjsLogo},
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo},

    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', logo: htmlLogo },
      { name: 'CSS3', logo: cssLogo },
      { name: 'JavaScript (ES6+)', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
      { name: 'React.js', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Languages & Tools',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'VS Code', logo: vscodeLogo },
    ],
  },
  {
    title: 'Others',
    skills: [
      { name: 'Spring AI', logo: springbootLogo },
      { name: 'Microservices ', logo: springbootLogo },
      { name: 'Docker (Basic)', logo: mcLogo },
      { name: 'AWS EC2 (Basic)', logo: vercelLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: zidioLogo,
      role: "Java Full Stack Intern",
      company: "Zidio Development Pvt. Ltd.",
      date: "May 2025 - Aug 2025",
      desc: "Developed and maintained backend REST APIs for a live job portal application using Spring Boot and MySQL, supporting user authentication, job listings, and role-based access. Built features like User, Email, Notification, Payment, Recruiter, and Admin services with JWT and OAuth2 based security.",
      skills: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "REST APIs",
        "MySQL",
        "JWT",
        "OAuth2",
      ],
    },
    {
      id: 1,
      img: ypsilonLogo,
      role: "Trainee Software Developer",
      company: "Ypsilon IT Solutions Pvt. Ltd.",
      date: "Aug 2024 - Feb 2025",
      desc: "Worked as a trainee software developer focusing on Java full-stack development. Built backend services with Java, Spring Boot, and MySQL while contributing to RoomUnity, a real-world room partner finder web app with secure authentication and smart filters.",
      skills: [
        "Java",
        "Spring Boot",
        "Spring MVC",
        "Spring Security",
        "MySQL",
        "Thymeleaf",
        "Tailwind CSS",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: sageLogo,
      school: "Sanjeev Agrawal Global Education (SAGE) University, Indore",
      date: "Sep 2024 - Jun 2026",
      grade: "7.75 CGPA",
      desc: "Pursuing MCA with a focus on Java, Spring Boot, and full-stack web development. Learning Data Structures & Algorithms, Database Management Systems, Web Technologies, and Software Engineering while building real-world Spring Boot projects.",
      degree: "Master of Computer Applications - MCA",
    },
    {
      id: 1,
      img: drRamLogo,
      school: "Dr. Ram Manohar Lohiya Avadh University, Ayodhya",
      date: "Sep 2020 - May 2023",
      grade: "70.55%",
      desc: "Completed Bachelor of Computer Applications (BCA) with core subjects like Programming in C/Java, DBMS, Operating Systems, and Web Development, which built a strong foundation for backend development.",
      degree: "Bachelor of Computer Applications - BCA",
    },
    {
      id: 2,
      img: uniqueScienceLogo,
      school: "Unique Science Academy, Basti (UP)",
      date: "2020",
      grade: "",
      desc: "Completed 12th with a science stream, building logical and analytical thinking that later helped in software development.",
      degree: "Higher Secondary (12th)",
    },
  ];

  export const certifications = [
    {
      id: 0,
      title: "Java Development Training",
      issuer: "Universal Informatics, Indore",
      date: "Aug 2024 - Oct 2024",
      desc: "Completed hands-on Java development training focused on core Java, OOPs, exception handling, collections, JDBC, and basic web development concepts.",
    },
    {
      id: 1,
      title: "Master Spring Boot With Real-Time Project",
      issuer: "Learn Code With Durgesh",
      date: "May 2024 - Nov 2024",
      desc: "6-month intensive Spring Boot course with real-time projects covering REST APIs, Spring Data JPA, Spring Security, JWT, and production-ready backend design.",
    },
    {
      id: 2,
      title: "DSA with Java",
      issuer: "Apna College",
      date: "Jan 2025 - Jun 2025",
      desc: "Completed DSA in Java covering arrays, linked lists, stacks, queues, trees, graphs, recursion, and time–space complexity analysis.",
    },
  ];

  export const projects = [
    {
      id: 0,
      title: "Smart Email Assistant - AI Email Reply Extension",
      description:
        "A real-world AI-powered email assistant that integrates with Gmail via a Chrome extension to auto-generate professional, context-aware email replies. Backend is built with Spring Boot and Google Gemini API, with a React UI for testing and smooth REST API integration.",
      image: emailAIReplyLogo,
      tags: ["Java", "Spring Boot", "Spring AI", "REST APIs", "React.js", "Chrome Extension"],
      github: "https://github.com/Rishisingh96/Smart-Email-Assistant-App",
      webapp: "https://github.com/Rishisingh96/Smart-Email-Assistant-App",
    },
    {
      id: 1,
      title: "RoomUnity - Room Partner Finder Web App",
      description:
        "A full-stack room partner and hostel finder web app that helps users find compatible roommates with smart filters and secure authentication. Includes Google/GitHub OAuth2 login, email verification, Cloudinary image upload, and privacy-focused communication after successful matching.",
      image: roomUnityLogo,
      tags: ["Java", "Spring Boot", "Spring Security", "OAuth2", "MySQL", "Thymeleaf", "Tailwind CSS"],
      github: "https://github.com/Rishisingh96/RoomParterFinderApp",
      webapp: "https://github.com/Rishisingh96/RoomParterFinderApp",
    },
    {
      id: 2,
      title: "Bazaaro - E-Commerce Web Application",
      description:
        "An e-commerce platform backend with modules like User, Product, Category, Role, Order, and Cart built using Spring Boot and MySQL. Includes JWT and Google OAuth based authentication, role-based access control, product management, filtering, sorting, cart operations, and Swagger API documentation.",
      image: bazzaroLogo,
      tags: ["Java", "Spring Boot", "Spring Security", "JWT", "OAuth2", "Hibernate", "MySQL", "REST APIs"],
      github: "https://github.com/Rishisingh96/Bazaaro-app",
      webapp: "https://github.com/Rishisingh96/Bazaaro-app",
    },
    {
      id: 3,
      title: "Quiz Application - Microservices Project",
      description:
        "A quiz application built with a microservices architecture, separating quiz, question, and user services. Focused on clean REST APIs, inter-service communication, and scalability using Spring Boot and Java.",
      image: quizAppLogo,
      tags: ["Java", "Spring Boot", "Microservices", "REST APIs", "MySQL"],
      github: "https://github.com/Rishisingh96/Quiz-Application-Microservices-Project-",
      webapp: "https://github.com/Rishisingh96/Quiz-Application-Microservices-Project-",
    },
    {
      id: 4,
      title: "Electronic Store App - E-Commerce Backend",
      description:
        "Developed an e-commerce web RESTful API with 6 key modules (User, Product, Category, Role, Order, Cart) using Spring Boot (backend) and React with Axios (frontend) for seamless integration. Implemented JWT, OAuth (Google Login), refresh tokens, and RBAC to secure user authentication and admin functionalities.",
      image: electronicStoreLogo,
      tags: ["Java", "Spring Boot", "Spring Security", "JWT", "OAuth2", "Hibernate", "MySQL", "React.js"],
      github: "https://github.com/Rishisingh96/Electronic-Store-App",
      webapp: "https://github.com/Rishisingh96/Electronic-Store-App",
    },
  ];