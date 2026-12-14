import javascriptLogo from '../assets/tech_logo/javascript.png';
import typescriptLogo from '../assets/tech_logo/typescript.png';
import pythonLogo from '../assets/tech_logo/python.png';
import javaLogo from '../assets/tech_logo/java.png';
import reactjsLogo from '../assets/tech_logo/reactjs.png';
import nextjsLogo from '../assets/tech_logo/nextjs.png';
import reduxLogo from '../assets/tech_logo/redux.png';
import tailwindcssLogo from '../assets/tech_logo/tailwindcss.png';
import nodejsLogo from '../assets/tech_logo/nodejs.png';
import expressLogo from '../assets/tech_logo/express.png';
import springbootLogo from '../assets/tech_logo/springboot.png';
import mongodbLogo from '../assets/tech_logo/mongodb.png';
import postgreLogo from '../assets/tech_logo/postgre.png';
import mysqlLogo from '../assets/tech_logo/mysql.png';
import gitLogo from '../assets/tech_logo/git.png';
import postmanLogo from '../assets/tech_logo/postman.png';

export const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', logo: javascriptLogo, iconKey: 'code' },
      { name: 'TypeScript', logo: typescriptLogo, iconKey: 'code' },
      { name: 'Python', logo: pythonLogo, iconKey: 'code' },
      { name: 'Java', logo: javaLogo, iconKey: 'code' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', logo: reactjsLogo, iconKey: 'layers' },
      { name: 'Next.js', logo: nextjsLogo, iconKey: 'layers' },
      { name: 'Redux Toolkit', logo: reduxLogo, iconKey: 'layers' },
      { name: 'Zustand', logo: null, iconKey: 'layers' },
      { name: 'TanStack Query', logo: null, iconKey: 'sync' },
      { name: 'Tailwind CSS', logo: tailwindcssLogo, iconKey: 'layers' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', logo: nodejsLogo, iconKey: 'server' },
      { name: 'Express.js', logo: expressLogo, iconKey: 'server' },
      { name: 'FastAPI', logo: null, iconKey: 'zap' },
      { name: 'Spring Boot', logo: springbootLogo, iconKey: 'server' },
      { name: 'REST APIs', logo: null, iconKey: 'server' },
      { name: 'Redis', logo: null, iconKey: 'database' },
      { name: 'Microservices', level: 'Basic', logo: null, iconKey: 'layers' },
    ],
  },
  {
    title: 'Databases and ORM',
    skills: [
      { name: 'PostgreSQL', logo: postgreLogo, iconKey: 'database' },
      { name: 'MongoDB', logo: mongodbLogo, iconKey: 'database' },
      { name: 'MySQL', logo: mysqlLogo, iconKey: 'database' },
      { name: 'Prisma ORM', logo: null, iconKey: 'database' },
      { name: 'Mongoose', logo: null, iconKey: 'database' },
    ],
  },
  {
    title: 'AI and Automation',
    skills: [
      { name: 'Generative AI', logo: null, iconKey: 'cpu' },
      { name: 'Agentic AI', logo: null, iconKey: 'cpu' },
      { name: 'Gemini API', logo: null, iconKey: 'cpu' },
      { name: 'LangChain', logo: null, iconKey: 'link' },
      { name: 'LangGraph', level: 'Basic', logo: null, iconKey: 'graph' },
      { name: 'n8n', level: 'Basic', logo: null, iconKey: 'cogs' },
      { name: 'AI Tools (Claude, ChatGPT)', logo: null, iconKey: 'cpu' },
    ],
  },
  {
    title: 'Security and Real-Time',
    skills: [
      { name: 'JWT', logo: null, iconKey: 'key' },
      { name: 'OAuth2', logo: null, iconKey: 'shield' },
      { name: 'Rate Limiting', logo: null, iconKey: 'shield' },
      { name: 'Socket.IO', logo: null, iconKey: 'plug' },
    ],
  },
  {
    title: 'DevOps and Tools',
    skills: [
      { name: 'Git', logo: gitLogo, iconKey: 'tool' },
      { name: 'GitHub', logo: null, iconKey: 'github' },
      { name: 'Docker', logo: null, iconKey: 'docker' },
      { name: 'Jenkins (CI/CD)', logo: null, iconKey: 'jenkins' },
      { name: 'AWS EC2', level: 'Basic', logo: null, iconKey: 'aws' },
      { name: 'Swagger', logo: null, iconKey: 'fileCode' },
      { name: 'JUnit (Unit Testing)', logo: null, iconKey: 'check' },
      { name: 'Postman (API Testing)', logo: postmanLogo, iconKey: 'tool' },
    ],
  },
];
