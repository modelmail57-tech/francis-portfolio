import { useState } from "react";

const PROJECTS = [
  {
    id: "clientdesk",
    title: "ClientDesk — Client Inquiry & Status Hub",
    category: "Full-Stack App",
    status: "Live Frontend & Tested DB",
    description:
      "Full-stack inquiry management dashboard built with React, Vite, Tailwind CSS, Node.js/Express, and Neon PostgreSQL featuring create, filter, status update, and delete workflows.",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL"],
    liveUrl: "https://clientdesk-alpha.vercel.app",
    githubUrl: "https://github.com/modelmail57-tech",
  },
  {
    id: "restaurant-app",
    title: "Restaurant Full-Stack Web App",
    category: "Full-Stack App",
    status: "Next Build",
    description:
      "Planned restaurant ordering and kitchen workflow application featuring categorized menu browsing, order submission, and real-time order status tracking.",
    stack: ["React", "Node.js", "Express", "Neon PostgreSQL", "Tailwind CSS"],
    liveUrl: "",
    githubUrl: "https://github.com/modelmail57-tech",
  },
  {
    id: "cms-builds",
    title: "WordPress, Elementor & Shopify Builds",
    category: "No-Code / CMS",
    status: "Active Skill Track",
    description:
      "Responsive business sites, landing pages, and e-commerce storefronts crafted with WordPress, Elementor, and Shopify for fast client launch.",
    stack: ["WordPress", "Elementor", "Shopify", "Responsive UI"],
    liveUrl: "",
    githubUrl: "https://github.com/modelmail57-tech",
  },
];

const SKILL_GROUPS = [
  {
    label: "Frontend & UI",
    items: ["React", "Vite", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
  },
  {
    label: "Backend & Database",
    items: ["Node.js", "Express.js", "REST APIs", "PostgreSQL (Neon)"],
  },
  {
    label: "CMS & Deployment",
    items: ["WordPress", "Elementor", "Shopify", "Git & GitHub", "Vercel"],
  },
];

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [copied, setCopied] = useState(false);

  const filters = ["All", "Full-Stack App", "No-Code / CMS"];

  const visibleProjects =
    selectedFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === selectedFilter);

  const handleCopyGithub = () => {
    navigator.clipboard.writeText("https://github.com/modelmail57-tech");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-x-hidden">
      {/* Subtle High-Tech Grid & Ambient Glow */}
      <div
        className="pointer-events-none fixed inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.08) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div className="pointer-events-none fixed -top-32 left-1/2 -translate-x-1/2 h-80 w-[38rem] rounded-full bg-cyan-500/15 blur-3xl" />

      {/* Top Navigation */}
      <header className="relative z-10 border-b border-slate-800/80 bg-[#060913]/80 backdrop-blur-md sticky top-0">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-wide">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            <span className="text-white">Francis Dena Boram</span>
            <span className="hidden sm:inline text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
              DEV.PORTFOLIO
            </span>
          </a>

          <nav className="flex items-center gap-5 text-sm text-slate-300">
            <a href="#skills" className="hover:text-cyan-300 transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-cyan-300 transition">
              Projects
            </a>
            <a
              href="#contact"
              className="px-3.5 py-1.5 rounded-lg bg-cyan-400 text-slate-950 font-semibold hover:bg-cyan-300 transition"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-6xl mx-auto px-5 pt-16 pb-20">
        <section className="grid lg:grid-cols-12 gap-10 items-center pb-20 border-b border-slate-800/70">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              AVAILABLE FOR FREELANCE • FIVERR & UPWORK
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Francis Dena Boram
              <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Full-Stack & No-Code Web Builder
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Building clean, responsive web applications with{" "}
              <span className="text-cyan-300 font-medium">React, Node.js, Express & PostgreSQL</span>,
              alongside conversion-focused websites and stores in{" "}
              <span className="text-cyan-300 font-medium">WordPress, Elementor & Shopify</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="px-5 py-3 rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition shadow-[0_0_24px_rgba(34,211,238,0.28)]"
              >
                Explore Projects
              </a>
              <a
                href="https://github.com/modelmail57-tech"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-200 font-medium text-sm hover:border-cyan-400/50 hover:text-cyan-300 transition"
              >
                GitHub Profile
              </a>
            </div>
          </div>

          {/* High-Tech Status Console Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 backdrop-blur-xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-mono text-slate-400">SYSTEM_SPEC.JSON</span>
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
              </div>

              <div className="font-mono text-xs space-y-2.5 text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-500">builder</span>
                  <span className="text-cyan-300">"Francis Dena Boram"</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">stack</span>
                  <span className="text-sky-300">"PERN / React / WP / Shopify"</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">deployment</span>
                  <span className="text-emerald-400">"Vercel + GitHub"</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">focus</span>
                  <span className="text-indigo-300">"Client-Ready Web Solutions"</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 border-b border-slate-800/70">
          <div className="mb-8">
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Technical & Platform Stack
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.label}
                className="rounded-2xl bg-slate-900/65 border border-slate-800/90 p-6 hover:border-cyan-500/40 transition"
              >
                <h3 className="text-sm font-mono uppercase tracking-wider text-cyan-300 mb-4">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-950/90 text-slate-200 border border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16 border-b border-slate-800/70">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                Selected Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Portfolio Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    selectedFilter === filter
                      ? "bg-cyan-400 text-slate-950 font-semibold"
                      : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl bg-slate-900/75 border border-slate-800 p-6 flex flex-col justify-between hover:border-cyan-400/50 transition"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2 py-1 rounded bg-slate-950 text-slate-400 border border-slate-800/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-2 border-t border-slate-800/80 text-xs font-medium">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
                      >
                        Live Demo →
                      </a>
                    ) : (
                      <span className="text-slate-500">In Build / Demo Ready</span>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-300 hover:text-white"
                    >
                      GitHub →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="pt-16">
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/25 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-mono uppercase tracking-widest text-cyan-300">
                Let's Build Together
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Need a Full-Stack App or Business Website?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Reach out for custom web apps, WordPress/Elementor sites, or Shopify stores tailored
                for clean performance and clear user experience.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleCopyGithub}
                className="px-4 py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition cursor-pointer"
              >
                {copied ? "GitHub Link Copied!" : "Copy GitHub URL"}
              </button>
              <a
                href="https://github.com/modelmail57-tech"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-medium text-sm hover:border-cyan-400/50 transition"
              >
                Open GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500 font-mono">
        © {new Date().getFullYear()} Francis Dena Boram • Built with React & Tailwind CSS
      </footer>
    </div>
  );
}