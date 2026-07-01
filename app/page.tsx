import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import MapWidget from "@/components/MapWidget";
import SpotifyWidget from "@/components/SpotifyWidget";
import GithubWidget from "@/components/GithubWidget";

export default function Home() {
  return (
    <div className="space-y-12">
      <Hero />

      <section className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(160px,auto)]">
        <TechStack />
        <Experience />
        <MapWidget />
        <SpotifyWidget />
        <GithubWidget />
      </section>
    </div>
  );
}
