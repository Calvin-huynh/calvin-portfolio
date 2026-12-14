import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowDownToLine, ArrowRight, ArrowUp, ArrowUpRight,
  ChevronDown, Menu, X,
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

function SectionHeading({ id, children }) {
  return (
    <div className="section-intro">
      <h2 id={id}>{children}</h2>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero page-width" aria-labelledby="hero-heading">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">University of Minnesota · Computer Science</p>
          <h1 id="hero-heading">{profile.name}</h1>
          <p className="hero-deck">Data analytics, software &amp; applied AI</p>
          <p className="hero-summary">I’ve tested what pickleball ratings can tell us about who wins, built a tool to review match footage, and worked on a website for my family’s salon.</p>
          <div className="hero-actions">
            <a className="button primary-button" href="#projects">See my work <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="inline-link" href={profile.github}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a className="inline-link" href={profile.linkedin}>LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className="portrait">
          <img src="/images/calvin.jpg" alt="Calvin Huynh" width="676" height="810" loading="eager" fetchPriority="high" />
          <figcaption>{profile.location}</figcaption>
        </figure>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  const { id, title, category, status, summary, stack, details, media, links } = project
  const formattedIndex = String(index + 1).padStart(2, '0')
  return (
    <article id={id} className={media ? 'project-card with-media' : 'project-card'} aria-labelledby={`${id}-title`}>
      <span className="project-index" aria-hidden="true">{formattedIndex}</span>
      <div className="card-content">
        <p className="project-meta">{category}{status && ` / ${status}`}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p className="project-summary">{summary}</p>
        {index === 0 && <p className="project-finding"><strong>80 / 95</strong> correct with the simple rating rule, versus 79 / 95 for either model.</p>}
        {stack?.length > 0 && <p className="project-stack">{stack.join(' · ')}</p>}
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
              {!media && links?.length > 0 && (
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
          <figcaption>
            {media.caption}
            {links?.map(({ label, href }) => (
              <a key={href} className="figure-link" href={href}>{label} <ArrowUpRight size={13} aria-hidden="true" /></a>
            ))}
          </figcaption>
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
      <SectionHeading id="projects-heading">Selected work</SectionHeading>
      <div className="project-list">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </div>
    </section>
  )
}

function About() {
  const paragraphs = Array.isArray(profile.about) ? profile.about : [profile.about]
  return (
    <section className="about-band" id="about" tabIndex={-1} aria-labelledby="about-heading">
      <div className="page-width about-inner">
        <SectionHeading id="about-heading">About me</SectionHeading>
        <div className="about-copy">
          {paragraphs.filter(Boolean).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="education">
            <p className="education-label">Education</p>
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
      <SectionHeading id="skills-heading">Skills</SectionHeading>
      <div className="skill-grid">
        {skills.map(({ title, items }) => (
          <div className="skill-row" key={title}>
            <h3>{title}</h3>
            <p>{items.join(' · ')}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section page-width experience-section" id="experience" tabIndex={-1} aria-labelledby="experience-heading">
      <SectionHeading id="experience-heading">Experience</SectionHeading>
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
        <SectionHeading id="contact-heading">Contact</SectionHeading>
        <p className="contact-copy">I’m interested in early-career roles in data analytics, software engineering, and applied AI in the Twin Cities.</p>
        <ul className="contact-links">
          {profile.email && <li><a className="button contact-primary" href={`mailto:${profile.email}`}>Email me <ArrowUpRight size={16} aria-hidden="true" /></a></li>}
          <li><a className="button contact-secondary" href={profile.linkedin}>LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a></li>
          <li><a className="button contact-secondary" href={profile.github}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></li>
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
