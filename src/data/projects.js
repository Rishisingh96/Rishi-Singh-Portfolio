import skillBridgeLogo from '../assets/work_logo/SkillBridgeLMS.png';
import studioNestLogo from '../assets/work_logo/StudioNest.png';
import garimaStudioLogo from '../assets/work_logo/GarimaStudio.png';
import roomUnityLogo from '../assets/work_logo/RoomUnity.png';
import smartCctvLogo from '../assets/work_logo/SmartCCTVAI.png';
import emailAIReplyLogo from '../assets/work_logo/EmailAIReply.png';
import bazzaroLogo from '../assets/work_logo/Bazzaroapp.png';
import quizAppLogo from '../assets/work_logo/Quizapp.png';
import electronicStoreLogo from '../assets/work_logo/ElectronicStore.png';
import digiChakshuLogo from '../assets/work_logo/DigiChakshu.png';
import batteryPlatformLogo from '../assets/work_logo/BatteryPlatform.png';
import accountingSoftwareLogo from '../assets/work_logo/AcountingSoftware.png';

export const projectGroups = [
  {
    id: 'all',
    label: 'All Projects',
  },
  {
    id: 'personal',
    label: 'Personal Projects',
    title: 'Personal Projects',
    subtitle:
      'Independent full-stack, AI/computer-vision, and Java Spring Boot applications built end-to-end with live deployments and open-source repositories.',
  },
  {
    id: 'company',
    label: 'Company Production & Client Projects',
    title: 'Company Production & Client Projects',
    subtitle:
      'Production web applications, client platforms, and enterprise systems delivered during my full-stack engineering tenure at Webix Infotech.',
  },
];

