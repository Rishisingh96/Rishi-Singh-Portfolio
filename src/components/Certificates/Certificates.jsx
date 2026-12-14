import { FiAward } from "react-icons/fi";
import { certifications } from "../../data/certifications";

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="py-20 pb-24 px-[6vw] md:px-[7vw] lg:px-[10vw] font-sans"
    >
      {/* Section Title */}
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">
          CERTIFICATES
        </h2>
        <div className="w-28 h-1 bg-[#8245ec] mx-auto mt-3" />
        <p className="text-gray-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          Verified technical certifications and training programs in Data
          Structures, Full Stack Development, and Spring Boot.
        </p>
      </div>

      {/* Certificates Grid */}
      <div className="max-w-4xl mx-auto space-y-5">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="border border-white/15 bg-gray-900/90 backdrop-blur-md rounded-2xl shadow-xl p-6 hover:border-purple-500/45 hover:shadow-[0_0_24px_rgba(130,69,236,0.22)] transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#8245ec]/20 text-[#a855f7] border border-purple-500/30 shrink-0 mt-0.5">
                  <FiAward size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-purple-300 mt-0.5">{cert.issuer}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-400 sm:text-right shrink-0">
                {cert.date}
              </p>
            </div>
            <p className="text-gray-400 mt-4 text-sm sm:text-base leading-relaxed">
              {cert.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
