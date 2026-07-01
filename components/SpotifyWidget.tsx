"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { SiSpotify } from "react-icons/si";

interface SpotifyData {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  albumImageUrl?: string;
  songUrl?: string;
}

export default function SpotifyWidget() {
  const [data, setData] = useState<SpotifyData>({ isPlaying: false });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSpotify = async () => {
      try {
        const res = await fetch("/internal/spotify");
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Failed to fetch Spotify data");
      } finally {
        setLoading(false);
      }
    };

    fetchSpotify();
  }, []);

  return (
    <a
      href={data.songUrl || "https://open.spotify.com/user/aggelos"}
      target="_blank"
      rel="noreferrer"
      className="md:col-span-1 md:row-span-2 h-80 md:h-full bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center text-center transition-colors hover:bg-white/[0.07] relative overflow-hidden group"
    >
      <h3 className="text-sm font-medium text-gray-400 absolute top-6 left-6 flex items-center gap-2">
        <SiSpotify className="w-4 h-4 text-[#1DB954]" />
        {data.isPlaying ? "Now playing" : "Spotify"}
      </h3>

      {loading ? (
        <div className="w-28 h-28 rounded-2xl bg-white/5 flex-shrink-0 mb-4 mt-8 animate-pulse" />
      ) : data.isPlaying && data.albumImageUrl ? (
        <div className="relative w-28 h-28 rounded-2xl overflow-hidden shadow-xl mb-4 mt-8 border border-white/10 group-hover:scale-105 transition-transform duration-300">
          <Image
            src={data.albumImageUrl}
            alt={`${data.title} album art`}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-[#1DB954]/20 to-black flex items-center justify-center flex-shrink-0 shadow-xl mb-4 mt-8 border border-white/10">
          <SiSpotify className="w-12 h-12 text-[#1DB954]/50" />
        </div>
      )}

      <div className="w-full px-2">
        <p className="text-white font-semibold text-base leading-tight mb-1 truncate">
          {loading ? "Loading..." : data.isPlaying ? data.title : "Not Playing"}
        </p>
        <p className="text-gray-400 text-sm mb-4 truncate">
          {loading ? "..." : data.isPlaying ? data.artist : "Spotify"}
        </p>
      </div>

      {data.isPlaying && (
        <div className="flex items-end gap-1 h-3 mt-auto">
          <div className="w-1 bg-[#1DB954] animate-[pulse_1s_ease-in-out_infinite] h-full rounded-t-sm" />
          <div className="w-1 bg-[#1DB954] animate-[pulse_1.5s_ease-in-out_infinite] h-2/3 rounded-t-sm" />
          <div className="w-1 bg-[#1DB954] animate-[pulse_0.8s_ease-in-out_infinite] h-4/5 rounded-t-sm" />
          <div className="w-1 bg-[#1DB954] animate-[pulse_1.2s_ease-in-out_infinite] h-1/2 rounded-t-sm" />
        </div>
      )}
    </a>
  );
}
