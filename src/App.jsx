import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Instagram, Linkedin, Mail, Menu, X,
  Code2, Database, Layers3, Terminal, GraduationCap, BriefcaseBusiness,
  ExternalLink, Sparkles, Smartphone, MapPin, Moon, Sun, Send, CheckCircle2
} from 'lucide-react'
import { profile, journey, projects, skillGroups } from './data'

const API_URL = (import.meta.env.VITE_API_URL || 'https://portfolio-backend-r0mz.onrender.com').replace(/\/$/, '')

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [formState, setFormState] = useState({ loading: false, message: '', error: false })
  const nav = ['About', 'Journey', 'Projects', 'Contact']

  const goTo = (name) => {
    setMenuOpen(false)
    document.getElementById(name.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  const submitContact = async (event) => {
    event.preventDefault()
    setFormState({ loading: true, message: '', error: false })
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Unable to send message.')
      setFormState({ loading: false, message: result.message, error: false })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setFormState({ loading: false, message: error.message || 'Could not connect. Please email me directly.', error: true })
    }
  }

  return (
    <div className={`app ${dark ? 'dark' : ''}`}>
      <div className="ambient ambient-purple" /><div className="ambient ambient-cyan" /><div className="ambient ambient-pink" />
      <header className="navbar">
        <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>Shubham<span>Shambale</span><b>.</b></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(item => <button key={item} onClick={() => goTo(item)}>{item}</button>)}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={16}/> : <Moon size={16}/>}</button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main id="home">
        <section className="hero container">
          <div className="hero-copy">
            <div className="availability"><span /> </div>
            
            <h1>Shubham<br/>Shambale<span className="hero-period">.</span><br/>I build <span className="highlight">web apps</span><br/>with the MERN stack.</h1>
            <p className="hero-description">Diploma student in Information Technology at Government Polytechnic, Washim. I turn ideas into useful, responsive web applications and keep learning by building.</p>
            <div className="hero-buttons">
              <button className="btn btn-gradient" onClick={() => goTo('Contact')}>Get in touch <ArrowUpRight size={16}/></button>
              <a className="btn btn-white" href={profile.github} target="_blank" rel="noreferrer">View GitHub <Github size={16}/></a>
            </div>
            <div className="hero-social"><a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={17}/></a>
                                         <a href={profile.instagram} aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={17}/></a>
                                         <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={17}/></a></div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-inner">
                <img src="/IMG-20261114-WA0003(1).jpg" alt="Shubham Shambale" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                <div className="initials-fallback">SS<span>✳</span></div>
              </div>
            </div>
            {/* <div className="float-label float-python"><Code2 size={14}/><span><b>MERN Stack</b><small>Full-stack web development</small></span></div>
            <div className="float-label float-ai"><Layers3 size={14}/><span><b>Problem solving</b><small>Learn · Build · Improve</small></span></div>
            <div className="float-label float-tools"><Terminal size={14}/><span><b>Developer tools</b><small>Git · VS Code · Vite</small></span></div> */}
            <div className="visual-ring ring-a"/><div className="visual-ring ring-b"/>
          </div>
         
        </section>

        <section className="section container" id="about">
          <div className="section-label"><span></span><i></i></div>
          <div className="about-grid">
            <h2 className="section-title">Curiosity drives me.<br/><span>Code brings ideas to life.</span></h2>
            <div className="about-copy"><p>I'm an Information Technology diploma student who enjoys exploring how modern applications work — from clean user interfaces to backend logic and databases.</p><p>My current focus is the MERN stack. I learn by building real projects, solving practical problems and improving a little with every iteration.</p></div>
          </div>
        </section>

        <section className="section container" id="journey">
          <div className="section-label"><span></span><i></i></div>
          <h2 className="section-title">Learning , growing <span>& building.</span></h2>
          <div className="timeline">
            {journey.map((item, index) => <article className="timeline-item" key={item.year}>
              <div className="timeline-dot"/><div className="timeline-card"><div className="timeline-year">{item.year}</div><div className="timeline-info"><h3>{item.title}</h3><strong>{item.place}</strong><p>{item.description}</p></div></div>
            </article>)}
          </div>
        </section>

        <section className="section container" id="skills">
          <div className="section-label"><span></span><i></i></div>
          <h2 className="section-title">My development <span>toolkit.</span></h2>
          <div className="skills-grid">
            {skillGroups.map((group, i) => {
              const Icon = [Code2, Database, Smartphone][i]
              return <article className="skill-card" key={group.title}><div className="skill-icon"><Icon size={19}/></div><span className="skill-index">0{i+1}</span><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>
            })}
          </div>
        </section>

        <section className="section container" id="projects">
          <div className="section-label"><span></span><i></i></div>
          <div className="section-heading-row"><h2 className="section-title">Projects <span>I'm building.</span></h2><p>Some projects, experiments and ideas from my learning journey.</p></div>
          <div className="projects-grid">
            {projects.map((project, i) => <article className="project-card" key={project.title}>
              <div className={`project-cover ${project.theme}`}><span className="project-number">0{i+1} / PROJECT</span><span className="project-symbol">{project.symbol}</span><span className="project-open"><ArrowUpRight size={19}/></span><div className="cover-grid"/></div>
              <div className="project-body"><div className="project-meta"><span>{project.subtitle}</span><b>{project.status}</b></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              {/* <a className="project-link" href={project.link} target="_blank" rel="noreferrer">Explore project <ExternalLink size={14}/></a> */}
              </div>
            </article>)}
          </div>
        </section>

        <section className="section container" id="experience">
          <div className="section-label"><span>05 / EXPERIENCE</span><i>EDUCATION & WORK</i></div>
          <h2 className="section-title">Where I'm <span>growing.</span></h2>
          <div className="experience-list">
            <article><div className="experience-icon"><GraduationCap size={19}/></div><div><small>EDUCATION · CURRENT</small><h3>Government Polytechnic, Washim</h3><p>Diploma in Information Technology</p><span>Building foundations in programming, databases, networking and software development.</span></div><b>STUDENT</b></article>
            <article><div className="experience-icon"><BriefcaseBusiness size={18}/></div><div><small>INTERNSHIP · 3 MONTHS</small><h3>Mountreach Solution Pvt. Ltd.</h3><p>MERN Stack / Web Developer Intern</p><span>Learning practical full-stack development and working on the LocalFix project.</span></div><b>INTERN</b></article>
          </div>
        </section>

        <section className="contact-wrap" id="contact"><div className="container contact-section">
          <div className="section-label"><span></span><i></i></div>
          <div className="contact-heading"><h2>Let's work<br/><span>together.</span></h2><p>Have an idea, opportunity or just want to talk about development? Send me a message.</p></div>
          <div className="contact-grid">
            <form className="contact-form" onSubmit={submitContact}>
              <div className="form-row"><label>Your name<input required maxLength="80" value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Enter your name"/></label><label>Email address<input required type="email" maxLength="160" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com"/></label></div>
              <label>Subject<input maxLength="120" value={form.subject} onChange={e => setForm({...form, subject:e.target.value})} placeholder="What's this about?"/></label>
              <label>Your message<textarea required rows="4" maxLength="2000" value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Tell me about your idea..."/></label>
              <button className="btn btn-gradient send-btn" disabled={formState.loading}>{formState.loading ? 'Sending...' : 'Send message'} <Send size={15}/></button>
              {formState.message && <p className={formState.error ? 'form-message error' : 'form-message'}>{formState.error ? null : <CheckCircle2 size={15}/>} {formState.message}</p>}
            </form>
            <aside className="contact-aside"><span className="aside-label">DIRECT CONTACT</span><a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={16}/></a><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a></div><div className="location"><MapPin size={14}/> {profile.location} · Open to opportunities</div></aside>
          </div>
        </div></section>
      </main>
      <footer className="footer container"><a href="#home" className="brand">Shubham<span>Shambale</span><b>.</b></a><span>Designed & built with curiosity.</span><span>© {new Date().getFullYear()} Shubham Shambale</span></footer>
    </div>
  )
}
export default App
