"use client";
import dynamic from "next/dynamic";
import { useMemo } from "react";

export default function MapWidget() {
  // Dynamically import the map to prevent "window is not defined" SSR errors
  const Map = useMemo(
    () =>
      dynamic(() => import("@/components/Map"), {
        loading: () => (
          <div className="w-full h-full flex items-center justify-center bg-white/5 animate-pulse rounded-xl" />
        ),
        ssr: false,
      }),
    [],
  );

  return (
    <div className="md:col-span-1 md:row-span-2 bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col relative overflow-hidden">
      {/* Floating Header */}
      <div className="flex justify-between items-center z-10 relative pointer-events-none">
        <h3 className="text-sm font-medium text-gray-400 bg-[#050505]/80 px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
          Location
        </h3>
      </div>

      {/* Map Container */}
      <div className="absolute inset-0 z-0">
        <Map />
      </div>

      {/* Vignette Overlay (Blends the map edges into the dark theme) */}
      <div className="absolute inset-0 z-10 pointer-events-none shadow-[inset_0_0_50px_15px_#050505]" />
    </div>
  );
}
