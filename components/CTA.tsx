import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import Starfield from "@/components/Starfield";

export default function CTA() {
  return (
    <section id="contact" className="tt-cta">
      <Starfield className="tt-stars" />
      <div className="tt-blob tt-blob-1" style={{ opacity: 0.45, bottom: "auto", top: "10%" }} />
      <div className="tt-cta-card">
        <p className="tt-kicker" style={{ textAlign: "center" }}>
          Let&apos;s talk
        </p>
        <h2>Have a project in mind?</h2>
        <p className="intro">
          A sketch, a scope, or a short note is enough. Tell me what you want to build and we&apos;ll map the next step.
        </p>

        <form action="https://formspree.io/f/xyeylbpn" method="POST" className="tt-form">
          <div className="tt-form-row">
            <div className="tt-field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" placeholder="Your name" required />
            </div>
            <div className="tt-field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="you@company.com" required />
            </div>
          </div>

          <div className="tt-form-row">
            <div className="tt-field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" placeholder="(555) 555-5555" />
            </div>
            <div className="tt-field">
              <label htmlFor="budget">Budget</label>
              <select id="budget" name="budget" defaultValue="" required>
                <option value="" disabled>
                  Select a range
                </option>
                <option>Under $1,000</option>
                <option>$1,000 – $2,500</option>
                <option>$2,500 – $5,000</option>
                <option>$5,000+</option>
                <option>Not sure yet</option>
              </select>
            </div>
          </div>

          <div className="tt-field">
            <label htmlFor="message">What are you building?</label>
            <textarea id="message" name="message" placeholder="Tell me about the project..." required />
          </div>

          <button type="submit" className="tt-btn tt-btn-primary" style={{ width: "100%" }}>
            Send message
          </button>
        </form>

        <div className="tt-socials">
          <a href="https://github.com/paulter19" target="_blank" rel="noopener noreferrer">
            <FaGithub size={16} />
            GitHub
          </a>
          <a href="https://linkedin.com/in/paulter19" target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn size={16} />
            LinkedIn
          </a>
          <a href="mailto:YOUR_EMAIL_HERE">
            <Mail size={16} />
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
