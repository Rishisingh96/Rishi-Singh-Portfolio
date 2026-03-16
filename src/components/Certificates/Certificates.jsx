import React from "react";
import { certifications } from "../../constants";

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">CERTIFICATES</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Certifications and trainings that strengthened my Java, Spring Boot, and DSA skills.
        </p>
      </div>

      {/* Certificates List */}
      <div className="space-y-6">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl p-6 hover:shadow-purple-500/50 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {cert.title}
                </h3>
                <p className="text-sm text-gray-300 mt-1">{cert.issuer}</p>
              </div>
              <p className="text-sm text-gray-400 mt-2 sm:mt-0">
                {cert.date}
              </p>
            </div>
            <p className="text-gray-400 mt-4 text-sm sm:text-base">
              {cert.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;

