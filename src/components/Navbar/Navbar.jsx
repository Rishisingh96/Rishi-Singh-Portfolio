import { useState, useEffect, useRef } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../../data/profile";

const MENU_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = MENU_ITEMS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className={`fixed top-0 w-full z-50 transition duration-300 px-[6vw] md:px-[7vw] lg:px-[10vw] ${
        isScrolled
          ? "bg-[#050414]/85 backdrop-blur-md shadow-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto text-white py-4 flex justify-between items-center">
        {/* Brand Logo Link */}
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            handleMenuItemClick("about");
          }}
          aria-label={`${profile.name} - Scroll to top`}
          className="flex items-center space-x-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec] rounded-full"
        >
          <img
            src={profile.brandLogo}
            alt={profile.name}
            className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover border border-purple-500/40 drop-shadow-[0_6px_14px_rgba(130,69,236,0.45)] group-hover:scale-105 transition-transform"
          />
          <span className="hidden sm:inline-block font-semibold text-base tracking-wide text-white group-hover:text-[#a855f7] transition-colors">
            {profile.name}
          </span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-6 lg:space-x-8 text-sm lg:text-base text-gray-300">
          {MENU_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleMenuItemClick(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`transition-colors hover:text-[#a855f7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec] rounded px-1 py-0.5 ${
                    isActive ? "text-[#a855f7] font-semibold" : "text-gray-300"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Desktop Social Icons */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-gray-300 hover:text-[#a855f7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec] rounded p-1"
          >
            <FaGithub size={22} />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-gray-300 hover:text-[#a855f7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec] rounded p-1"
          >
            <FaLinkedin size={22} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 text-2xl text-[#a855f7] hover:text-white transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec]"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="absolute top-[4.5rem] left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-[#0b0920]/95 backdrop-blur-lg z-50 rounded-2xl border border-purple-500/30 shadow-2xl md:hidden"
        >
          <ul className="flex flex-col items-center space-y-3 py-5 text-gray-300">
            {MENU_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="w-full text-center">
                  <button
                    type="button"
                    onClick={() => handleMenuItemClick(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`w-full py-2 text-base transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec] ${
                      isActive
                        ? "text-[#a855f7] font-semibold"
                        : "text-gray-300"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
            <li className="flex items-center space-x-5 pt-2 border-t border-white/10 w-3/4 justify-center">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-gray-300 hover:text-white p-1"
              >
                <FaGithub size={22} />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-gray-300 hover:text-white p-1"
              >
                <FaLinkedin size={22} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
