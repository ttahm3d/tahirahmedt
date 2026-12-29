"use client";
import { FaExternalLinkAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const DRIVE_URL =
  "https://drive.google.com/file/d/1WHRCfOs2aZqrCGroTTlLvJHGs4I4dw8c/view?usp=drive_link";

export default function ViewResume() {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <a
        href={DRIVE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-10 hover:bg-accent-11 text-white text-sm font-medium transition-colors"
      >
        View Resume
        <FaExternalLinkAlt className="w-3 h-3" />
      </a>
      <a
        href="https://www.linkedin.com/in/tahirahmedt"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-6 bg-gray-2/70 hover:bg-gray-3 hover:border-gray-7 text-gray-12 text-sm font-medium transition-colors"
      >
        <FaLinkedin className="w-4 h-4 text-accent-11" />
        LinkedIn
      </a>
      <a
        href="https://github.com/ttahm3d"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-6 bg-gray-2/70 hover:bg-gray-3 hover:border-gray-7 text-gray-12 text-sm font-medium transition-colors"
      >
        <FaGithub className="w-4 h-4" />
        GitHub
      </a>
    </div>
  );
}
