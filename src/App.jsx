import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Phone, Github, Linkedin, ExternalLink, ArrowRight, Download, Code2, Briefcase, Award, Cloud, Sparkles, ChevronUp } from "lucide-react";

// ---------- THEME TOGGLE (dark/light) ----------
const useTheme = () => {
  const [theme, setTheme] = useState(() =>
    typeof window !== "undefined"
      ? localStorage.getItem("theme") || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : "light"
  );
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (theme === 'dark') root.classList.add('dark');
      else root.classList.remove('dark');
      localStorage.setItem('theme', theme);
    }
  }, [theme]);
  return { theme, setTheme };
};

// ---------- SHARED ANIMATION VARIANTS ----------
const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

// ---------- DATA (edit as needed) ----------
const DATA = {
  name: "Calvin Huynh",
  title: "Computer Science Student",
  email: "Calvinhuynh2005@gmail.com",
  phone: "651-352-1795",
  location: "New Brighton, MN",
  summary:
    "Computer Science student at the University of Minnesota focused on clean, reliable software. Interested in web apps, cloud, and practical products that help people.",
  links: {
    github: "https://github.com/", // add your handle
    linkedin: "https://www.linkedin.com/in/calvinkhuynh", // add your slug
    resume: "/Calvin-Huynh-Resume copy.png", // replace with actual path (put your file in /public)
  },
  skills: [
    "Python", "Java", "C++", "C", "JavaScript", "TypeScript", "React", "HTML/CSS", "Git/GitHub", "Cloud Computing", "R",
  ],
  certifications: [
    { name: "AWS Certified Cloud Practitioner"},
    { name: "AWS Certified AI Practitioner (In Progress)"},
    { name: "AWS Certified Solutions Architect (In Progress)"},
  ],
  experience: [
    {
      company: "Target",
      role: "Food and Beverage Associate",
      period: "May 2024 – Present",
      location: "Roseville, MN",
      logo: "/target.png",
      bullets: [
        "Learned all required tasks quickly to maximize performance.",
        "Contributed to team success by completing jobs quickly and accurately.",
        "Developed strong cooperative relationships with coworkers and managers.",
        "Onboarded new team members on procedures and safety.",
      ],
    },
    {
      company: "Tram’s Hair Styling",
      role: "Salon Operations Assistant",
      period: "Aug 2018 – Present",
      location: "Minneapolis, MN",
      logo: "/tramlogo.png",
      bullets: [
        "Built an appointment web page reflecting the business vision (helped increase revenue).",
        "Managed end‑to‑end appointment scheduling to reduce wait times.",
        "Provided client‑first service and maintained a clean, welcoming environment.",
      ],
    },
    {
      company: "Irondale High School",
      role: "Teaching Assistant",
      period: "Jan 2023 – Jun 2023",
      location: "Minneapolis, MN",
      logo: "/irondale.png",
      bullets: [
        "Supported classroom management and materials organization.",
        "Tutored students 1:1 and in small groups to reinforce concepts.",
      ],
    },
    {
      company: "Cub Foods",
      role: "Cashier/Grocery Associate",
      period: "May 2022 – Sep 2022",
      location: "St Anthony, MN",
      logo: "/cublogo.svg",
      bullets: [
        "Operated POS with accuracy; built relationships with returning customers.",
        "Trained new employees on store policies and task flow.",
      ],
    },
  ],
  projects: [
    {
      name: "Pickleball Court Finder (In Progress)",
      description:
        "React + Leaflet app that uses Google Maps to locate nearby pickleball courts by ZIP code.",
      stack: ["React", "Leaflet", "Google Maps API"],
      links: { live: "#", repo: "#" },
    },
    {
      name: "Chess Game",
      description:
        "Terminal + GUI‑ready chess engine implemented in Java with legal move validation.",
      stack: ["Java"],
      links: { live: "#", repo: "#" },
    },
    {
      name: "Tram’s Hair Styling Website (In Progress)",
      description:
        "Responsive site for appointment booking and showcasing services; built with HTML/CSS/JS.",
      stack: ["HTML", "CSS", "JavaScript"],
      links: { live: "#", repo: "#" },
    },
  ],
};

// ---------- SMALL UTIL ----------
const Section = ({ id, title, icon: Icon, children }) => (
  <section id={id} className="scroll-mt-24 py-16 sm:py-24">
    <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true, margin: "-100px" }}>
      <div className="flex items-center gap-3 mb-8">
        {Icon && <Icon className="w-6 h-6" />}
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h2>
      </div>
      {children}
    </motion.div>
  </section>
);

