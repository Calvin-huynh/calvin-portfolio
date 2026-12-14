import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowDownToLine, ArrowRight, ArrowUp, ArrowUpRight,
  BarChart3, Blocks, Braces, ChevronDown, Cloud, Code2, Github,
  Linkedin, Mail, MapPin, Menu, X,
} from 'lucide-react'
import { profile, projects, skills, experience, education } from './portfolio.js'

const resumePath = '/Calvin-Huynh-Resume.pdf'

const navigation = [
  { href: '#projects', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

const skillIcons = [BarChart3, Blocks, Code2, Braces, Cloud]

function ResumeLink({ className = '' }) {
  return (
    <a className={className} href={resumePath} download="Calvin-Huynh-Resume.pdf">
      <ArrowDownToLine size={16} aria-hidden="true" />
      Résumé <span className="sr-only">(PDF download)</span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    function onEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }
    document.addEventListener('keydown', onEscape)
    return () => document.removeEventListener('keydown', onEscape)
  }, [menuOpen])

  function closeNavigation(href) {
    if (!menuOpen) return
    setMenuOpen(false)
    // Keep keyboard users at the chosen section when the mobile menu closes.
    requestAnimationFrame(() => document.getElementById(href.slice(1))?.focus({ preventScroll: true }))
  }

  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <a className="wordmark" href="#top" onClick={() => setMenuOpen(false)}>
          <span className="monogram" aria-hidden="true">CH</span>
          <span>{profile.name}</span>
        </a>
        <nav id="primary-nav" aria-label="Main navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'}>
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => closeNavigation(href)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <ResumeLink className="header-resume" />
          <button
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            id="menu-toggle"
            aria-controls="primary-nav"
            aria-expanded={menuOpen}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

function SectionHeading({ id, index, label, children, description }) {
  return (
    <div className="section-intro">
      <p className="eyebrow section-index"><span>{index}</span> {label}</p>
      <h2 id={id}>{children}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="page-width hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" aria-hidden="true" /> Data analytics · Software engineering · Applied AI</p>
          <h1 id="hero-heading">{profile.name}<span className="name-dot" aria-hidden="true">.</span></h1>
          <p className="hero-deck">Building software.<br /><em>Making sense of data.</em></p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button primary-button" href="#projects">Explore my work <ArrowDown size={17} aria-hidden="true" /></a>
            <ResumeLink className="button outline-button" />
          </div>
          <p className="hero-location"><MapPin size={15} aria-hidden="true" /> {profile.location}</p>
        </div>
        <figure className="portrait">
          <div className="portrait-mount">
            <img src="/images/calvin.jpg" alt="Calvin Huynh" width="676" height="810" loading="eager" fetchpriority="high" />
          </div>
          <figcaption><span>CH / Portfolio</span><span>University of Minnesota</span></figcaption>
        </figure>
      </div>
      <div className="page-width hero-end" aria-hidden="true">
        <span>Projects, coursework &amp; practical tools</span>
        <span>Scroll to explore <ArrowDown size={13} /></span>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, wide }) {
  const { id, title, category, status, summary, stack, details, metrics, media, links } = project
  const formattedIndex = String(index + 1).padStart(2, '0')
  return (
    <article id={id} className={index === 0 ? 'project-card wide-project featured-project' : wide ? 'project-card wide-project' : 'project-card'} aria-labelledby={`${id}-title`}>
      <div className="card-content">
        <div className="project-meta">
          <p className="eyebrow"><span className="project-index">{formattedIndex}</span> {category}</p>
          {status && <span className="project-status">{status}</span>}
        </div>
        <h3 id={`${id}-title`}>{title}</h3>
        <p className="project-summary">{summary}</p>
        {metrics?.length > 0 && (
          <dl className="project-metrics">
            {metrics.map(({ value, label }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        )}
        {stack?.length > 0 && (
          <ul className="tag-list" aria-label="Project tools">
            {stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
        )}
        {(details?.length > 0 || links?.length > 0) && (
          <details className="project-details">
            <summary>
              <span>Project details <span className="sr-only">for {title}</span></span>
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <div className="details-content">
              {details?.length > 0 && (
                <dl>
                  {details.map(({ label, text }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {links?.length > 0 && (
                <ul className="project-links" aria-label="Project links">
                  {links.map(({ label, href }) => (
                    <li key={href}><a href={href}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a></li>
                  ))}
                </ul>
              )}
            </div>
          </details>
        )}
      </div>
      {media && (
        <figure className="project-media">
          <div className="media-mount"><img src={media.src} alt={media.alt} loading="lazy" decoding="async" /></div>
          {media.caption && <figcaption>{media.caption}</figcaption>}
        </figure>
      )}
    </article>
  )
}

function Projects() {
  useEffect(() => {
    function revealDirectLink() {
      const id = window.location.hash.slice(1)
      if (!projects.some((project) => project.id === id)) return
      const card = document.getElementById(id)
      const details = card?.querySelector('details')
      if (details) details.open = true
    }
    revealDirectLink()
    window.addEventListener('hashchange', revealDirectLink)
    return () => window.removeEventListener('hashchange', revealDirectLink)
  }, [])

  return (
    <section className="section page-width" id="projects" tabIndex={-1} aria-labelledby="projects-heading">
      <SectionHeading id="projects-heading" index="01" label="Selected work">Projects</SectionHeading>
      <div className="project-grid">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} wide={projects.length % 2 === 0 && index === projects.length - 1} />)}
      </div>
    </section>
  )
}

function About() {
  const paragraphs = Array.isArray(profile.about) ? profile.about : [profile.about]
  return (
    <section className="about-band" id="about" tabIndex={-1} aria-labelledby="about-heading">
      <div className="page-width about-inner">
        <SectionHeading id="about-heading" index="02" label="Background">About me</SectionHeading>
        <div className="about-copy">
          {paragraphs.filter(Boolean).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="education">
            <p className="eyebrow">Education</p>
            <h3>{education.degree}</h3>
            <p>{education.school} <span className="education-date">{education.period}</span></p>
            {education.coursework?.length > 0 && (
              <p className="coursework"><strong>Selected coursework:</strong> {education.coursework.join(', ')}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section page-width skills-section" id="skills" tabIndex={-1} aria-labelledby="skills-heading">
      <SectionHeading id="skills-heading" index="03" label="Technical toolkit">Skills</SectionHeading>
      <div className="skill-grid">
        {skills.map(({ title, items }, index) => {
          const Icon = skillIcons[index] || Code2
          return (
            <div className="skill-card" key={title}>
              <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
              <h3>{title}</h3>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section page-width experience-section" id="experience" tabIndex={-1} aria-labelledby="experience-heading">
      <SectionHeading id="experience-heading" index="04" label="Work history">Experience</SectionHeading>
      <ol className="experience-list">
        {experience.map(({ role, organization, period, location, description }) => (
          <li key={organization}>
            <div className="experience-time">
              <p>{period}</p>
              {location && <p>{location}</p>}
            </div>
            <div>
              <h3>{role}</h3>
              <p className="experience-organization">{organization}</p>
              {Array.isArray(description) ? (
                <ul className="experience-bullets">{description.map((item) => <li key={item}>{item}</li>)}</ul>
              ) : <p className="experience-description">{description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="contact-band" aria-labelledby="contact-heading">
      <div className="page-width">
        <SectionHeading id="contact-heading" index="05" label="Contact">Let’s connect.</SectionHeading>
        <p className="contact-copy">I’m interested in early-career roles in data analytics, software engineering, and applied AI in the Twin Cities.</p>
        <ul className="contact-links">
          {profile.email && <li><a className="button contact-primary" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" /></a></li>}
          <li><a className="button contact-secondary" href={profile.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a></li>
          <li><a className="button contact-secondary" href={profile.github}><Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></li>
          <li><ResumeLink className="button contact-secondary" /></li>
        </ul>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </footer>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content <ArrowRight size={15} aria-hidden="true" /></a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </div>
  )
}