export const projects = [
  // ==========================================
  // 1. PERSONAL PROJECTS (Requested Sequence)
  // ==========================================
  {
    id: 'skillbridge-lms',
    group: 'personal',
    tier: 'Featured Full Stack + AI',
    initials: 'SB',
    title: 'SkillBridge LMS',
    category: 'MERN Stack & AI',
    period: 'Mar 2026 – Jun 2026',
    status: 'Live',
    shortDescription:
      'Production-ready MERN LMS with Admin/Instructor/Student dashboards, 100+ REST APIs, HLS video streaming, Socket.IO chat, Razorpay payments, and a Gemini AI chatbot.',
    description:
      'A production-ready Learning Management System built on the MERN stack featuring dedicated Admin, Instructor, and Student dashboards for courses, enrollment, lectures, progress tracking, certificates, and analytics. Powered by 100+ REST APIs with JWT, Google OAuth2, OTP, and RBAC, plus Razorpay payments, Cloudinary/Multer uploads, Nodemailer, PDFKit certificates, Socket.IO instructor–student chat, quiz unlocking after video completion, and a Gemini-powered AI chatbot with conversation history.',
    architecture:
      'Decoupled React (Redux Toolkit + TanStack Query + HLS.js) frontend communicating with a Node.js/Express REST & Socket.IO backend, MongoDB persistence, FFmpeg HLS transcoding, and Vitest + Supertest automated test coverage.',
    contribution:
      'Designed and built the full-stack platform including 100+ REST endpoints, auth/RBAC, Razorpay & enrollment flows, real-time chat, Gemini AI tutor, and automated Vitest + Supertest test suites.',
    features: [
      'Role-based Admin, Instructor, and Student dashboards covering courses, lectures, progress, certificates, and analytics',
      '100+ REST APIs secured with JWT, Google OAuth2, OTP verification, and role-based authorization',
      'Razorpay checkout, Cloudinary/Multer media uploads, Nodemailer emails, and PDFKit certificate generation',
      'Socket.IO real-time instructor–student chat and automatic quiz unlocking after video completion',
      'Gemini-powered AI chatbot with persistent conversation history',
      'Automated Vitest + Supertest suite covering auth, RBAC, payments, and enrollment flows',
    ],
    tags: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'OAuth2',
      'Socket.IO',
      'Razorpay',
      'Gemini API',
      'Tailwind CSS',
    ],
    image: skillBridgeLogo,
    github: 'https://github.com/Rishisingh96/SkillBridge-LMS',
    webapp: 'https://skillbridgelearnbyrishi.vercel.app/',
  },
  {
    id: 'studionest',
    group: 'personal',
    tier: 'Featured Full Stack (TypeScript)',
    initials: 'SN',
    title: 'StudioNest',
    category: 'TypeScript Full Stack + AI',
    status: 'Live',
    shortDescription:
      'Full-stack TypeScript e-commerce and studio services platform with custom printing, photo albums, 17+ REST modules, Razorpay payments, and Gemini AI chatbot.',
    description:
      'A multi-service e-commerce and studio services platform built with a full TypeScript stack supporting custom printing, photo albums, and document services. Includes 17+ REST route modules with Express middleware, JWT authentication, role-based admin/user access, Mongoose models, analytics dashboard, order history, PDF parsing, email notifications, Razorpay payments, Cloudinary uploads, and a Gemini AI chatbot with Redux Toolkit cart state.',
    architecture:
      'Full TypeScript MERN architecture: React + Redux Toolkit + React Router frontend (deployed on Vercel) paired with an Express + Mongoose REST backend (deployed on Render) integrating Razorpay, Cloudinary, PDF parsing, and Gemini AI.',
    contribution:
      'Engineered the end-to-end TypeScript frontend and backend, 17+ REST route modules, role-based access control, Razorpay checkout, PDF parsing, and Gemini AI support assistant.',
    features: [
      'Multi-service e-commerce platform for custom printing, photo albums, event prints, and document services',
      '17+ modular TypeScript REST API route modules with Express middleware, JWT auth, and admin/user RBAC',
      'Analytics dashboard, order history tracking, PDF parsing, and automated email notifications',
      'Razorpay payment gateway, Cloudinary media uploads, and Redux Toolkit cart state management',
      'Built-in Google Gemini AI chatbot for customer service and studio guidance',
    ],
    tags: [
      'TypeScript',
      'React.js',
      'Redux Toolkit',
      'React Router',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Razorpay',
      'Gemini API',
    ],
    image: studioNestLogo,
    github: 'https://github.com/Rishisingh96/StudioNest-Application',
    webapp: 'https://studionest-application.vercel.app/',
  },
  {
    id: 'garima-studio-multiservice',
    group: 'personal',
    tier: 'Next.js + TypeScript',
    initials: 'GS',
    title: 'Garima Studio Multiservice Website',
    category: 'Next.js & TypeScript',
    status: 'Live',
    shortDescription:
      'Modern Next.js and TypeScript multiservice creative studio web application with service showcase, portfolio, booking CTA, Zod validation, and EmailJS integration.',
    description:
      'A responsive creative and multiservice studio web platform built using Next.js, React, TypeScript, and Tailwind CSS. Features an editorial hero experience, service showcase, portfolio section, booking call-to-action, accessible Radix UI primitives, React Hook Form + Zod validation, EmailJS inquiry delivery, and WhatsApp quick contact.',
    architecture:
      'Next.js App Router application written in TypeScript with Tailwind CSS, Radix UI components, React Hook Form + Zod schema validation, and EmailJS client integration hosted on Vercel.',
    contribution:
      'Designed, built, and deployed the responsive Next.js TypeScript application, interactive service/portfolio sections, and validated contact booking workflows.',
    features: [
      'Responsive Next.js + TypeScript UI crafted with Tailwind CSS and Radix UI primitives',
      'Dedicated Services, Portfolio, Contact, and Book Now navigation flows',
      'Type-safe inquiry form validation powered by React Hook Form and Zod',
      'EmailJS inquiry delivery and quick WhatsApp customer engagement',
    ],
    tags: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Zod', 'EmailJS'],
    image: garimaStudioLogo,
    github: 'https://github.com/Rishisingh96/garima-studio-multiservice-website',
    webapp: 'https://v0-garima-studio-multiservice.vercel.app/',
  },
  {
    id: 'roomunity',
    group: 'personal',
    tier: 'Java Full Stack',
    initials: 'RU',
    title: 'RoomUnity',
    category: 'Spring Boot + React',
    status: 'Completed',
    shortDescription:
      'Roommate-matching and nearby verified PG/hostel finder web application with Spring Boot REST APIs, Google/GitHub OAuth2 login, and smart lifestyle filters.',
    description:
      'A full-stack roommate-matching and PG/hostel discovery web application built with Java, Spring Boot, MySQL, React, Thymeleaf, and Tailwind CSS. Features smart compatibility filters, nearby PG suggestions, Google/GitHub OAuth2 login, email verification, Cloudinary uploads, and privacy-focused WhatsApp, phone, or email connections.',
    architecture:
      'Spring Boot backend with Spring Security (OAuth2 Google & GitHub login), REST APIs, MySQL & MongoDB persistence, Cloudinary media storage, and React / Thymeleaf + Tailwind CSS UI.',
    contribution:
      'Built backend Spring Boot services, OAuth2 security configuration, smart preference filtering, nearby PG/hostel queries, and responsive frontend screens.',
    features: [
      'Smart roommate compatibility filters and nearby verified PG/hostel suggestions',
      'Secure authentication with Google and GitHub OAuth2 login plus email verification',
      'Cloudinary profile/room image uploads and privacy-conscious contact sharing',
      'Light/Dark theme toggle, Find Partner, Find near PG/Hostel, and Admin Panel views',
    ],
    tags: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'OAuth2',
      'MySQL',
      'MongoDB',
      'React.js',
      'Thymeleaf',
      'Tailwind CSS',
    ],
    image: roomUnityLogo,
    github: 'https://github.com/Rishisingh96/RoomParterFinderApp',
    webapp: null,
  },
  {
    id: 'smart-cctv-ai',
    group: 'personal',
    tier: 'AI & Computer Vision',
    initials: 'SC',
    title: 'Smart CCTV AI',
    category: 'Agentic AI & Computer Vision',
    status: 'In Progress',
    shortDescription:
      'AI-powered CCTV security system using OpenCV, YOLO, ByteTrack, FastAPI, PostgreSQL, and a LangGraph AI Agent for intrusion detection and automated alerts.',
    description:
      'An AI-powered security and surveillance system engineered to protect farms and properties with real-time human detection, multi-object tracking, and custom polygon restricted-zone intrusion alerts. Integrates an Agentic AI workflow using LangGraph for intelligent security decisions and automated WhatsApp, SMS, and voice-call alerting.',
    architecture:
      'Python FastAPI + SQLAlchemy + Alembic + PostgreSQL backend paired with OpenCV, Ultralytics YOLO, and ByteTrack vision pipelines and a LangGraph decision-making alert agent.',
    contribution:
      'Building the custom-zone intrusion detection pipeline, YOLO + ByteTrack tracking, FastAPI/PostgreSQL storage layer, and LangGraph multi-channel alert agent.',
    features: [
      'Real-time human detection and tracking powered by OpenCV, YOLO, and ByteTrack',
      'Interactive custom polygon restricted-zone monitoring with live intrusion detection',
      'LangGraph AI Agent for intelligent escalation and security decision-making',
      'Automated WhatsApp, SMS, and voice-call alert integrations with FastAPI + PostgreSQL backend',
    ],
    tags: [
      'Python',
      'OpenCV',
      'YOLO',
      'ByteTrack',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'LangGraph',
    ],
    image: smartCctvLogo,
    github: 'https://github.com/Rishisingh96/Smart-CCTV-AI',
    webapp: null,
  },
  {
    id: 'smart-email-assistant',
    group: 'personal',
    tier: 'AI + Spring Boot',
    initials: 'SE',
    title: 'Smart Email Assistant',
    category: 'Java Spring Boot + Gemini AI',
    status: 'Completed',
    shortDescription:
      'AI-powered email reply generator integrating with Gmail via a Chrome Extension, Spring Boot backend, React testing UI, and Google Gemini API.',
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
    id: 'bazaaro',
    group: 'personal',
    tier: 'Java Full Stack',
    initials: 'BZ',
    title: 'Bazaaro',
    category: 'Spring Boot + React',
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
    group: 'personal',
    tier: 'Java Microservices',
    initials: 'QA',
    title: 'Quiz Application (Microservices)',
    category: 'Spring Boot Microservices',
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
    group: 'personal',
    tier: 'Java Full Stack',
    initials: 'ES',
    title: 'Electronic Store App',
    category: 'Spring Boot + React',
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

  // ==============================================================
  // 2. COMPANY PRODUCTION & CLIENT PROJECTS (Requested Sequence)
  // ==============================================================
  {
    id: 'tenderlyyours-restaurant',
    group: 'company',
    subGroup: 'Web & Client Projects',
    tier: 'Client Static Web Project',
    initials: 'TY',
    title: 'TenderlyYours — Restaurant Menu Website',
    category: 'Webix Infotech • Static Web',
    status: 'Client Project',
    shortDescription:
      'Responsive static restaurant menu website crafted for a dining client with categorized dishes, clear pricing presentation, and mobile-first browsing.',
    description:
      'A responsive static restaurant menu website built for a hospitality client during my work at Webix Infotech. Designed for fast loading and effortless mobile scanning so diners can browse categorized food/beverage sections, view dish descriptions and pricing clearly, and connect with the restaurant from any device.',
    architecture:
      'Lightweight static responsive web architecture optimized for instant page loads, clean semantic markup, and mobile-first menu navigation.',
    contribution:
      'Designed and built the complete responsive UI, categorized digital menu layout, dish presentation cards, and mobile navigation experience.',
    features: [
      'Categorized restaurant menu showcase with clean dish descriptions and structured pricing',
      'Mobile-first responsive layout tailored for quick QR/tabletop menu browsing',
      'Fast-loading static frontend with accessible typography and visual hierarchy',
      'Clean brand presentation with contact and restaurant location/inquiry details',
    ],
    tags: ['React.js', 'Tailwind CSS', 'JavaScript', 'Responsive UI', 'SEO'],
    image: null,
    github: null,
    webapp: null,
  },
  {
    id: 'mahabharat-path-epaper',
    group: 'company',
    subGroup: 'Web & Client Projects',
    tier: 'Production Live • ePaper',
    initials: 'MP',
    title: 'Mahabharat Path ePaper',
    category: 'Webix Infotech • Next.js + FastAPI',
    status: 'Live',
    shortDescription:
      'Live digital newspaper ePaper platform built with Next.js and Python FastAPI featuring edition-wise weekly editions, an online reader, and SEO optimization.',
    description:
      'The production Mahabharat Path ePaper publishing platform developed at Webix Infotech using Next.js and Python FastAPI. Supports edition-wise weekly newspaper publications, an interactive online ePaper reader, and SEO-focused page delivery for search discoverability.',
    architecture:
      'SEO-focused Next.js frontend communicating with a Python FastAPI REST backend for edition indexing, publication pages, and reader delivery.',
    contribution:
      'Built the Next.js frontend and FastAPI backend endpoints for weekly edition-wise publishing, online reader experience, and technical SEO.',
    features: [
      'Edition-wise weekly newspaper archive and publication browsing',
      'Interactive online ePaper reader optimized for desktop and mobile reading',
      'SEO-focused Next.js routing, metadata structure, and fast content delivery',
      'High-performance Python FastAPI backend powering edition APIs',
    ],
    tags: ['Next.js', 'React.js', 'Python', 'FastAPI', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    image: null,
    github: null,
    webapp: 'https://epaper.mahabharatpath.com/',
  },
  {
    id: 'automotive-client-platform',
    group: 'company',
    subGroup: 'Web & Client Projects',
    tier: 'Live Client Platform',
    initials: 'AC',
    title: 'Automotive Client Platform (Car Project)',
    category: 'Webix Infotech • React + TypeScript',
    status: 'Client Project',
    shortDescription:
      'Live automotive client web platform built with React and TypeScript, enhanced with new features, production bug fixes, and performance improvements.',
    description:
      'Ongoing full-stack engineering contribution on a live automotive client platform at Webix Infotech using React and TypeScript, delivering new feature modules, resolving production issues under tight client deadlines, and improving application responsiveness and reliability.',
    architecture:
      'React + TypeScript frontend paired with modular backend REST APIs.',
    contribution:
      'Implemented client-requested features in React and TypeScript, diagnosed and resolved live production bugs, and delivered frontend and API performance optimizations.',
    features: [
      'New feature delivery aligned with live automotive business workflows',
      'Production bug triage and rapid stability fixes under tight deadlines',
      'Performance optimization across React + TypeScript UI rendering and API data fetching',
    ],
    tags: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'REST APIs', 'Tailwind CSS'],
    image: null,
    github: null,
    webapp: null,
  },
  {
    id: 'b2b-accounting-software',
    group: 'company',
    subGroup: 'Enterprise & Flagship Platforms',
    tier: 'Production Live • Enterprise',
    initials: 'B2B',
    title: 'B2B Accounting Software',
    category: 'Webix Infotech • Wholesale ERP',
    status: 'Live',
    shortDescription:
      'Live B2B accounting and financial dashboard for wholesale businesses covering Sales, Purchase, Expenses, Inventory, GST, Reports, RBAC, JWT, and Socket.IO.',
    description:
      'A live B2B accounting and financial operations platform developed at Webix Infotech for wholesale businesses. Features an interactive financial dashboard, Quick Start Sell & Purchase flows, Expenses, Sales, Purchase, Accounts, Inventory, GST, bilingual English/Hindi support, and Reports — backed by MongoDB, JWT authentication, Role-Based Access Control (RBAC), and real-time Socket.IO updates.',
    architecture:
      'Full-stack MERN + TypeScript architecture using React on the frontend and Node.js, Express.js, and MongoDB on the backend, secured with JWT + RBAC and Socket.IO real-time events.',
    contribution:
      'Developed full-stack accounting modules covering financial dashboard analytics, billing, sales/purchase, inventory, GST, reporting, RBAC, JWT auth, and real-time Socket.IO features.',
    features: [
      'Financial Dashboard with Today’s Sales, Total Invoices, Customers, Monthly Revenue, and Expense Overview charts',
      'End-to-end modules for Expenses, Sales, Purchase, Accounts, Inventory, GST, and Reports',
      'Quick Start Sell and Quick Start Purchase workflows with bilingual English/Hindi interface',
      'Backend security and real-time layer powered by JWT, RBAC, MongoDB, and Socket.IO',
    ],
    tags: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'RBAC',
      'Socket.IO',
      'REST APIs',
    ],
    image: accountingSoftwareLogo,
    github: null,
    webapp: 'https://accounting.webixinfotech.com/',
  },
  {
    id: 'digichakshu',
    group: 'company',
    subGroup: 'Enterprise & Flagship Platforms',
    tier: 'Production Live • FinTech + AI',
    initials: 'DC',
    title: 'DigiChakshu',
    category: 'Webix Infotech • Banking, AI & Voice',
    status: 'Live',
    shortDescription:
      'Live banking & AI digital assistant platform featuring 33 financial calculators, Gemini API AI + voice capabilities, Digizone, RBAC, JWT, Socket.IO, and MongoDB.',
    description:
      'A large-scale banking and digital assistant web platform (digichakshu.in) built at Webix Infotech, offering bilingual English/Hindi experiences across Banking, Insurance, Markets, Government, and Education. Built 33 interactive financial calculators and tools, Digizone, location services, bulk upload service, AI and voice capabilities powered by the Gemini API, alongside JWT authentication, RBAC, Socket.IO real-time features, and MongoDB persistence.',
    architecture:
      'Full-stack React, Node.js, Express.js, and MongoDB platform integrating Gemini API AI & voice assistance, JWT + RBAC security, Socket.IO real-time capabilities, location services, and bulk upload APIs.',
    contribution:
      'Engineered 33 interactive financial calculators and tools, integrated Gemini API AI and voice capabilities, built Digizone, location services, bulk upload workflows, and backend JWT/RBAC/Socket.IO modules.',
    features: [
      '33 interactive financial calculators and planning tools for banking and investment decisions',
      'AI assistant and voice capabilities powered by the Google Gemini API',
      'Digizone module, location services, and bulk upload service for operational workflows',
      'Secure backend with JWT authentication, RBAC, Socket.IO real-time updates, and MongoDB',
    ],
    tags: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Gemini API',
      'JWT',
      'RBAC',
      'Socket.IO',
      'Tailwind CSS',
    ],
    image: digiChakshuLogo,
    github: null,
    webapp: 'https://digichakshu.in/',
  },
  {
    id: 'diamond-battery-platform',
    group: 'company',
    subGroup: 'Enterprise & Flagship Platforms',
    tier: 'Production Live • Client Platform',
    initials: 'DB',
    title: 'Diamond Batteries — Battery Business Platform',
    category: 'Webix Infotech • Operations Dashboard',
    status: 'Live',
    shortDescription:
      'Completed & live end-to-end Battery Management System tracking claims, BOR/WNA, faulty units, multi-shop operations, RBAC, JWT auth, and real-time Socket.IO updates.',
    description:
      'A completed and live end-to-end client Battery Management System (Diamond Batteries) owned from initial requirements gathering and direct client communication through full-stack implementation. Provides a centralized role-based admin operations dashboard tracking Total Batteries, BOR/WNA returns, Faulty/P.H.P.D.H/A.P.D.H units, Down, Pending inspections, MultiShop Management, Company & Customer records, claim serial number search, JWT auth, RBAC, and real-time Socket.IO updates.',
    architecture:
      'Full-stack web application featuring a React + TypeScript operations dashboard and Node.js/Express REST API secured with JWT and RBAC, plus Socket.IO real-time updates.',
    contribution:
      'Owned the project end-to-end at Webix Infotech — led client requirement discussions, designed workflows, and built the complete React frontend dashboard and Node.js/Express backend with RBAC, JWT, and Socket.IO.',
    features: [
      'Centralized Batteries Overview dashboard tracking Total Battery, BOR/WNA, Faulty, Down, and Pending inspections',
      'Instant search by Claim No. or Claim Battery Serial Number with Super Admin RBAC controls',
      'Battery Management workflows (Battery List, BOR/WNA, Faulty tracking, Overall Status) and MultiShop Management',
      'Backend security and live updates powered by JWT authentication, RBAC, and Socket.IO',
    ],
    tags: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'JWT',
      'RBAC',
      'Socket.IO',
      'Tailwind CSS',
      'REST APIs',
    ],
    image: batteryPlatformLogo,
    github: null,
    webapp: 'https://stagebattery.webixinfotech.in/login',
  },
];
