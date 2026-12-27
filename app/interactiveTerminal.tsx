"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { CornerDownLeft, Github, Linkedin, Mail, MapPin, Instagram } from "lucide-react";

type Entry = {
  id: number;
  command: string;
  output: ReactNode;
};

const commands = [
  "help",
  "whoami",
  "about",
  "skills",
  "experience",
  "projects",
  "certifications",
  "contact",
  "resume",
  "ls",
  "cat",
  "pwd",
  "date",
  "clear",
];

const skillGroups = [
  { name: "languages", items: ["Flutter", "Dart", "Kotlin", "Swift", "Python"] },
  { name: "architecture", items: ["Clean Architecture", "DDD", "MVC", "MVVM"] },
  { name: "state management", items: ["GetX", "Bloc", "Provider", "Riverpod"] },
  { name: "data & integrations", items: ["Firebase", "Firestore", "Hive", "SQLite", "REST APIs", "Stripe", "Google Maps"] },
  { name: "release & tooling", items: ["GitHub Actions", "Fastlane", "Jenkins", "Bamboo", "Play Console", "App Store Connect"] },
];

const experience = [
  {
    title: "Release Engineer",
    company: "Elixr Labs",
    period: "May 2026 – Present · Kerala, India",
    details: [
      "Own the Android and iOS release lifecycle, including CI/CD pipelines with Bamboo, GitHub Actions, and Fastlane.",
      "Automate versioning, code signing, beta distribution, and production releases.",
      "Coordinate release schedules and troubleshoot build issues with development, QA, and product teams.",
    ],
  },
  {
    title: "Senior Software Developer (Flutter)",
    company: "Ferns IT Solutions",
    period: "Dec 2022 – May 2026 · Kerala, India",
    details: [
      "Delivered 8+ production mobile apps serving 5,000+ users.",
      "Built a multi-vendor food platform and an offline-first POS system used across restaurant locations.",
      "Reduced API response time from 2.5s to 1.2s; integrated Stripe, Google Maps, and Google Business Profile APIs.",
    ],
  },
  {
    title: "Software Development Intern (Flutter, Kotlin)",
    company: "RichkenMedia",
    period: "Mar 2022 – Nov 2022",
    details: [
      "Worked on a content-streaming application using DDD and Bloc.",
      "Supported backend API integration and debugging.",
    ],
  },
  {
    title: "Full-stack Development Intern (Python)",
    company: "Quest Innovative Solutions",
    period: "Oct 2021 – Nov 2022",
    details: ["Built full-stack web features and collaborated through the software development lifecycle."],
  },
];

const projects = [
  {
    name: "online-order-management-system",
    stack: "Flutter · Firebase · REST API · GetX",
    details: ["Centralized dashboard for web and app orders", "Real-time incoming order alerts", "Reduced manual staff coordination by 40%"],
  },
  {
    name: "multi-vendor-food-platform",
    stack: "Flutter · Firebase · GetX · Stripe",
    details: ["5,000+ active users", "99.9% Stripe transaction success", "Real-time tracking and push notifications"],
  },
  {
    name: "offline-pos-waiter-system",
    stack: "Flutter · Hive · Local Networking",
    details: ["Offline-first architecture with reliable service during outages", "QR-based device pairing", "Deployed across 10+ restaurants"],
  },
];

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 text-lg font-semibold text-white">{children}</h2>;
}

function TextList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 text-sm leading-6 text-neutral-300">
      {items.map((item) => <li key={item}><span className="mr-2 text-green-500">›</span>{item}</li>)}
    </ul>
  );
}

const pixelLetters: Record<string, string[]> = {
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  V: ["10001", "10001", "10001", "10001", "01010", "01010", "00100"],
};

function PixelNameGraphic() {
  let column = 0;
  const pixels = Array.from("PRANAV P").flatMap((letter, letterIndex) => {
    if (letter === " ") {
      column += 4;
      return [];
    }
    const startColumn = column;
    column += 6;
    return pixelLetters[letter].flatMap((row, y) =>
      Array.from(row).flatMap((cell, x) =>
        cell === "1"
          ? [<rect key={`${letterIndex}-${x}-${y}`} x={35 + (startColumn + x) * 5} y={65 + y * 6} width="5" height="5" fill={y < 2 ? "#86efac" : "#4ade80"} />]
          : [],
      ),
    );
  });

  return (
    <svg viewBox="0 0 300 180" role="img" aria-labelledby="welcome-graphic-title" className="h-auto w-full">
      <title id="welcome-graphic-title">Pranav P written in retro pixel lettering</title>
      <rect x="12" y="20" width="276" height="140" fill="#07110b" stroke="#14532d" strokeWidth="2" />
      <rect x="19" y="27" width="262" height="126" fill="none" stroke="#10381f" />
      <rect x="28" y="36" width="5" height="5" fill="#4ade80" />
      <text x="41" y="42" fill="#4b8060" fontSize="7" fontFamily="monospace" letterSpacing="1">PLAYER 01 / PORTFOLIO</text>
      <text x="270" y="42" textAnchor="end" fill="#4b8060" fontSize="7" fontFamily="monospace">ONLINE</text>
      {pixels}
      <path d="M41 119h218" stroke="#10381f" strokeWidth="2" />
      <text x="150" y="137" textAnchor="middle" fill="#86efac" fontSize="8" fontFamily="monospace" letterSpacing="1.5">FLUTTER DEV · RELEASE ENGINEER</text>
    </svg>
  );
}

