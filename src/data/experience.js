import zidioLogo from '../assets/company_logo/Zido-Devlopment.jpg';
import ypsilonLogo from '../assets/company_logo/Ypsilon-Private-Limited.png';

export const experiences = [
  {
    id: 0,
    img: null,
    initials: 'WI',
    role: 'Full Stack Developer',
    company: 'Webix Infotech',
    date: 'March 2026 – December 2026',
    summary:
      'Delivered full-stack web platforms, client applications, and API-driven systems across React, Next.js, Node.js, Python FastAPI, PostgreSQL, and MongoDB.',
    highlights: [
      'Developed and maintained a MERN Learning Management System (LMS), an automotive client platform, the Webix landing page, and a responsive restaurant menu website.',
      'Built Mahabharat Path ePaper using Next.js and Python FastAPI for digital content publishing and structured content delivery.',
      'Engineered B2B Accounting Software for wholesale businesses and a Client Battery Business Platform supporting business operations.',
      'Contributed to the DigiChakshu banking application, implementing 33 financial calculators and tools alongside Digizone, location services, and bulk upload modules.',
    ],
    skills: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Python',
      'FastAPI',
      'MongoDB',
      'PostgreSQL',
      'Tailwind CSS',
      'REST APIs',
    ],
  },
  {
    id: 1,
    img: zidioLogo,
    initials: 'ZD',
    role: 'Java Full Stack Intern',
    company: 'Zidio Development Pvt. Ltd.',
    date: 'May 2025 – August 2025',
    summary:
      'Developed and maintained backend REST APIs for a job portal application using Spring Boot and MySQL.',
    highlights: [
      'Built backend services covering User, Email, Notification, Payment, Recruiter, and Admin modules.',
      'Implemented JWT and OAuth2 authentication along with role-based access control for job listings and platform workflows.',
    ],
    skills: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'REST APIs',
      'MySQL',
      'JWT',
      'OAuth2',
    ],
  },
  {
    id: 2,
    img: ypsilonLogo,
    initials: 'YI',
    role: 'Trainee Software Developer',
    company: 'Ypsilon IT Solutions Pvt. Ltd.',
    date: 'August 2024 – February 2025',
    summary:
      'Focused on Java full-stack web development, RESTful backend services, and relational database design.',
    highlights: [
      'Contributed to RoomUnity, a room partner finder web application built with Java, Spring Boot, and MySQL.',
      'Implemented Spring Boot REST APIs, OAuth2-based authentication, and smart preference-based filtering features.',
    ],
    skills: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'OAuth2',
      'MySQL',
      'Thymeleaf',
      'Tailwind CSS',
    ],
  },
];
