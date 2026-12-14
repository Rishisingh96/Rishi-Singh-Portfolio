import {
  FaAws,
  FaCheckCircle,
  FaCogs,
  FaDocker,
  FaGithub,
  FaJenkins,
  FaKey,
  FaLayerGroup,
  FaLink,
  FaPlug,
  FaProjectDiagram,
  FaServer,
  FaShieldAlt,
  FaSyncAlt,
} from "react-icons/fa";
import { FiCode, FiCpu, FiDatabase, FiFileText, FiTool, FiZap } from "react-icons/fi";
import { skillCategories } from "../../data/skills";

const FALLBACK_ICONS = {
  code: FiCode,
  layers: FaLayerGroup,
  sync: FaSyncAlt,
  server: FaServer,
  zap: FiZap,
  database: FiDatabase,
  cpu: FiCpu,
  link: FaLink,
  graph: FaProjectDiagram,
  cogs: FaCogs,
  key: FaKey,
  shield: FaShieldAlt,
  plug: FaPlug,
  tool: FiTool,
  github: FaGithub,
  docker: FaDocker,
  jenkins: FaJenkins,
  aws: FaAws,
  fileCode: FiFileText,
  check: FaCheckCircle,
};

const SkillIcon = ({ skill }) => {
  if (skill.logo) {
    return (
      <img
        src={skill.logo}
        alt={`${skill.name} logo`}
        width={24}
        height={24}
        loading="lazy"
        decoding="async"
        className="w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0"
      />
    );
  }

  const IconComponent = FALLBACK_ICONS[skill.iconKey] || FiCode;
  return (
    <IconComponent
      className="w-4 h-4 sm:w-5 sm:h-5 text-[#a855f7] shrink-0"
      aria-hidden="true"
    />
  );
};

const Skills = () => (
  <section
    id="skills"
    className="py-20 pb-24 px-[5vw] sm:px-[6vw] md:px-[7vw] lg:px-[10vw] font-sans bg-skills-gradient clip-path-custom"
  >
    <div className="max-w-6xl mx-auto">
      {/* Section Title */}
      <div className="text-center mb-12 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">
          SKILLS
        </h2>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3" />
        <p className="text-gray-300/90 mt-4 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
          Technologies, frameworks, and tools I use to build full-stack web
          applications, scalable APIs, and AI-enabled systems.
        </p>
      </div>

      {/* Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
        {skillCategories.map((category, idx) => (
          <div
            key={category.title}
            className={`h-full bg-gray-900/90 backdrop-blur-md px-4 sm:px-7 py-6 rounded-2xl border border-white/15 shadow-[0_4px_20px_rgba(130,69,236,0.14)] hover:border-purple-500/45 transition-all duration-300 ${
              idx === skillCategories.length - 1 && skillCategories.length % 2 !== 0
                ? "md:col-span-2 md:max-w-2xl md:mx-auto md:w-full"
                : ""
            }`}
          >
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-5 text-center">
              {category.title}
            </h3>

            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2 bg-[#110e24] border border-gray-700/80 hover:border-purple-500/60 hover:-translate-y-0.5 rounded-full py-2 px-3.5 transition-all duration-200"
                >
                  <SkillIcon skill={skill} />
                  <span className="text-xs sm:text-sm text-gray-200 font-medium">
                    {skill.name}
                  </span>
                  {skill.level && (
                    <span className="text-[10px] sm:text-xs font-medium text-purple-300 bg-purple-500/15 border border-purple-500/30 rounded-full px-2 py-0.5">
                      {skill.level}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
