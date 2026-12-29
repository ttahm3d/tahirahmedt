import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-gray-5 bg-gray-1 mt-auto">
      <div className="max-w-4xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-11">
          &copy; {new Date().getFullYear()} Tahir Ahmed. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-gray-10">
          <a
            href="https://github.com/ttahm3d"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-gray-12 transition-colors"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/tahirahmedt"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-gray-12 transition-colors"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>
          <a
            href="https://blog.tahirahmedt.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono hover:text-gray-12 transition-colors"
          >
            Blog
          </a>
        </div>
      </div>
    </footer>
  );
}
