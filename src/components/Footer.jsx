
import { Github, Linkedin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[var(--muted)]">

        {/* Left side: copyright */}
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} <span className="text-[var(--accent)] font-medium">Tamana Majedi</span>
        </p>

        {/* Right side: social links */}
        <div className="flex gap-4 items-center text-[var(--text)]">
          <a
            href="https://github.com/TamanaMajedi-CS"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-[var(--accent)] transition"
          >
            <Github className="w-5 h-5" />
          </a>

          <a
            href="https://www.linkedin.com/in/tamana-majedi-8259a3355?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-[var(--accent)] transition"
          >
            <Linkedin className="w-5 h-5" />
          </a>

          <a
            href="https://wa.me/93708552635"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-[var(--accent)] transition"
          >
           <FaWhatsapp className="w-5 h-5" />

          </a>
        </div>
      </div>
    </footer>
  );
}
