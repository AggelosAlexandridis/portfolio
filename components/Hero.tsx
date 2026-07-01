"use client";
import { useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaCheck,
} from "react-icons/fa";

export default function Hero() {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = async (text: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItem(type);
      setTimeout(() => setCopiedItem(null), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <section className="max-w-2xl mb-12">
      <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 rounded-full border border-emerald-500/20 mb-6">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        Available for projects
      </span>

      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
        Hi, I'm Aggelos.
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">
          A Software Engineer & IT Freelancer.
        </span>
      </h1>

      <p className="text-gray-400 text-lg leading-relaxed mb-8">
        I bridge the gap between software development and IT infrastructure.
        Whether I'm building{" "}
        <span className="text-gray-200 font-medium">
          web & mobile applications
        </span>
        , managing{" "}
        <span className="text-gray-200 font-medium">network systems</span>, or
        providing hands-on technical support, I deliver robust, end-to-end
        solutions.
      </p>

      {/* Social Buttons & Contact */}
      <div className="flex flex-wrap gap-1">
        <a
          href="https://github.com/AggelosAlexandridis"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium text-gray-300 transition-colors"
        >
          <FaGithub className="w-4 h-4" />
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/aggelos-alexandridis-a67bb5301"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium text-gray-300 transition-colors"
        >
          <FaLinkedin className="w-4 h-4" />
          LinkedIn
        </a>

        {/* Email Copy Button */}
        <button
          onClick={() => handleCopy("aggelosalexandridis74@gmail.com", "email")}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium text-gray-300 transition-colors cursor-pointer"
        >
          {copiedItem === "email" ? (
            <>
              <FaCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <FaEnvelope className="w-4 h-4" />
              Email
            </>
          )}
        </button>

        {/* Phone Copy Button */}
        <button
          onClick={() => handleCopy("+30 698 800 3866", "phone")}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium text-gray-300 transition-colors cursor-pointer"
        >
          {copiedItem === "phone" ? (
            <>
              <FaCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <FaPhone className="w-4 h-4" />
              Phone
            </>
          )}
        </button>
      </div>
    </section>
  );
}
