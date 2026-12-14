import { useState, useEffect, useRef } from "react";
import { FaGithub } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiExternalLink,
  FiLayers,
  FiX,
} from "react-icons/fi";
import { projects, projectCategories } from "../../data/projects";

const getStatusBadgeStyle = (status) => {
  if (status === "In Progress") {
    return "bg-amber-500/15 text-amber-300 border-amber-400/40";
  }
  if (status === "Client Project") {
    return "bg-purple-500/20 text-purple-200 border-purple-400/40";
  }
  return "bg-emerald-500/15 text-emerald-300 border-emerald-400/35";
};

const Work = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const handleOpenModal = (project) => {
    previousFocusRef.current = document.activeElement;
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    if (!selectedProject) {
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === "function"
      ) {
        previousFocusRef.current.focus();
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleCloseModal();
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="py-20 pb-24 px-[5vw] sm:px-[6vw] md:px-[7vw] lg:px-[10vw] font-sans relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">
            PROJECTS
          </h2>
          <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3" />
          <p className="text-gray-300/90 mt-4 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Selected full-stack, AI-integrated, client, and Java backend systems
            built across production and independent projects.
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-12"
        >
          {projectCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec] ${
                  isActive
                    ? "bg-[#8245ec] text-white border-[#8245ec] shadow-[0_4px_16px_rgba(130,69,236,0.4)]"
                    : "bg-gray-900/80 text-gray-300 border-white/15 hover:border-purple-500/50 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-7 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => handleOpenModal(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenModal(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${project.title}`}
              className="group flex flex-col border border-white/15 bg-gray-900/90 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden cursor-pointer hover:border-purple-500/60 hover:shadow-[0_6px_26px_rgba(130,69,236,0.24)] hover:-translate-y-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec]"
            >
              {/* Preview Image or Honest Designed Placeholder */}
              <div className="p-4 pb-0">
                {project.image ? (
                  <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0a1c]">
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="relative h-48 w-full overflow-hidden rounded-xl border border-purple-500/20 bg-gradient-to-br from-[#161030] via-[#0d0a1d] to-[#1a1138] p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-purple-300 bg-purple-500/15 px-2.5 py-1 rounded-full border border-purple-500/30">
                        <FiLayers aria-hidden="true" />
                        {project.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${getStatusBadgeStyle(
                          project.status
                        )}`}
                      >
                        {project.status === "In Progress" ? (
                          <FiClock aria-hidden="true" />
                        ) : (
                          <FiCheckCircle aria-hidden="true" />
                        )}
                        {project.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5 my-auto py-2">
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-[#8245ec]/20 border border-purple-400/40 flex items-center justify-center text-lg font-bold tracking-wider text-purple-200">
                        {project.initials || "PR"}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-gray-400">
                          Core Stack
                        </p>
                        <p className="text-xs sm:text-sm font-medium text-gray-200 mt-0.5 line-clamp-2">
                          {project.tags.slice(0, 4).join(" • ")}
                        </p>
                      </div>
                    </div>

                    <p className="text-[11px] text-gray-400">
                      Preview screenshot pending
                    </p>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-purple-300">
                      {project.category}
                    </span>
                    {project.image && (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getStatusBadgeStyle(
                          project.status
                        )}`}
                      >
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-300/85 mb-4 line-clamp-3 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="inline-block bg-[#251f38] text-xs font-medium text-purple-300 rounded-full px-2.5 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="inline-block bg-white/5 text-xs font-medium text-gray-300 rounded-full px-2.5 py-1">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-purple-300">
                    <span className="inline-flex items-center gap-1 group-hover:text-white transition-colors">
                      <span>View Details</span>
                      <FiArrowUpRight aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-2.5">
                      {project.webapp && (
                        <span className="inline-flex items-center gap-1 text-emerald-300">
                          <FiExternalLink aria-hidden="true" />
                          <span>Live</span>
                        </span>
                      )}
                      {project.github && (
                        <span className="inline-flex items-center gap-1 text-gray-400">
                          <FaGithub aria-hidden="true" />
                          <span>GitHub</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-4"
          onClick={handleCloseModal}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0e0b1f] border border-purple-500/35 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-6 py-4 bg-[#0e0b1f]/95 backdrop-blur-md border-b border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-purple-300 bg-purple-500/15 border border-purple-500/30 px-2.5 py-1 rounded-full">
                  {selectedProject.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${getStatusBadgeStyle(
                    selectedProject.status
                  )}`}
                >
                  {selectedProject.status === "In Progress" ? (
                    <FiClock aria-hidden="true" />
                  ) : (
                    <FiCheckCircle aria-hidden="true" />
                  )}
                  {selectedProject.status}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseModal}
                aria-label="Close project details"
                className="p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec]"
              >
                <FiX size={22} />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-6">
              {selectedProject.image && (
                <div className="w-full flex justify-center bg-[#070512] rounded-xl border border-white/10 p-2">
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} screenshot`}
                    className="w-full max-h-72 object-contain rounded-lg"
                  />
                </div>
              )}

              <div>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-white mb-3"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-gray-200/90 text-sm sm:text-base leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {selectedProject.features?.length > 0 && (
                <div>
                  <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-purple-300 mb-2">
                    Key Features
                  </h4>
                  <ul className="space-y-1.5 text-sm text-gray-300 list-disc list-inside">
                    {selectedProject.features.map((feature, index) => (
                      <li key={index} className="leading-relaxed">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.architecture && (
                <div>
                  <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-purple-300 mb-1.5">
                    Architecture Summary
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {selectedProject.architecture}
                  </p>
                </div>
              )}

              {selectedProject.contribution && (
                <div>
                  <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-purple-300 mb-1.5">
                    My Contribution
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {selectedProject.contribution}
                  </p>
                </div>
              )}

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-purple-300 mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#251f38] text-xs font-semibold text-purple-300 border border-purple-500/30 rounded-full px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.github || selectedProject.webapp ? (
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-5 py-2.5 rounded-xl text-sm sm:text-base font-semibold border border-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec]"
                    >
                      <FaGithub aria-hidden="true" />
                      <span>View Code</span>
                    </a>
                  )}
                  {selectedProject.webapp && (
                    <a
                      href={selectedProject.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#8245ec] hover:bg-purple-600 text-white px-5 py-2.5 rounded-xl text-sm sm:text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec]"
                    >
                      <FiExternalLink aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              ) : (
                <p className="text-xs sm:text-sm text-gray-400 italic pt-2 border-t border-white/10">
                  Public repository and live deployment links are not attached for
                  this project yet.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
