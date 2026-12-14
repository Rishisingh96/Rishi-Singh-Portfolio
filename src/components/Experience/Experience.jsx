import { FiBriefcase } from "react-icons/fi";
import { experiences } from "../../data/experience";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 pb-24 px-[5vw] sm:px-[6vw] md:px-[7vw] lg:px-[10vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">
            EXPERIENCE
          </h2>
          <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3" />
          <p className="text-gray-300/90 mt-4 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Professional roles and engineering contributions across full-stack
            web platforms, API backends, and client software delivery.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-3 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-purple-400/60 to-transparent"
          />

          <div className="space-y-10 sm:space-y-12">
            {experiences.map((experience, index) => {
              const isLeftOnDesktop = index % 2 === 0;
              const isPrimary = index === 0;

              return (
                <div
                  key={experience.id}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeftOnDesktop ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-3 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full border-4 border-[#050414] z-10 ${
                      isPrimary
                        ? "bg-[#a855f7] ring-2 ring-purple-300"
                        : "bg-[#8245ec] ring-2 ring-purple-400/60"
                    }`}
                  />

                  {/* Content Card */}
                  <div
                    className={`w-[calc(100%-2rem)] ml-8 md:ml-0 md:w-[calc(50%-2.25rem)] p-5 sm:p-7 rounded-2xl bg-gray-900/90 backdrop-blur-md transition-all duration-300 ${
                      isPrimary
                        ? "border border-purple-500/45 shadow-[0_4px_26px_rgba(130,69,236,0.24)]"
                        : "border border-white/15 shadow-[0_4px_20px_rgba(130,69,236,0.14)] hover:border-purple-500/40"
                    }`}
                  >
                    {/* Header: Logo + Role + Company */}
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl overflow-hidden bg-white flex items-center justify-center border border-white/20">
                        {experience.img ? (
                          <img
                            src={experience.img}
                            alt={`${experience.company} logo`}
                            width={56}
                            height={56}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#8245ec] to-[#4c1d95] flex flex-col items-center justify-center text-white">
                            <FiBriefcase size={16} aria-hidden="true" />
                            <span className="text-[10px] font-bold tracking-wider mt-0.5">
                              {experience.initials}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                            {experience.role}
                          </h3>
                          {isPrimary && (
                            <span className="text-[11px] font-semibold text-purple-200 bg-[#8245ec]/25 border border-purple-400/40 px-2.5 py-0.5 rounded-full">
                              Latest Role
                            </span>
                          )}
                        </div>
                        <p className="text-sm sm:text-base text-purple-300 font-medium">
                          {experience.company}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-400 mt-1">
                          {experience.date}
                        </p>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="mt-4 text-sm sm:text-base text-gray-200/90 leading-relaxed">
                      {experience.summary}
                    </p>

                    {/* Key Responsibilities */}
                    {experience.highlights?.length > 0 && (
                      <ul className="mt-3.5 space-y-2 text-xs sm:text-sm text-gray-300/90 list-disc list-inside">
                        {experience.highlights.map((item, itemIndex) => (
                          <li key={itemIndex} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Stack */}
                    <div className="mt-5">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-gray-400 mb-2">
                        Technology Stack
                      </h4>
                      <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                        {experience.skills.map((skill) => (
                          <li
                            key={skill}
                            className="bg-[#8245ec]/15 text-purple-200 px-2.5 sm:px-3 py-1 text-xs rounded-full border border-purple-500/35"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
