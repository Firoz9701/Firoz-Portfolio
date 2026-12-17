import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, BrainCircuit, BriefcaseBusiness,
  Check, Code2, Database, Download, ExternalLink, Eye, Github, GraduationCap,
  Linkedin, Mail, MapPin, Menu, Phone, Server, X,
} from 'lucide-react'

const email = 'fkfiroz97@gmail.com'
const github = 'https://github.com/Firoz9701'
const linkedin = 'https://www.linkedin.com/in/firoz-khan-5245a3158'
const cvPath = '/Firoz_Khan_Full_Stack_Developer_Resume.pdf'
const emailHref = `mailto:${email}?subject=${encodeURIComponent('Portfolio inquiry — Firoz Khan')}&body=${encodeURIComponent('Hi Firoz,\n\nI came across your portfolio and would like to connect about an opportunity.\n\n')}`
const heroRoles = ['JAVA FULL STACK DEVELOPER', 'SOFTWARE DEVELOPER', 'AI FULL STACK DEVELOPER']

const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

const coreSkills = ['Java', 'Spring Boot', 'REST APIs', 'React', 'SQL']

const skillGroups = [
  { title: 'Backend', icon: Server, skills: ['Spring Security', 'Hibernate', 'Spring Data JPA', 'Node.js', 'Express.js', '.NET'] },
  { title: 'Frontend', icon: Code2, skills: ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'] },
  { title: 'Data & tools', icon: Database, skills: ['MySQL', 'MongoDB', 'C# (basic)', 'Git', 'Docker', 'Maven', 'Postman'] },
  { title: 'Currently exploring', icon: BrainCircuit, isExploring: true, skills: ['Python', 'LLMs', 'Prompt engineering', 'RAG', 'LangChain', 'FAISS', 'AI agents', 'AI chatbots'] },
]

const projects = [
  {
    number: '01',
    name: 'Learnify',
    subtitle: 'Learning management system',
    date: 'Jun — Aug 2026',
    description: 'A full-stack learning platform for admins, instructors, and students, with secure sign-in and role-based access across REST APIs.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'React', 'MySQL'],
    theme: 'learnify',
    github: 'https://github.com/Firoz9701/Learnify-LMS',
    live: 'https://learnify-lms-pi.vercel.app',
  },
  {
    number: '02',
    name: 'Universal Offline AI Chatbot',
    subtitle: 'Document Q&A · Retrieval-augmented generation',
    date: 'Oct — Nov 2026',
    description: 'A PDF question-answering assistant using SentenceTransformers embeddings and FAISS retrieval, with an interactive Streamlit interface, Docker setup, and GitHub Actions CI.',
    stack: ['Python', 'LangChain', 'Ollama', 'Mistral', 'SentenceTransformers', 'FAISS', 'Streamlit', 'Docker', 'GitHub Actions'],
    theme: 'chatbot',
  },
  {
    number: '03',
    name: 'Carbon Design System',
    subtitle: 'Reusable interface components',
    date: 'Oct 2023 — Jan 2024',
    description: 'Built reusable UI components and responsive interfaces following IBM Carbon Design System guidelines.',
    stack: ['TypeScript', 'JavaScript', 'SCSS', 'HTML', 'MDX'],
    theme: 'carbon',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

function SectionLabel({ children, index }) {
  return (
    <p className="section-label">
      <span>{index}</span>
      {children}
    </p>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')
  const [heroRoleIndex, setHeroRoleIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (prefersReducedMotion !== false) return

    const intervalId = window.setInterval(() => {
      setHeroRoleIndex(index => (index + 1) % heroRoles.length)
    }, 2800)

    return () => window.clearInterval(intervalId)
  }, [prefersReducedMotion])

  useEffect(() => {
    const sections = navigation
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean)

    const observer = new IntersectionObserver((entries) => {
      const currentSection = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]

      if (currentSection) setActiveSection(`#${currentSection.target.id}`)
    }, { rootMargin: '-25% 0px -65% 0px' })

    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Firoz Khan, home">
            fk<span>.</span>
          </a>
          <div className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}>
            {navigation.map(([label, href]) => {
              const isActive = activeSection === href

              return (
                <a
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {isActive && (
                    <motion.span
                      className="nav-active-pill"
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="nav-link-label">{label}</span>
                </a>
              )
            })}
          </div>
          <a className="nav-resume" href={cvPath} target="_blank" rel="noopener noreferrer">
            My Resume <Eye size={16} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen(open => !open)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
            <div className="availability"><span /> Open to software development opportunities</div>
            <p className="hero-intro" aria-label="Software developer, Java full stack developer, and AI full stack developer">
              <span className="hero-role-slot" aria-hidden="true">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    className="hero-role"
                    key={heroRoles[heroRoleIndex]}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 7 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -7 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                  >
                    {heroRoles[heroRoleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </p>
            <h1>Building useful<br />software, <em>thoughtfully.</em></h1>
            <p className="hero-description">
              I'm Firoz Khan — a Java full stack developer with 3 years of experience building
              enterprise web applications at IBM. I work across Spring Boot, React, and REST APIs,
              and I'm exploring practical applications of generative AI.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
              <a className="button button-secondary" href="#contact">Get in touch <ArrowDownRight size={16} /></a>
            </div>
            <div className="social-row">
              <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={`mailto:${email}`} aria-label="Email"><Mail size={18} /></a>
              <span className="social-divider" />
              <span className="location"><MapPin size={14} /> New Delhi, India</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <figure className="hero-portrait">
              <img src="/firoz-khan-professional.jpg" alt="Firoz Khan, Java full stack developer" />
              <div className="portrait-shade" aria-hidden="true" />
              <figcaption>
                <span>JAVA FULL STACK DEVELOPER</span>
                <strong>Firoz Khan</strong>
              </figcaption>
            </figure>
            <span className="hero-index">01 — 05</span>
          </motion.div>
        </section>

        <section className="about section-wrap section-border" id="about">
          <div className="section-aside"><SectionLabel index="01">A little about me</SectionLabel></div>
          <div className="about-content">
            <h2>Curious by nature.<br /><span>Grounded in engineering.</span></h2>
            <div className="about-columns">
              <p>For three years at IBM, I worked on enterprise web applications — building with Java, Spring Boot, Hibernate, and React, and collaborating with developers, QA, and business analysts in an Agile team.</p>
              <p>Today, I bring that foundation to full-stack projects of my own. I'm deepening my skills in secure APIs and exploring how LLMs and retrieval-augmented generation can make software more helpful.</p>
            </div>
            <div className="about-facts">
              <div>
                <BriefcaseBusiness size={17} />
                <div className="about-fact-copy"><span>3 years</span><small>IBM · Software Developer</small></div>
              </div>
              <div>
                <GraduationCap size={17} />
                <div className="about-fact-copy"><span>B.Tech</span><small>Sharda University · Computer Science Engineering</small></div>
              </div>
              <div>
                <GraduationCap size={17} />
                <div className="about-fact-copy"><span>PGCP-AC</span><small>Post Graduate Certificate Programme in Advanced Computing · CDAC, Delhi</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-border" id="skills">
          <div className="section-aside"><SectionLabel index="02">My toolkit</SectionLabel></div>
          <div className="section-main">
            <div className="section-heading">
              <h2>A focused full-stack toolkit.</h2>
              <p>Core skills up front, supported by project experience and technologies I'm exploring.</p>
            </div>
            <div className="skills-layout">
              <motion.article
                className="core-stack-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={reveal}
              >
                <div className="core-stack-heading">
                  <div>
                    <span className="core-stack-label">CORE STACK</span>
                    <h3>Building across the stack.</h3>
                  </div>
                  <Code2 size={21} aria-hidden="true" />
                </div>
                <div className="core-stack-tags">
                  {coreSkills.map(skill => <span key={skill}>{skill}</span>)}
                </div>
                <div className="core-stack-evidence">
                  <a href="#experience"><BriefcaseBusiness size={15} /> 3 years building enterprise software at IBM <ArrowUpRight size={13} /></a>
                  <a href="#projects">See these skills in my projects <ArrowUpRight size={13} /></a>
                </div>
              </motion.article>
              <div className="skills-grid">
                {skillGroups.map(({ title, icon: Icon, skills: items, isExploring }, index) => (
                  <motion.article
                    className={`skill-card${isExploring ? ' skill-card-exploring' : ''}`}
                    key={title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.07 } } }}
                  >
                    <div className="skill-title"><span><Icon size={17} /></span><h3>{title}</h3></div>
                    <div className="skill-tags">{items.map(skill => <span key={skill}>{skill}</span>)}</div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="projects section-wrap section-border" id="projects">
          <div className="section-aside"><SectionLabel index="03">Selected projects</SectionLabel></div>
          <div className="section-main">
            <div className="section-heading">
              <h2>Made with purpose.</h2>
              <p>A mix of personal full-stack projects and professional UI development.</p>
            </div>
            <div className="projects-list">
              {projects.map((project, index) => (
                <motion.article
                  className={`project-card project-${project.theme}`}
                  key={project.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.08 } } }}
                >
                  <div className="project-preview" aria-hidden="true">
                    <span className="project-preview-label">{project.number} / PROJECT</span>
                    {project.theme === 'learnify' && (
                      <div className="learnify-preview">
                        <div className="preview-sidebar"><b>learnify<span>.</span></b><i /><i /><i /></div>
                        <div className="preview-main"><small>YOUR LEARNING SPACE</small><b>Keep growing.</b><div className="preview-course"><span /> <i /><i /></div><div className="preview-bars"><i /><i /><i /></div></div>
                      </div>
                    )}
                    {project.theme === 'chatbot' && (
                      <div className="chat-preview">
                        <div className="chat-orb"><BrainCircuit size={25} /></div>
                        <div className="chat-bubble bubble-one">What does this document say?</div>
                        <div className="chat-bubble bubble-two">Found it in your PDF. Here’s a summary...</div>
                        <div className="chat-input"><span>Ask your document anything</span><ArrowUpRight size={13} /></div>
                      </div>
                    )}
                    {project.theme === 'carbon' && (
                      <div className="carbon-preview">
                        <div className="carbon-top"><span>IBM</span><span>Carbon Design System</span><span>•••</span></div>
                        <div className="carbon-body"><span>Build with consistency.</span><div><i /><i /><i /></div><small>Thoughtful components. Clear patterns.</small></div>
                      </div>
                    )}
                    <div className="preview-glow" />
                  </div>
                  <div className="project-info">
                    <div className="project-meta"><span>{project.subtitle}</span><time>{project.date}</time></div>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                    {(project.github || project.live) && (
                      <div className="project-links">
                        {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> Source code <ExternalLink size={13} /></a>}
                        {project.live && <a href={project.live} target="_blank" rel="noreferrer"><ArrowUpRight size={15} /> Live demo</a>}
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
            <a className="all-projects-link" href={github} target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="experience section-wrap section-border" id="experience">
          <div className="section-aside"><SectionLabel index="04">The journey so far</SectionLabel></div>
          <div className="section-main">
            <div className="section-heading">
              <h2>Experience & education.</h2>
              <p>The experience and learning behind the work I do today.</p>
            </div>
            <div className="timeline">
              <article className="timeline-item">
                <span className="timeline-marker" />
                <div className="timeline-top"><div><h3>Software Developer</h3><p>IBM <span>·</span> Gurgaon, India</p></div><time>Apr 2021 — Apr 2024</time></div>
                <ul>
                  <li><Check size={15} /> Developed enterprise applications with Java, Spring Boot, Hibernate, and Spring Data JPA.</li>
                  <li><Check size={15} /> Designed secure REST APIs and built responsive interfaces with React, HTML, CSS, and JavaScript.</li>
                  <li><Check size={15} /> Integrated frontend and backend services; collaborated with engineering, QA, and business teams in Agile.</li>
                </ul>
              </article>
              <article className="timeline-item">
                <span className="timeline-marker marker-cyan" />
                <div className="timeline-top"><div><h3>PGCP — Advanced Computing</h3><p>Centre for Development of Advanced Computing (CDAC), Delhi <span>·</span> Grade A</p></div><time>Feb 2026 — Aug 2026</time></div>
                <p className="timeline-description">Post Graduate Certificate Programme (PGCP-AC) in Advanced Computing.</p>
              </article>
              <article className="timeline-item">
                <span className="timeline-marker marker-muted" />
                <div className="timeline-top"><div><h3>B.Tech — Computer Science Engineering</h3><p>Sharda University, Greater Noida <span>·</span> 8.0 CGPA</p></div><time>Jul 2016 — Aug 2020</time></div>
              </article>
            </div>
            <div className="certificates">
              <h3>Certificates & learning</h3>
              <div className="certificate-list">
                <span>Generative AI · Udemy <small>Nov 2026</small></span>
                <span>React.js · Udemy <small>Feb 2026</small></span>
                <span>JavaScript Intermediate · HackerRank</span>
                <span>Python · HackerRank</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-inner">
            <SectionLabel index="05">Open to new opportunities</SectionLabel>
            <h2>Hiring a Java<br /><em>full-stack developer?</em></h2>
            <p>I’m open to Java backend and full-stack roles, bringing 3 years of professional experience building enterprise applications with Java, Spring Boot, and React.</p>
            <a className="button button-primary contact-button" href={cvPath} download="Firoz_Khan_Full_Stack_Developer_Resume.pdf"><Download size={16} /> My Resume <ArrowDown size={16} /></a>
            <div className="contact-details">
              <a href={emailHref}><Mail size={15} /> {email}</a>
              <a href="tel:+918076417305"><Phone size={15} /> +91 80764 17305</a>
              <div className="contact-socials">
                <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={22} /></a>
                <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={22} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#home">fk<span>.</span></a>
        <span>Designed & built by Firoz Khan</span>
        <a href="#home">Back to top <ArrowUpRight size={13} /></a>
      </footer>
    </div>
  )
}

export default App
