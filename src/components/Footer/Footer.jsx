import { FaLinkedin, FaGithub } from "react-icons/fa";
import { profile } from "../../data/profile";

const FOOTER_LINKS = [
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "work" },
  { name: "Education", id: "education" },
  { name: "Certificates", id: "certificates" },
  { name: "Contact", id: "contact" },
];

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-10 px-[6vw] md:px-[7vw] lg:px-[10vw] border-t border-white/10">
      <div className="container mx-auto text-center">
        <h2 className="text-xl font-semibold text-[#a855f7]">
          {profile.name}
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">{profile.title}</p>

        {/* Navigation Links */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-5"
        >
          {FOOTER_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleScroll(item.id)}
              className="text-gray-300 hover:text-[#a855f7] text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec] rounded px-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex justify-center space-x-5 mt-6">
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-xl text-gray-300 hover:text-[#a855f7] transition-transform transform hover:scale-110"
          >
            <FaLinkedin />
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-xl text-gray-300 hover:text-[#a855f7] transition-transform transform hover:scale-110"
          >
            <FaGithub />
          </a>
        </div>

        <p className="text-xs sm:text-sm text-gray-400 mt-6">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
