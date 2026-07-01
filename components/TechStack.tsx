import {
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiPython,
  SiLinux,
  SiNginx,
  SiProxmox,
  SiDocker,
  SiPostgresql,
  SiMysql,
  SiC,
  SiCplusplus,
  SiCloudflare,
} from "react-icons/si";

export default function TechStack() {
  return (
    <div className="md:col-span-2 md:row-span-2 bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col justify-between overflow-y-auto scrollbar-none scrollbar-thumb-white/10 scrollbar-track-transparent pr-2">
      <div>
        <h3 className="text-sm font-medium text-gray-400 mb-6">Tech stack</h3>
        <div className="flex flex-wrap items-center gap-6 text-gray-400/80">
          <SiTypescript
            className="w-8 h-8 hover:text-[#3178C6] transition-colors duration-300"
            title="TypeScript"
          />
          <SiJavascript
            className="w-8 h-8 hover:text-[#F7DF1E] transition-colors duration-300"
            title="JavaScript"
          />
          <SiNodedotjs
            className="w-8 h-8 hover:text-[#339933] transition-colors duration-300"
            title="Node.js"
          />
          <SiReact
            className="w-8 h-8 hover:text-[#61DAFB] transition-colors duration-300"
            title="React"
          />
          <SiPython
            className="w-8 h-8 hover:text-[#3776AB] transition-colors duration-300"
            title="Python"
          />
          <SiC
            className="w-8 h-8 hover:text-[#A8B9CC] transition-colors duration-300"
            title="C"
          />
          <SiCplusplus
            className="w-8 h-8 hover:text-[#00599C] transition-colors duration-300"
            title="C++"
          />
          <SiLinux
            className="w-8 h-8 hover:text-[#FCC624] transition-colors duration-300"
            title="Linux"
          />
          <SiPostgresql
            className="w-8 h-8 hover:text-[#4169E1] transition-colors duration-300"
            title="PostgreSQL"
          />
          <SiMysql
            className="w-8 h-8 hover:text-[#4479A1] transition-colors duration-300"
            title="SQL / MySQL"
          />
          <SiNginx
            className="w-8 h-8 hover:text-[#009639] transition-colors duration-300"
            title="Nginx"
          />
          <SiProxmox
            className="w-8 h-8 hover:text-[#E57000] transition-colors duration-300"
            title="Proxmox"
          />
          <SiDocker
            className="w-8 h-8 hover:text-[#2496ED] transition-colors duration-300"
            title="Docker"
          />
          <SiCloudflare
            className="w-8 h-8 hover:text-[#F38020] transition-colors duration-300"
            title="Cloudflare"
          />
        </div>
      </div>
      <div className="mt-8">
        <p className="text-white font-medium text-sm mb-1">Core Technologies</p>
        <p className="text-gray-400 text-xs leading-relaxed">
          Rooted in TypeScript and Node.js, but not bound by them. I treat
          languages and frameworks as tools in a belt, always eager to adopt the
          right technology to solve complex infrastructure and product
          challenges.
        </p>
      </div>
    </div>
  );
}