const Chip = ({ children }) => (
  <span className="px-3 py-1 rounded-full text-sm border border-zinc-300/60 dark:border-zinc-700/80 bg-zinc-50 dark:bg-zinc-900/60">
    {children}
  </span>
);

const Card = ({ children, className = "" }) => (
  <motion.div
    variants={fadeInUp}
    className={`rounded-2xl border border-zinc-200/70 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/60 backdrop-blur p-6 shadow-sm hover:shadow-md transition-shadow ${className}`}
  >
    {children}
  </motion.div>
);

// ---------- SCROLL TO TOP ----------
const ScrollTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-lg"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// ---------- MAIN PAGE ----------
export default function App() {
  const { theme, setTheme } = useTheme();

  // nice subtle gradient mesh
  const bg = useMemo(
    () => (
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[40rem] w-[90rem] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12),transparent_60%)]" />
        <div className="absolute top-64 -left-32 h-96 w-96 blur-3xl rounded-full bg-[rgba(16,185,129,0.12)]" />
        <div className="absolute bottom-0 -right-20 h-80 w-80 blur-3xl rounded-full bg-[rgba(244,114,182,0.12)]" />
      </div>
    ),
    []
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-zinc-900 text-zinc-900 dark:text-zinc-100">
      {bg}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-950/50 border-b border-zinc-200/60 dark:border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight">{DATA.name}</a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:opacity-80">About</a>
            <a href="#skills" className="hover:opacity-80">Skills</a>
            <a href="#projects" className="hover:opacity-80">Projects</a>
            <a href="#experience" className="hover:opacity-80">Experience</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={DATA.links.resume} className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-300/70 dark:border-zinc-700/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition" download>
              <Download className="w-4 h-4" /> <span className="text-sm">Resume</span>
            </a>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-300/70 dark:border-zinc-700/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24">
          <motion.div
            variants={stagger}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <motion.div variants={fadeInUp} className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs border border-zinc-300/70 dark:border-zinc-700/80 mb-4">
                <Cloud className="w-4 h-4" />
                <span>AWS‑curious • Web + Cloud • Open to internships</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
                Building simple, useful software — with care for users and craft.
              </h1>
              <p className="mt-5 text-zinc-600 dark:text-zinc-300 max-w-2xl">
                {DATA.summary}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow hover:opacity-90">
                  <Code2 className="w-4 h-4" /> View Projects
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-300/70 dark:border-zinc-700/80 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <ArrowRight className="w-4 h-4" /> Get in Touch
                </a>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <a href={DATA.links.github} aria-label="GitHub" className="hover:opacity-80"><Github className="w-5 h-5"/></a>
                <a href={DATA.links.linkedin} aria-label="LinkedIn" className="hover:opacity-80"><Linkedin className="w-5 h-5"/></a>
              </div>
              <div className="mt-6 flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-300">
                <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" /> {DATA.location}</span>
                <a className="inline-flex items-center gap-2 hover:underline" href={`mailto:${DATA.email}`}><Mail className="w-4 h-4" /> {DATA.email}</a>
                <a className="inline-flex items-center gap-2 hover:underline" href={`tel:${DATA.phone.replace(/[^\d]/g, '')}`}><Phone className="w-4 h-4" /> {DATA.phone}</a>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="lg:col-span-5">
              <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-zinc-200/70 dark:border-zinc-800/80 shadow-sm">
              <img
                src="/portfolioimg.jpg"
                alt="Calvin Huynh"
                loading="eager"
                className="h-full w-full object-cover"
              />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ABOUT */}
        <Section id="about" title="About" icon={Sparkles}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2">
              <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
                I’m a CS student at the University of Minnesota who loves building things that feel fast,
                elegant, and helpful. Recently I’ve been exploring cloud fundamentals and mapping
                experiences. Outside of class, I help my family’s salon with operations and a website — I enjoy
                taking real problems and shipping practical tools.
              </p>
            </Card>
            <Card>
              <div className="flex items-center gap-3 mb-3"><Award className="w-5 h-5" /><h3 className="font-medium">Certifications</h3></div>
              <ul className="space-y-2 text-sm">
                {DATA.certifications.map((c) => (
                  <li key={c.name} className="flex items-center justify-between"><span>{c.name}</span><span className="text-zinc-500">{c.year}</span></li>
                ))}
              </ul>
            </Card>
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills" title="Skills" icon={Code2}>
          <motion.div variants={stagger} initial="initial" whileInView="animate" viewport={{ once: true }} className="flex flex-wrap gap-2">
            {DATA.skills.map((s) => (
              <motion.div variants={fadeInUp} key={s}><Chip>{s}</Chip></motion.div>
            ))}
          </motion.div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" title="Projects" icon={ExternalLink}>
          <motion.div variants={stagger} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DATA.projects.map((p) => (
              <Card key={p.name}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-lg leading-tight">{p.name}</h3>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{p.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((t) => <Chip key={t}>{t}</Chip>)}
                </div>
                <div className="mt-4 flex items-center gap-4 text-sm">
                  <a href={p.links.live} className="inline-flex items-center gap-2 hover:underline"><ExternalLink className="w-4 h-4"/> Live</a>
                  <a href={p.links.repo} className="inline-flex items-center gap-2 hover:underline"><Github className="w-4 h-4"/> Repo</a>
                </div>
              </Card>
            ))}
          </motion.div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" title="Experience" icon={Briefcase}>
          <div className="space-y-6">
            {DATA.experience.map((e) => (
              <Card key={e.company}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {e.logo ? (
                      <img
                      src={e.logo}
                      alt={`${e.company} logo`}
                      className="h-8 w-8 rounded-lg object-contain bg-white dark:bg-zinc-900 ring-1 ring-zinc-200/70 dark:ring-zinc-800/80 p-1"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-lg grid place-items-center bg-zinc-100 dark:bg-zinc-800 ring-1 ring-zinc-200/70 dark:ring-zinc-800/80 text-xs font-semibold">
                      {e.company.split(' ').map(w => w[0]).join('').slice(0,3)}
                    </div>
                  )}
                  <div>
                    <h3 className="font-medium">{e.role} • {e.company}</h3>
                    <div className="text-sm text-zinc-500">{e.location}</div>
                  </div>
                </div>
                <div className="text-sm text-zinc-500">{e.period}</div>
              </div>
                <ul className="mt-3 list-disc pl-5 space-y-1 text-sm">
                  {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" title="Contact" icon={Mail}>
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium">Let’s connect</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                  Whether you’re hiring for an internship, want to talk projects, or just say hi — I’d love to hear from you.
                </p>
                <div className="mt-4 space-y-2 text-sm">
                  <a className="flex items-center gap-2 hover:underline" href={`mailto:${DATA.email}`}>
                    <Mail className="w-4 h-4" /> {DATA.email}
                  </a>
                  <a className="flex items-center gap-2 hover:underline" href={`tel:${DATA.phone.replace(/[^\d]/g, '')}`}>
                    <Phone className="w-4 h-4" /> {DATA.phone}
                  </a>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> {DATA.location}
                  </div>
                </div>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const subject = encodeURIComponent(`Portfolio contact from ${fd.get('name')}`);
                  const body = encodeURIComponent(`${fd.get('message')}` + "\n\n— " + fd.get('email'));
                  window.location.href = `mailto:${DATA.email}?subject=${subject}&body=${body}`;
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block text-sm mb-1">Name</label>
                  <input name="name" required className="w-full px-3 py-2 rounded-xl border border-zinc-300/70 dark:border-zinc-700/80 bg-white/80 dark:bg-zinc-900/60" />
                </div>
                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <input type="email" name="email" required className="w-full px-3 py-2 rounded-xl border border-zinc-300/70 dark:border-zinc-700/80 bg-white/80 dark:bg-zinc-900/60" />
                </div>
                <div>
                  <label className="block text-sm mb-1">Message</label>
                  <textarea name="message" rows={4} required className="w-full px-3 py-2 rounded-xl border border-zinc-300/70 dark:border-zinc-700/80 bg-white/80 dark:bg-zinc-900/60" />
                </div>
                <button type="submit" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow hover:opacity-90">
                  <Mail className="w-4 h-4" /> Send
                </button>
              </form>
            </div>
          </Card>
        </Section>

        <footer className="py-14 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} {DATA.name}. Built with React, Tailwind, and Framer Motion.
        </footer>
      </main>

      <ScrollTop />
    </div>
  );
}

// ---------- QUICK SETUP NOTES ----------
// 1) Put your resume PDF in /public as Resume.pdf or update DATA.links.resume
// 2) Update your GitHub/LinkedIn links in DATA.links
// 3) Deploy on Vercel/Netlify after running: npm run build
