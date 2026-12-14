import { useEffect, useState } from "react";
import ReactTypingEffect from "react-typing-effect";
import Tilt from "react-parallax-tilt";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiDownload, FiMail, FiMapPin } from "react-icons/fi";
import { profile } from "../../data/profile";

const About = () => {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mediaQuery.matches);

    const handleChange = (event) => setReduceMotion(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="about"
      className="py-8 md:py-12 px-[5vw] sm:px-[6vw] md:px-[7vw] lg:px-[10vw] font-sans mt-4 md:mt-10 lg:mt-14"
    >
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row justify-between items-center gap-10 lg:gap-14">
        {/* Left Side */}
        <div className="w-full md:w-3/5 text-center md:text-left">
          {/* Primary Identity & Location */}
          <div className="inline-flex flex-wrap items-center justify-center md:justify-start gap-2 mb-5">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold bg-[#8245ec]/15 text-[#c084fc] border border-[#8245ec]/40">
              {profile.title}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm text-gray-300 bg-white/5 border border-white/10">
              <FiMapPin className="text-[#a855f7] shrink-0" aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
          </div>

          {/* Greeting & Name */}
          <p className="text-lg sm:text-2xl font-medium text-gray-300 mb-1">
            Hi, I am
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight tracking-tight">
            {profile.name}
          </h1>

          {/* Rotating Roles */}
          <p className="text-lg sm:text-2xl md:text-[1.65rem] font-semibold mb-5 text-[#a855f7] leading-snug min-h-[2.25rem]">
            <span className="text-white">I am a </span>
            {reduceMotion ? (
              <span>{profile.typingRoles[0]}</span>
            ) : (
              <ReactTypingEffect
                text={profile.typingRoles}
                speed={85}
                eraseSpeed={45}
                typingDelay={400}
                eraseDelay={1800}
                cursorRenderer={(cursor) => (
                  <span className="text-[#a855f7]">{cursor}</span>
                )}
              />
            )}
          </p>

          {/* Professional Summary */}
          <p className="text-sm sm:text-base lg:text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto md:mx-0">
            {profile.summary}
          </p>

          {/* Primary Actions & Social Links */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4">
            <a
              href={profile.resume.path}
              download={profile.resume.fileName}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white py-3 px-6 rounded-full text-sm sm:text-base font-semibold bg-gradient-to-r from-[#8245ec] to-[#a855f7] shadow-[0_6px_22px_rgba(130,69,236,0.4)] hover:shadow-[0_8px_28px_rgba(130,69,236,0.55)] transition duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <FiDownload aria-hidden="true" />
              <span>{profile.resume.label}</span>
            </a>

            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 text-gray-200 hover:text-white py-3 px-6 rounded-full text-sm sm:text-base font-semibold border border-purple-500/40 bg-white/5 hover:bg-purple-500/15 transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <FiMail aria-hidden="true" />
              <span>Contact Me</span>
            </button>

            <div className="flex items-center gap-2.5 ml-0 sm:ml-1">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 text-gray-200 hover:text-white hover:border-purple-500/60 hover:bg-purple-500/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <FaGithub size={20} />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 text-gray-200 hover:text-white hover:border-purple-500/60 hover:bg-purple-500/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side Avatar */}
        <div className="w-full md:w-2/5 flex justify-center md:justify-end">
          <Tilt
            tiltEnable={!reduceMotion}
            className="w-44 h-44 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-[22rem] lg:h-[22rem] border-2 border-purple-500/70 rounded-full shadow-[0_0_32px_rgba(130,69,236,0.28)] overflow-hidden"
            tiltMaxAngleX={12}
            tiltMaxAngleY={12}
            perspective={1000}
            scale={1.02}
            transitionSpeed={900}
            gyroscope={false}
          >
            <img
              src={profile.avatar}
              alt={`${profile.name} — ${profile.title}`}
              width={352}
              height={352}
              decoding="async"
              fetchPriority="high"
              className="w-full h-full rounded-full object-cover"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
