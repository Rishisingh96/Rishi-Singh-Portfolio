import emailAIReplyLogo from '../assets/work_logo/EmailAIReply.png';
import roomUnityLogo from '../assets/work_logo/RoomUnity.png';
import bazzaroLogo from '../assets/work_logo/Bazzaroapp.png';
import quizAppLogo from '../assets/work_logo/Quizapp.png';
import electronicStoreLogo from '../assets/work_logo/ElectronicStore.png';

export const projectCategories = [
  'All',
  'Full Stack & AI',
  'Client & Web Platforms',
  'Java & Spring Boot',
];

export const projects = [
  {
    id: 'skillbridge-lms',
    initials: 'SB',
    title: 'SkillBridge LMS',
    category: 'Full Stack & AI',
    status: 'Completed',
    shortDescription:
      'Full-stack MERN Learning Management System with HLS video streaming, real-time Socket.IO messaging, Razorpay payments, and Google Gemini AI.',
    description:
      'A production-structured Learning Management System built with React, Node.js, Express, and MongoDB. Combines adaptive HLS video playback via FFmpeg, real-time Socket.IO communication, Razorpay checkout, Cloudinary media storage, PDF certificate/document generation, and Google Gemini AI assistance.',
    architecture:
      'Separated React (Vite + Redux Toolkit + TanStack Query) frontend and Node.js/Express REST + Socket.IO backend backed by MongoDB, Cloudinary, and FFmpeg HLS media processing.',
    contribution:
      'Architected and built full-stack modules across React, Express, MongoDB, video streaming, real-time sockets, payments, and AI integration with Vitest/Playwright test coverage.',
    features: [
      'Adaptive HLS video streaming pipeline powered by FFmpeg and HLS.js',
      'Real-time interactions with Socket.IO and course analytics via Recharts',
      'Razorpay payment integration, Cloudinary uploads, and PDFKit generation',
      'Google Gemini AI integration alongside JWT cookie authentication',
    ],
    tags: [
      'React.js',
      'Redux Toolkit',
      'TanStack Query',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Gemini API',
      'Tailwind CSS',
    ],
    image: null,
    github: 'https://github.com/Rishisingh96/SkillBridge-LMS',
    webapp: 'https://skillbridgelearnbyrishi.vercel.app/',
  },
  {
    id: 'studionest',
    initials: 'SN',
    title: 'StudioNest',
    category: 'Full Stack & AI',
    status: 'Completed',
    shortDescription:
      'TypeScript full-stack e-commerce and studio printing platform with Razorpay payments, Cloudinary uploads, and Google Gemini AI support.',
    description:
      'A full-stack e-commerce and multi-service printing platform built with React, Redux Toolkit, TypeScript, Node.js, and Express. Supports product orders, document/photo/album/custom gift printing, Razorpay and QR payments, Nodemailer notifications, and Gemini AI customer support.',
    architecture:
      'TypeScript Express REST API validated with Zod and backed by MongoDB/Mongoose (with Prisma schema support), JWT auth, Cloudinary storage, and a React + Redux Toolkit frontend.',
    contribution:
      'Engineered backend TypeScript REST services, Razorpay/QR payment flows, Cloudinary upload pipelines, Gemini AI chat integration, and React/Redux frontend modules.',
    features: [
      'E-commerce catalog, shopping cart, and order management workflows',
      'Dedicated studio services for documents, photo prints, albums, and custom gifts',
      'Razorpay + QR payments, Cloudinary media storage, and Nodemailer notifications',
      'Intelligent customer support powered by Google Gemini AI',
    ],
    tags: [
      'React.js',
      'TypeScript',
      'Redux Toolkit',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Gemini API',
    ],
    image: null,
    github: 'https://github.com/Rishisingh96/StudioNest-Application',
    webapp: null,
  },
  {
    id: 'mahabharat-path-epaper',
    initials: 'MP',
    title: 'Mahabharat Path ePaper',
    category: 'Client & Web Platforms',
    status: 'Client Project',
    shortDescription:
      'Digital ePaper publishing platform developed at Webix Infotech using Next.js and Python FastAPI.',
    description:
      'A digital newspaper and ePaper platform built for online publication reading and edition management, pairing a Next.js frontend with a Python FastAPI backend.',
    architecture:
      'Decoupled Next.js web frontend communicating with a high-performance Python FastAPI REST backend.',
    contribution:
      'Developed full-stack features across the Next.js frontend and FastAPI backend as part of the Webix Infotech engineering team.',
    features: [
      'Digital ePaper edition browsing and reader interface',
      'FastAPI backend endpoints for edition and content delivery',
      'SEO-friendly Next.js routing and responsive layout',
    ],
    tags: ['Next.js', 'React.js', 'Python', 'FastAPI', 'Tailwind CSS', 'REST APIs'],
    image: null,
    github: null,
    webapp: null,
  },
  {
    id: 'battery-business-platform',
    initials: 'BB',
    title: 'Battery Business Platform',
    category: 'Client & Web Platforms',
    status: 'Client Project',
    shortDescription:
      'Client web platform built at Webix Infotech to manage battery business workflows and digital operations.',
    description:
      'A dedicated client platform developed during tenure at Webix Infotech to support product management, customer/dealer workflows, and business operations for a battery enterprise.',
    architecture: null,
    contribution:
      'Built full-stack application modules, API integrations, and responsive UI screens for client operations.',
    features: [
      'Business workflow management and structured data views',
      'Responsive web interface for desktop and mobile users',
      'Backend API integration for catalog and operational records',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Tailwind CSS', 'REST APIs'],
    image: null,
    github: null,
    webapp: null,
  },
  {
    id: 'digichakshu',
    initials: 'DC',
    title: 'DigiChakshu / Digital Sathi',
    category: 'Client & Web Platforms',
    status: 'Client Project',
    shortDescription:
      'Banking and financial utility application featuring 33 financial calculators, Digizone, location services, and bulk upload modules.',
    description:
      'A comprehensive banking and financial services application developed at Webix Infotech, combining 33 interactive financial calculators and tools with Digizone, location-based service lookup, and bulk upload capabilities.',
    architecture:
      'Full-stack web architecture integrating modular financial calculation utilities, location services, and bulk data ingestion APIs.',
    contribution:
      'Developed and integrated 33 financial calculators and tools, Digizone features, location services, and bulk upload workflows.',
    features: [
      '33 interactive financial calculators and planning tools',
      'Digizone module and location services integration',
      'Bulk upload support for streamlined data processing',
    ],
    tags: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'PostgreSQL', 'REST APIs'],
    image: null,
    github: null,
    webapp: null,
  },
  {
    id: 'garima-studio-multiservice',
    initials: 'GS',
    title: 'Garima Studio Multiservice Website',
    category: 'Client & Web Platforms',
    status: 'Completed',
    shortDescription:
      'Modern Next.js and TypeScript multiservice studio web application with Radix UI components, form validation, and EmailJS inquiry integration.',
    description:
      'A responsive business and multiservice studio website built with Next.js, TypeScript, and Tailwind CSS, featuring accessible Radix UI components, React Hook Form + Zod schema validation, and EmailJS client inquiry handling.',
    architecture:
      'Next.js App Router frontend in TypeScript with Tailwind CSS, Radix UI primitives, Zod form validation, and EmailJS contact integration deployed on Vercel.',
    contribution:
      'Built and deployed the responsive Next.js TypeScript frontend, interactive service showcase, and validated EmailJS contact workflows.',
    features: [
      'Responsive Next.js + TypeScript UI with Radix UI & Tailwind CSS',
      'Type-safe form validation using React Hook Form and Zod',
      'Direct service inquiry handling via EmailJS and Vercel Analytics',
    ],
    tags: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Zod', 'EmailJS'],
    image: null,
    github: 'https://github.com/Rishisingh96/garima-studio-multiservice-website',
    webapp: 'https://v0-garima-studio-multiservice.vercel.app',
  },
  {
    id: 'smart-cctv-ai',
    initials: 'SC',
    title: 'Smart CCTV AI',
    category: 'Full Stack & AI',
    status: 'In Progress',
    shortDescription:
      'Computer-vision CCTV monitoring system built with Python FastAPI, YOLOv8, OpenCV, and PostgreSQL to solve real-world farm security challenges.',
    description:
      'An in-progress AI surveillance and detection system designed to help farmers monitor fields and property using YOLOv8 object detection and OpenCV video processing backed by a FastAPI + PostgreSQL/Alembic backend.',
    architecture:
      'Python FastAPI + Uvicorn backend integrating Ultralytics YOLOv8 and OpenCV detection pipelines with SQLAlchemy, Alembic migrations, and PostgreSQL storage.',
    contribution:
      'Developing the YOLOv8/OpenCV detection pipeline, FastAPI endpoints, SQLAlchemy/Alembic database layer, and automated pytest test suite.',
    features: [
      'Real-time object detection pipeline using Ultralytics YOLOv8 and OpenCV',
      'FastAPI + Uvicorn REST backend with Pydantic configuration',
      'PostgreSQL persistence managed via SQLAlchemy and Alembic migrations',
    ],
    tags: ['Python', 'FastAPI', 'YOLOv8', 'OpenCV', 'PostgreSQL', 'SQLAlchemy', 'Pytest'],
    image: null,
    github: 'https://github.com/Rishisingh96/Smart-CCTV-AI',
    webapp: null,
  },
  {
    id: 'smart-email-assistant',
    initials: 'SE',
    title: 'Smart Email Assistant',
    category: 'Full Stack & AI',
    status: 'Completed',
    shortDescription:
      'AI-powered email reply generator integrating with Gmail via a Chrome Extension, Spring Boot backend, and Google Gemini API.',
    description:
      'An AI-powered email assistant that integrates with Gmail through a Chrome extension to generate professional, context-aware email replies with selectable tone, backed by Spring Boot and the Google Gemini API.',
    architecture:
      'Three-part setup: Chrome Extension + React test UI sending email context and tone over REST to a Spring Boot backend integrated with the Google Gemini API.',
    contribution:
      'Built the Spring Boot REST controller and Gemini service integration, the React testing interface, and the Chrome extension workflow.',
    features: [
      'Context-aware AI email reply generation via Google Gemini API',
      'Tone selection support (e.g., Professional) inside Gmail and web UI',
      'Spring Boot REST API backend with React testing interface',
    ],
    tags: ['Java', 'Spring Boot', 'Gemini API', 'REST APIs', 'React.js', 'Chrome Extension'],
    image: emailAIReplyLogo,
    github: 'https://github.com/Rishisingh96/Smart-Email-Assistant-App',
    webapp: null,
  },
  {
    id: 'roomunity',
    initials: 'RU',
    title: 'RoomUnity',
    category: 'Java & Spring Boot',
    status: 'Completed',
    shortDescription:
      'Full-stack room partner and PG/hostel finder web application with OAuth2 login, email verification, and smart filters.',
    description:
      'A full-stack room partner and PG/hostel finder web application built during training at Ypsilon IT Solutions, enabling users to find compatible roommates using lifestyle filters, OAuth2 login, and verified profiles.',
    architecture:
      'Server-rendered Spring Boot MVC application with Spring Security (Google/GitHub OAuth2), MySQL persistence, Cloudinary media storage, and Thymeleaf + Tailwind CSS views.',
    contribution:
      'Developed backend controllers, security/OAuth2 configuration, smart filtering queries, and responsive frontend templates.',
    features: [
      'Google and GitHub OAuth2 authentication with email verification',
      'Smart roommate and PG/hostel filtering based on preferences',
      'Cloudinary image upload and privacy-conscious contact flow',
    ],
    tags: ['Java', 'Spring Boot', 'Spring Security', 'OAuth2', 'MySQL', 'Thymeleaf', 'Tailwind CSS'],
    image: roomUnityLogo,
    github: 'https://github.com/Rishisingh96/RoomParterFinderApp',
    webapp: null,
  },
  {
    id: 'bazaaro',
    initials: 'BZ',
    title: 'Bazaaro',
    category: 'Java & Spring Boot',
    status: 'Completed',
    shortDescription:
      'Full-stack e-commerce application backend and API suite featuring User, Product, Category, Seller, Cart, Coupon, and Order modules.',
    description:
      'An enterprise-style e-commerce application built with Spring Boot, MySQL, and React, providing JWT and Google OAuth authentication, RBAC, product filtering, coupon and home category services, and Swagger API docs.',
    architecture:
      'Layered Spring Boot REST API backed by MySQL and Hibernate/JPA with JWT & OAuth2 security and React frontend integration.',
    contribution:
      'Engineered multi-module Spring Boot backend services, SQL schema fixes, coupon/category services, and authentication flows.',
    features: [
      'User, Seller, Product, Category, Coupon, Cart, and Order modules',
      'JWT and Google OAuth authentication with role-based access control',
      'Product filtering, sorting, and Swagger API documentation',
    ],
    tags: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'OAuth2', 'MySQL', 'React.js', 'REST APIs'],
    image: bazzaroLogo,
    github: 'https://github.com/Rishisingh96/Bazaaro-app',
    webapp: null,
  },
  {
    id: 'quiz-application-microservices',
    initials: 'QA',
    title: 'Quiz Application (Microservices)',
    category: 'Java & Spring Boot',
    status: 'Completed',
    shortDescription:
      'Microservices-based quiz platform separating Quiz and Question services with Eureka service discovery and inter-service REST communication.',
    description:
      'A Java microservices project built with Spring Boot that decouples quiz management and question bank responsibilities into independent scalable services registered with Netflix Eureka.',
    architecture:
      'Microservices architecture using Spring Boot, Eureka Service Registry, and RESTful inter-service communication across Quiz-Service and Question-Service instances backed by MySQL.',
    contribution:
      'Designed service boundaries, configured Eureka discovery across multiple service instances, and implemented REST APIs.',
    features: [
      'Independent Question-Service and Quiz-Service microservices',
      'Service registration and discovery via Eureka server',
      'Inter-service REST communication and MySQL persistence',
    ],
    tags: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'MySQL'],
    image: quizAppLogo,
    github: 'https://github.com/Rishisingh96/Quiz-Application-Microservices-Project-',
    webapp: null,
  },
  {
    id: 'electronic-store-app',
    initials: 'ES',
    title: 'Electronic Store App',
    category: 'Java & Spring Boot',
    status: 'Completed',
    shortDescription:
      'E-commerce RESTful API with 6 core modules, JWT + Google login, refresh tokens, RBAC, Swagger UI, and React Axios integration.',
    description:
      'An e-commerce backend and React integration project implementing User, Product, Category, Role, Order, and Cart modules with Spring Boot, MySQL, JWT refresh tokens, Google OAuth, and OpenAPI/Swagger documentation.',
    architecture:
      'Spring Boot RESTful backend with OpenAPI 3.0 (Swagger UI), Spring Security JWT + refresh token flow, MySQL database, and React + Axios client.',
    contribution:
      'Built the 6-module RESTful backend, authentication/refresh token controllers, Swagger documentation, and React API integration.',
    features: [
      '6 core modules: User, Product, Category, Role, Order, and Cart',
      'JWT access/refresh tokens, Google login, and RBAC security',
      'Interactive Swagger (OpenAPI 3.0) API documentation',
    ],
    tags: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'OAuth2', 'MySQL', 'Swagger', 'React.js'],
    image: electronicStoreLogo,
    github: 'https://github.com/Rishisingh96/Electronic-Store-App',
    webapp: null,
  },
];
