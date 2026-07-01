"use client";
import { useState } from "react";
import Image from "next/image";
import Modal from "./Modal";

export default function Experience() {
  const [activeModal, setActiveModal] = useState<"job" | "uni" | null>(null);

  return (
    // Fixed: Changed back to a <div> so it's a valid container
    <div className="md:col-span-2 md:row-span-2 bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col justify-start transition-colors hover:bg-white/[0.07] overflow-y-auto scrollbar-none scrollbar-thumb-white/10 scrollbar-track-transparent pr-2">
      <h3 className="text-sm font-medium text-gray-400 mb-4 flex-shrink-0">
        Experience & Education
      </h3>

      {/* Fixed: Changed back to a <div> */}
      <div className="flex flex-col gap-6">
        {/* === Job Experience Button === */}
        <button
          onClick={() => setActiveModal("job")}
          className="flex items-start gap-4 text-left group hover:bg-white/5 p-2 -mx-2 rounded-xl transition-colors"
        >
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-1 overflow-hidden border border-white/20 shadow-lg">
            <Image
              src="/distemicha_logo.jpeg"
              alt="Distemicha P.C. Logo"
              width={48}
              height={48}
              className="object-cover"
            />
          </div>
          <div>
            <h4 className="text-white font-semibold text-base mb-1 group-hover:text-emerald-400 transition-colors">
              Junior Software Engineer
            </h4>
            <p className="text-gray-400 text-sm mb-1">
              Distemicha P.C. · Full-time
            </p>
            <p className="text-gray-500 text-xs mb-2">
              Jul 2025 - Present · Hybrid
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="px-2 py-1 bg-[#61DAFB]/10 border border-[#61DAFB]/20 text-[#3178C6] rounded-md text-[10px] font-medium">
                TypeScript
              </span>
              <span className="px-2 py-1 bg-[#61DAFB]/10 border border-[#61DAFB]/20 text-[#61DAFB] rounded-md text-[10px] font-medium">
                React.js / React Native
              </span>
              <span className="text-gray-500 text-[10px] mt-1">
                + click for more
              </span>
            </div>
          </div>
        </button>

        {/* === Education Button === */}
        <button
          onClick={() => setActiveModal("uni")}
          className="flex items-start gap-4 text-left group hover:bg-white/5 p-2 -mx-2 rounded-xl transition-colors"
        >
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-1 overflow-hidden border border-white/20 shadow-lg p-1">
            <Image
              src="/uniwa_logo.jpeg"
              alt="University of West Attica Logo"
              width={48}
              height={48}
              className="object-contain rounded-full"
            />
          </div>
          <div>
            <h4 className="text-white font-semibold text-base mb-1 group-hover:text-emerald-400 transition-colors">
              Computer Engineering
            </h4>
            <p className="text-gray-400 text-sm mb-1">
              University of West Attica
            </p>
            <p className="text-gray-500 text-xs mb-2">Sep 2023 - Present</p>
            <div className="flex gap-2 flex-wrap">
              <span className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-md text-[10px] font-medium">
                Networking
              </span>
              <span className="px-2 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-md text-[10px] font-medium">
                C / C++
              </span>
              <span className="text-gray-500 text-[10px] mt-1">
                + click for more
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* Job Modal */}
      <Modal
        isOpen={activeModal === "job"}
        closeModal={() => setActiveModal(null)}
        title="Junior Software Engineer @ Distemicha"
      >
        <p className="mb-4 text-gray-300">
          Developing and maintaining responsive web and mobile applications,
          optimizing database performance, and collaborating with
          cross-functional teams.
        </p>
        <h5 className="text-white font-medium mb-2">
          All Skills & Technologies:
        </h5>
        <div className="flex gap-2 flex-wrap">
          <span className="px-2 py-1 bg-[#61DAFB]/10 border border-[#61DAFB]/20 text-[#61DAFB] rounded-md text-xs font-medium">
            React.js
          </span>
          <span className="px-2 py-1 bg-[#61DAFB]/10 border border-[#61DAFB]/20 text-[#61DAFB] rounded-md text-xs font-medium">
            React Native
          </span>
          <span className="px-2 py-1 bg-[#3178C6]/10 border border-[#3178C6]/20 text-[#3178C6] rounded-md text-xs font-medium">
            TypeScript
          </span>
          <span className="px-2 py-1 bg-white/5 border border-white/10 text-gray-300 rounded-md text-xs font-medium">
            SQL
          </span>
          <span className="px-2 py-1 bg-white/5 border border-white/10 text-gray-300 rounded-md text-xs font-medium">
            PostgreSQL
          </span>
          <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-md text-xs font-medium">
            Responsive Web Design
          </span>
          <span className="px-2 py-1 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-md text-xs font-medium">
            Full Stack
          </span>
        </div>
      </Modal>

      {/* University Modal */}
      <Modal
        isOpen={activeModal === "uni"}
        closeModal={() => setActiveModal(null)}
        title="Computer Engineering @ UNIWA"
      >
        <p className="mb-4 text-gray-300">
          Studying core computer science principles, hardware architecture, and
          advanced software engineering concepts.
        </p>
        <h5 className="text-white font-medium mb-2">Coursework & Skills:</h5>
        <div className="flex gap-2 flex-wrap">
          <span className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-md text-xs font-medium">
            Networking
          </span>
          <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-md text-xs font-medium">
            Responsive Web Design
          </span>
          <span className="px-2 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-md text-xs font-medium">
            C
          </span>
          <span className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-md text-xs font-medium">
            C++
          </span>
          <span className="px-2 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-md text-xs font-medium">
            OOP
          </span>
          <span className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-md text-xs font-medium">
            Linux
          </span>
          <span className="px-2 py-1 bg-white/5 border border-white/10 text-gray-300 rounded-md text-xs font-medium">
            SQL
          </span>
          <span className="px-2 py-1 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-md text-xs font-medium">
            Full Stack
          </span>
        </div>
      </Modal>
    </div>
  );
}
