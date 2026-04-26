import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  ChevronRight,
  ExternalLink,
  FileSpreadsheet,
  Globe2,
  Sparkles,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Makes Cents Finance",
    type: "AI-assisted content brand",
    status: "Live",
    icon: Globe2,
    description:
      "A personal finance blog built to make money concepts simple for young professionals. AI supports ideation, research, editing, SEO, design prompts, and distribution.",
    impact: "Built a public platform, newsletter funnel, and reusable content engine.",
    tags: ["Content Strategy", "SEO", "Lovable", "AI Writing", "Finance"],
    link: "https://www.makescentfinance.online/",
    featured: true,
  },
  {
    title: "Budget Template + Dashboard",
    type: "Personal finance product",
    status: "Prototype",
    icon: FileSpreadsheet,
    description:
      "A premium-feeling budget and net worth dashboard designed to help users track spending, wealth, and progress with clarity.",
    impact: "Turns personal finance behaviour into a simple visual operating system.",
    tags: ["Google Sheets", "Dashboard", "Automation", "Product Design"],
    link: "#",
    featured: true,
  },
  {
    title: "Custom GPT Library",
    type: "Personal productivity system",
    status: "Building",
    icon: Bot,
    description:
      "A collection of task-specific GPTs for sales prep, finance content, interview practice, travel planning, and personal productivity.",
    impact: "Reusable AI assistants that compress repetitive thinking and improve output quality.",
    tags: ["GPTs", "Prompt Design", "Productivity", "Knowledge Work"],
    link: "https://chatgpt.com/g/g-69ed6a2b5d148191bdd398f7adcb5d4e-mandarin-travel-coach",
    featured: false,
  },
  {
    title: "AI Sales Research Workflows",
    type: "GTM enablement workflow",
    status: "In use",
    icon: BriefcaseBusiness,
    description:
      "AI-powered account research, executive POV generation, email drafting, and meeting-prep workflows for enterprise sales conversations.",
    impact: "Transforms public signals into sharper outreach, stronger discovery, and faster preparation.",
    tags: ["Sales", "Research", "Enterprise GTM", "Automation"],
    link: "#",
    featured: true,
  },
];

export default function AIProjectsPortfolio() {
  return (
    <div className="min-h-screen bg-[#070A12] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-10%] top-[10%] h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[25%] h-[32rem] w-[32rem] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-2xl shadow-cyan-500/10 backdrop-blur">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide">Danusha Seneviratne</p>
            <p className="text-xs text-white/50">AI-native portfolio</p>
          </div>
        </div>
        <nav className="hidden items-center gap-7 text-sm text-white/60 md:flex">
          <a href="#projects" className="hover:text-white">
            Projects
          </a>
        </nav>
        <Button className="rounded-full bg-white text-black hover:bg-white/90">
          View projects <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur">
              <Zap className="h-4 w-4 text-cyan-300" />
              Building practical AI projects across content, finance, sales, and automation
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
              Proof that I do not just talk about AI.
              <span className="block bg-gradient-to-r from-cyan-200 via-white to-violet-200 bg-clip-text text-transparent">
                I build with it.
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
              A curated portfolio of AI-assisted projects, experiments, workflows, and products - showing how I use AI to
              create, automate, research, sell, learn, and ship.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button className="h-12 rounded-full bg-cyan-300 px-6 font-semibold text-black hover:bg-cyan-200">
                Explore the work <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="h-12 rounded-full border-white/15 bg-white/5 px-6 text-white hover:bg-white/10 hover:text-white"
              >
                Download project snapshot
              </Button>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
              {[
                ["3+", "AI projects"],
                ["4", "Core use cases"],
                ["Daily", "AI workflow"],
              ].map(([number, label]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
                  <p className="text-3xl font-semibold">{number}</p>
                  <p className="mt-1 text-sm text-white/50">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            id="projects"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/20 via-violet-400/20 to-emerald-400/10 blur-2xl" />
            <Card className="relative overflow-hidden rounded-[2.5rem] border-white/10 bg-white/[0.06] text-white shadow-2xl shadow-black/40 backdrop-blur-xl">
              <CardContent className="p-6 md:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/50">AI operating system</p>
                    <h2 className="mt-1 text-2xl font-semibold">Project Command Centre</h2>
                  </div>
                  <div className="rounded-2xl bg-emerald-400/15 px-3 py-1 text-sm text-emerald-200">Live</div>
                </div>

                <div className="max-h-[42rem] space-y-4 overflow-y-auto pr-1">
                  {projects.map((project, index) => {
                    const Icon = project.icon;
                    return (
                      <motion.a
                        key={project.title}
                        href={project.link}
                        target={project.link.startsWith("http") ? "_blank" : undefined}
                        rel={project.link.startsWith("http") ? "noreferrer" : undefined}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
                        className="group block rounded-3xl border border-white/10 bg-black/20 p-4 transition hover:bg-white/10"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="font-semibold">{project.title}</p>
                                <p className="mt-1 text-sm text-white/50">{project.type}</p>
                              </div>
                              <span className="rounded-full border border-white/10 px-2 py-1 text-xs text-white/50">
                                {project.status}
                              </span>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-white/65">{project.description}</p>
                            <p className="mt-2 text-sm text-white/55">
                              <span className="text-white/80">Impact:</span> {project.impact}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {project.tags.map((tag) => (
                                <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/60">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="mt-4 flex items-center text-sm text-white/60 group-hover:text-white">
                              View project <ExternalLink className="ml-2 h-4 w-4" />
                            </div>
                          </div>
                        </div>
                      </motion.a>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>
        <footer className="mx-auto max-w-7xl px-6 pb-10 text-center text-sm text-white/35">
          Built with AI as a creative, strategic, and technical partner.
        </footer>
      </main>
    </div>
  );
}