function BootScreen({ progress }: { progress: number }) {
  return (
    <main className="flex h-[100dvh] items-center justify-center overflow-hidden bg-[#050806] px-5 text-neutral-100">
      <section role="status" aria-live="polite" aria-label="Loading portfolio" className="w-full max-w-md rounded-xl border border-green-900/60 bg-[#080d0a] p-5 shadow-[0_0_60px_rgba(34,197,94,0.08)] sm:p-7">
        <div className="mx-auto w-full max-w-[250px]">
          <PixelNameGraphic />
        </div>
        <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-green-300">
          <span>INITIALIZING PORTFOLIO</span>
          <span className="boot-status">BOOT {Math.round(progress).toString().padStart(3, "0")}%</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden bg-green-950/80" aria-hidden="true">
          <div style={{ width: `${progress}%` }} className="h-full bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.7)]" />
        </div>
        <div className="mt-3 flex justify-between font-mono text-[10px] text-neutral-500">
          <span>Loading terminal modules</span>
          <span className="text-green-500">OK</span>
        </div>
      </section>
    </main>
  );
}

function CommandOutput({ command }: { command: string }) {
  const [name, ...args] = command.trim().toLowerCase().split(/\s+/);

  switch (name) {
    case "help":
    case "?":
      return (
        <div className="space-y-3">
          <p className="text-neutral-300">Try a command to explore the portfolio:</p>
          <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
            {[
              ["whoami", "Show a quick introduction"],
              ["skills", "List technical skills"],
              ["experience", "Browse work experience"],
              ["projects", "Explore selected projects"],
              ["certifications", "View certifications"],
              ["contact", "Find contact and social links"],
              ["resume", "Open or download my resume"],
              ["ls", "List available portfolio files"],
              ["cat <file>", "Read a portfolio file"],
              ["pwd", "Print the current directory"],
              ["date", "Print the current date and time"],
              ["clear", "Clear the terminal"],
            ].map(([cmd, description]) => (
              <p key={cmd} className="text-sm"><code className="text-green-300">{cmd.padEnd(17)}</code><span className="text-neutral-400">{description}</span></p>
            ))}
          </div>
          <p className="text-xs text-neutral-500">Tip: use ↑ / ↓ to revisit commands, Tab to complete a command, and Ctrl+L to clear.</p>
        </div>
      );
    case "whoami":
    case "about":
      return (
        <div className="space-y-3">
          <SectionTitle>Pranav P <span className="font-normal text-green-400">· Flutter Developer · Release Engineer</span></SectionTitle>
          <p className="max-w-3xl leading-7 text-neutral-300">
            Flutter developer with 4 years of experience designing and shipping cross-platform mobile applications, from multi-vendor marketplaces to offline-first POS systems used across 20+ restaurant locations. Experienced with Clean Architecture, state management, Firebase, payment and maps integrations, and taking features from architecture through production release.
          </p>
          <p className="flex items-center gap-2 text-sm text-neutral-400"><MapPin size={15} />Thiruvananthapuram, Kerala, India</p>
        </div>
      );
    case "skills":
      return (
        <div className="space-y-4">
          <SectionTitle>Technical skills</SectionTitle>
          {skillGroups.map((group) => (
            <div key={group.name}>
              <p className="mb-1 text-sm text-green-300">{group.name}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => <span key={skill} className="rounded border border-green-900/70 bg-green-950/30 px-2.5 py-1 text-xs text-neutral-200">{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      );
    case "experience":
      return (
        <div className="space-y-6">
          <SectionTitle>Experience</SectionTitle>
          {experience.map((job) => (
            <article key={job.company} className="border-l border-green-900 pl-4">
              <h3 className="font-medium text-white">{job.title}</h3>
              <p className="text-sm text-green-300">{job.company} <span className="text-neutral-500">· {job.period}</span></p>
              <div className="mt-2"><TextList items={job.details} /></div>
            </article>
          ))}
        </div>
      );
    case "projects":
      return (
        <div className="space-y-6">
          <SectionTitle>Selected projects</SectionTitle>
          {projects.map((project) => (
            <article key={project.name}>
              <h3 className="font-medium text-white">{project.name}</h3>
              <p className="mb-2 text-xs text-green-300">{project.stack}</p>
              <TextList items={project.details} />
            </article>
          ))}
        </div>
      );
    case "certifications":
      return (
        <div className="space-y-4">
          <SectionTitle>Certifications</SectionTitle>
          <div><p className="text-white">DevOps Foundations</p><p className="text-sm text-neutral-400">LinkedIn · Issued Jun 2026</p></div>
          <div><p className="text-white">Foundations of Cybersecurity</p><p className="text-sm text-neutral-400">Google · Issued Oct 2025</p><a className="text-sm text-green-300 hover:underline" href="https://www.coursera.org/account/accomplishments/verify/VD8VV4BBPBWF" target="_blank" rel="noreferrer">View credential ↗</a></div>
          <div><p className="text-white">Build Website with WordPress</p><p className="text-sm text-neutral-400">Coursera Project Network · Issued Jul 2024</p><a className="text-sm text-green-300 hover:underline" href="https://www.coursera.org/account/accomplishments/verify/VXHJCURTMUAC" target="_blank" rel="noreferrer">View credential ↗</a></div>
        </div>
      );
    case "contact":
      return (
        <div className="space-y-4">
          <SectionTitle>Let&apos;s connect</SectionTitle>
          <p className="text-neutral-300">Based in Thiruvananthapuram, Kerala, India.</p>
          <div className="flex flex-wrap gap-3">
            <a className="terminal-link" href="mailto:pranavps962@gmail.com"><Mail size={15} />Email</a>
            <a className="terminal-link" href="https://github.com/hashcode404" target="_blank" rel="noreferrer"><Github size={15} />GitHub</a>
            <a className="terminal-link" href="https://www.linkedin.com/in/pranav-p-a882331b3/" target="_blank" rel="noreferrer"><Linkedin size={15} />LinkedIn</a>
            <a className="terminal-link" href="https://www.instagram.com/hashcode.404" target="_blank" rel="noreferrer"><Instagram size={15} />Instagram</a>
          </div>
        </div>
      );
    case "resume":
      return (
        <p className="text-neutral-300">
          Resume ready: <a className="text-green-300 underline underline-offset-4" href="/Pranav_P.pdf" download>download Pranav_P.pdf</a>
        </p>
      );
    case "ls": {
      const files = ["about.txt", "skills.txt", "experience.txt", "projects.txt", "certifications.txt", "contact.txt", "resume.pdf"];
      const requestedFile = args[0]?.replace(/^\.\//, "");
      if (requestedFile && !files.includes(requestedFile)) {
        return <p className="text-amber-300">ls: cannot access &apos;{args[0]}&apos;: no such file or directory</p>;
      }
      return <p className="flex flex-wrap gap-x-5 gap-y-2 text-green-300">{(requestedFile ? [requestedFile] : files).map((file) => <span key={file}>{file}</span>)}</p>;
    }
    case "pwd":
      return <p className="text-neutral-300">/home/visitor/portfolio</p>;
    case "date":
      return <p className="text-neutral-300">{new Date().toLocaleString()}</p>;
    case "cat": {
      const fileCommands: Record<string, string> = {
        "about.txt": "about",
        "skills.txt": "skills",
        "experience.txt": "experience",
        "projects.txt": "projects",
        "certifications.txt": "certifications",
        "contact.txt": "contact",
        "resume.pdf": "resume",
      };
      const file = args[0]?.replace(/^\.\//, "");
      return file && fileCommands[file]
        ? <CommandOutput command={fileCommands[file]} />
        : <p className="text-amber-300">cat: {args[0] ?? "missing operand"}: no such file</p>;
    }
    default:
      return (
        <p className="text-amber-300">
          {name}: command not found. Type <code className="text-green-300">help</code> to see available commands.
        </p>
      );
  }
}

export default function InteractiveTerminal() {
  const [booting, setBooting] = useState(true);
  const [bootProgress, setBootProgress] = useState(0);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputEndRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  useEffect(() => {
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 500 : 1800;
    const start = performance.now();
    let frame = 0;

    const updateProgress = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setBootProgress(progress * 100);
      if (progress < 1) {
        frame = window.requestAnimationFrame(updateProgress);
      } else {
        setBooting(false);
      }
    };

    frame = window.requestAnimationFrame(updateProgress);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [entries]);

  const runCommand = (rawCommand: string) => {
    const command = rawCommand.trim();
    if (!command) return;
    setHistory((previous) => [...previous, command]);
    setHistoryIndex(null);
    if (command.toLowerCase() === "clear") {
      setEntries([]);
      setInput("");
      return;
    }
    setEntries((previous) => [...previous, { id: nextId.current++, command, output: <CommandOutput command={command} /> }]);
    setInput("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const index = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(index);
      setInput(history[index]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === null) return;
      const index = historyIndex + 1;
      setHistoryIndex(index >= history.length ? null : index);
      setInput(index >= history.length ? "" : history[index]);
    } else if (event.key === "Tab") {
      event.preventDefault();
      if (input.includes(" ")) return;
      const matches = commands.filter((command) => command.startsWith(input.toLowerCase()));
      if (matches.length === 1) setInput(`${matches[0]} `);
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") {
      event.preventDefault();
      setEntries([]);
    }
  };

  if (booting) return <BootScreen progress={bootProgress} />;

  return (
    <main className="h-[100dvh] overflow-hidden px-3 py-5 text-neutral-100 sm:px-6 sm:py-8">
      <div className="mx-auto flex h-full min-h-0 w-full max-w-5xl flex-col">
        <section className="terminal-window flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-green-900/60 bg-[#080d0a]/95 shadow-[0_24px_100px_rgba(0,0,0,0.55),0_0_40px_rgba(34,197,94,0.06)]">
          <div className="flex shrink-0 items-center justify-between border-b border-white/5 bg-white/[0.025] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2" aria-label="Terminal window">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
            <p className="font-mono text-xs text-neutral-500">visitor@pranav: ~/portfolio</p>
            <span className="w-10" aria-hidden="true" />
          </div>

          <div className="terminal-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 font-mono text-[13px] leading-6 sm:px-7 sm:py-6 sm:text-sm">
            <div className="mb-7 flex flex-col gap-5 border-b border-green-950/80 pb-6 sm:flex-row sm:items-center sm:gap-8">
              <div className="relative w-full max-w-[250px] shrink-0 sm:max-w-[280px]">
                <PixelNameGraphic />
              </div>
              <div className="min-w-0">
                <p className="mt-1 text-sm text-green-300">Flutter Developer <span className="text-green-900">/</span> Release Engineer</p>
                <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-400">Building mobile experiences from first commit to production. Explore my work with a command or choose a shortcut.</p>
                <p className="mt-3 text-xs text-neutral-500">Try <button className="text-green-300 underline decoration-green-900 underline-offset-4 hover:text-green-200" onClick={() => runCommand("help")}>help</button>, or start here:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["whoami", "skills", "projects", "contact"].map((command) => (
                    <button key={command} onClick={() => runCommand(command)} className="rounded-md border border-green-900/70 bg-green-950/20 px-2.5 py-1 text-xs text-green-300 transition hover:border-green-500/70 hover:bg-green-950/50">
                      {command}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5" aria-live="polite">
              {entries.map((entry) => (
                <div key={entry.id}>
                  <p className="break-all text-neutral-200"><span className="text-green-400">visitor@pranav:~$</span> {entry.command}</p>
                  <div className="mt-1 pl-0.5">{entry.output}</div>
                </div>
              ))}
              <div ref={outputEndRef} />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex shrink-0 items-center gap-2 border-t border-white/5 bg-black/20 px-4 py-3 sm:px-7">
            <label htmlFor="terminal-input" className="shrink-0 font-mono text-xs text-green-400 sm:text-sm">visitor@pranav:~$</label>
            <input
              ref={inputRef}
              id="terminal-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Enter a portfolio command"
              className="min-w-0 flex-1 bg-transparent font-mono text-sm text-neutral-100 outline-none placeholder:text-neutral-600"
              placeholder="type a command..."
            />
            <button type="submit" aria-label="Run command" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-green-500/10 text-green-300 transition hover:bg-green-500/20 hover:text-green-200">
              <CornerDownLeft size={17} />
            </button>
          </form>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-2 px-1 pt-3 text-[11px] text-neutral-600">
          <span>Built with Next.js · React · curiosity</span>
          <span>↑ / ↓ history <span className="mx-1 text-neutral-700">·</span> Tab autocomplete <span className="mx-1 text-neutral-700">·</span> Ctrl+L clear</span>
        </footer>
      </div>
    </main>
  );
}
