import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { profile } from "../../data/profile";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const form = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = (formElement) => {
    const formData = new FormData(formElement);
    const email = String(formData.get("user_email") || "").trim();
    const name = String(formData.get("user_name") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const nextErrors = {};
    if (!email || !EMAIL_REGEX.test(email)) {
      nextErrors.user_email = "Please enter a valid email address.";
    }
    if (name.length < 2) {
      nextErrors.user_name = "Please enter your name (at least 2 characters).";
    }
    if (subject.length < 3) {
      nextErrors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (message.length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }

    return nextErrors;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (!form.current || isSending) return;

    const validationErrors = validateForm(form.current);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the highlighted fields before sending.", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
      });
      return;
    }

    setErrors({});
    setIsSending(true);

    emailjs
      .sendForm(
        "service_pui0cul",
        "template_tni6b9t",
        form.current,
        "tXdd0MXJ57Y6Zuvbj"
      )
      .then(
        () => {
          form.current.reset();
          toast.success("Message sent successfully!", {
            position: "top-right",
            autoClose: 3500,
            theme: "dark",
          });
        },
        (error) => {
          console.error("Error sending message:", error);
          toast.error("Failed to send message. Please try again later.", {
            position: "top-right",
            autoClose: 3500,
            theme: "dark",
          });
        }
      )
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section
      id="contact"
      className="py-20 px-[5vw] sm:px-[6vw] md:px-[7vw] lg:px-[10vw]"
    >
      <ToastContainer />

      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">
            CONTACT
          </h2>
          <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3" />
          <p className="text-gray-300/90 mt-4 text-sm sm:text-base lg:text-lg max-w-xl mx-auto">
            Open to full-stack development, AI application engineering, and
            backend architecture opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-start">
          {/* Direct Contact Details */}
          <div className="lg:col-span-2 space-y-4 bg-[#0d081f] p-6 rounded-2xl border border-white/15 shadow-xl">
            <h3 className="text-xl font-semibold text-white">
              Direct Contact
            </h3>
            <p className="text-sm text-gray-300/90 leading-relaxed">
              Reach out directly by email or connect through LinkedIn and GitHub.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-start gap-3 p-3 rounded-xl bg-[#131025] border border-white/10 hover:border-purple-500/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec]"
              >
                <FiMail
                  className="text-[#a855f7] mt-0.5 shrink-0"
                  size={18}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs text-gray-400">Email</p>
                  <p className="text-sm font-medium text-white break-all">
                    {profile.email}
                  </p>
                </div>
              </a>

              {profile.phone && (
                <a
                  href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-start gap-3 p-3 rounded-xl bg-[#131025] border border-white/10 hover:border-purple-500/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec]"
                >
                  <FiPhone
                    className="text-[#a855f7] mt-0.5 shrink-0"
                    size={18}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Phone</p>
                    <p className="text-sm font-medium text-white">
                      {profile.phone}
                    </p>
                  </div>
                </a>
              )}

              <div className="flex items-start gap-3 p-3 rounded-xl bg-[#131025] border border-white/10">
                <FiMapPin
                  className="text-[#a855f7] mt-0.5 shrink-0"
                  size={18}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-gray-400">Location</p>
                  <p className="text-sm font-medium text-white">
                    {profile.location}
                  </p>
                </div>
              </div>

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-3 rounded-xl bg-[#131025] border border-white/10 hover:border-purple-500/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec]"
              >
                <FaLinkedin
                  className="text-[#a855f7] mt-0.5 shrink-0"
                  size={18}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs text-gray-400">LinkedIn</p>
                  <p className="text-sm font-medium text-white truncate">
                    linkedin.com/in/rishi-singh-in
                  </p>
                </div>
              </a>

              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-3 rounded-xl bg-[#131025] border border-white/10 hover:border-purple-500/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8245ec]"
              >
                <FaGithub
                  className="text-[#a855f7] mt-0.5 shrink-0"
                  size={18}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs text-gray-400">GitHub</p>
                  <p className="text-sm font-medium text-white truncate">
                    github.com/Rishisingh96
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-[#0d081f] p-6 sm:p-8 rounded-2xl shadow-xl border border-white/15">
            <h3 className="text-xl font-semibold text-white mb-6">
              Send a Message
            </h3>

            <form
              ref={form}
              onSubmit={sendEmail}
              noValidate
              className="flex flex-col space-y-4"
            >
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-gray-200 mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="user_email"
                  placeholder="you@example.com"
                  required
                  aria-invalid={Boolean(errors.user_email)}
                  className="w-full p-3 rounded-lg bg-[#131025] text-white border border-gray-700 focus:outline-none focus:border-[#8245ec]"
                />
                {errors.user_email && (
                  <p className="text-xs text-red-400 mt-1" role="alert">
                    {errors.user_email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-gray-200 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="user_name"
                  placeholder="Your full name"
                  required
                  aria-invalid={Boolean(errors.user_name)}
                  className="w-full p-3 rounded-lg bg-[#131025] text-white border border-gray-700 focus:outline-none focus:border-[#8245ec]"
                />
                {errors.user_name && (
                  <p className="text-xs text-red-400 mt-1" role="alert">
                    {errors.user_name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-gray-200 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Opportunity, project inquiry, or question"
                  required
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full p-3 rounded-lg bg-[#131025] text-white border border-gray-700 focus:outline-none focus:border-[#8245ec]"
                />
                {errors.subject && (
                  <p className="text-xs text-red-400 mt-1" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-gray-200 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your project or opportunity..."
                  rows="4"
                  required
                  aria-invalid={Boolean(errors.message)}
                  className="w-full p-3 rounded-lg bg-[#131025] text-white border border-gray-700 focus:outline-none focus:border-[#8245ec]"
                />
                {errors.message && (
                  <p className="text-xs text-red-400 mt-1" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#8245ec] to-[#a855f7] py-3 text-white font-semibold rounded-lg hover:opacity-95 transition disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <FiSend aria-hidden="true" />
                <span>{isSending ? "Sending..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
