import { education } from "../../data/education";

const Education = () => {
  return (
    <section
      id="education"
      className="py-20 pb-24 px-[5vw] sm:px-[6vw] md:px-[7vw] lg:px-[10vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">
            EDUCATION
          </h2>
          <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3" />
          <p className="text-gray-300/90 mt-4 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Academic qualifications that built my foundation in computer science,
            software engineering, and database systems.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-3 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-purple-400/60 to-transparent"
          />

          <div className="space-y-10 sm:space-y-12">
            {education.map((edu, index) => {
              const isLeftOnDesktop = index % 2 === 0;

              return (
                <div
                  key={edu.id}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeftOnDesktop ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div
                    aria-hidden="true"
                    className="absolute left-3 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-[#8245ec] border-4 border-[#050414] ring-2 ring-purple-400/70 z-10"
                  />

                  {/* Content Card */}
                  <div className="w-[calc(100%-2rem)] ml-8 md:ml-0 md:w-[calc(50%-2.25rem)] p-5 sm:p-7 rounded-2xl border border-white/15 bg-gray-900/90 backdrop-blur-md shadow-[0_4px_20px_rgba(130,69,236,0.14)] hover:border-purple-500/45 transition-all duration-300">
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <div className="w-14 h-12 sm:w-16 sm:h-14 shrink-0 bg-white rounded-xl overflow-hidden border border-white/20 flex items-center justify-center">
                        <img
                          src={edu.img}
                          alt={`${edu.school} logo`}
                          width={64}
                          height={56}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain p-1"
                        />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                          {edu.degree}
                        </h3>
                        <p className="text-sm text-purple-300 font-medium mt-0.5">
                          {edu.school}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-400 mt-1">
                          {edu.date}
                        </p>
                      </div>
                    </div>

                    {edu.grade && (
                      <p className="mt-4 inline-block text-xs sm:text-sm font-semibold text-purple-200 bg-[#8245ec]/20 border border-purple-500/35 rounded-full px-3 py-1">
                        Grade: {edu.grade}
                      </p>
                    )}

                    <p className="mt-3 text-xs sm:text-sm lg:text-base text-gray-300/90 leading-relaxed">
                      {edu.desc}
                    </p>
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

export default Education;
