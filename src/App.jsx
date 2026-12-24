import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Code2, Braces, Database, BrainCircuit, Terminal, GraduationCap,
  Trophy, Sparkles, ExternalLink, Download, MapPin, Cpu, Layers3
} from 'lucide-react';
import { projects } from './data/projects';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'Java', 'C', 'JavaScript', 'SQL', 'PL/SQL'] },
  { title: 'Frontend', icon: Layers3, items: ['HTML5', 'CSS3', 'Bootstrap', 'React'] },
  { title: 'Backend', icon: Braces, items: ['FastAPI', 'Spring Boot', 'Node.js', 'Express.js'] },
  { title: 'Databases', icon: Database, items: ['Oracle Database', 'MongoDB', 'Supabase'] },
  { title: 'AI & Learning', icon: BrainCircuit, items: ['Machine Learning', 'GenAI', 'LLMs', 'NLP', 'n8n'] },
  { title: 'Developer tools', icon: Terminal, items: ['Git', 'GitHub', 'VS Code', 'Cursor', 'Windsurf'] }
];

const navItems = ['About', 'Skills', 'Projects', 'Journey', 'Contact'];

function SectionHeading({ eyebrow, title, text }) {
  return <motion.div className="section-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
    <span className="eyebrow"><i />{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </motion.div>;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="navbar">
    <a href="#home" className="brand" aria-label="Naveen Asundi home">
      <span className="brand-mark">N<span>A</span></span>
      <span className="brand-name">NAVEEN<span>ASUNDI</span></span>
    </a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>
      {navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>{item}</a>)}
      <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={14}/></a>
    </nav>
  </header>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-grid" />
    <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
    <div className="hero-copy">
      <motion.div className="availability" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
        <span className="status-dot" /> HELLO, I'M NAVEEN
      </motion.div>
      <motion.p className="hero-kicker" initial="hidden" animate="visible" variants={fadeUp}>BCA · ARTIFICIAL INTELLIGENCE · INDIA</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .2 }}>
        NAVEEN<br/><span>ASUNDI</span><b>.</b>
      </motion.h1>
      <motion.div className="role-row" initial="hidden" animate="visible" variants={fadeUp}>
        <span>SOFTWARE DEVELOPER</span><span>FULL-STACK</span><span>AI ENTHUSIAST</span>
      </motion.div>
      <motion.p className="hero-description" initial="hidden" animate="visible" variants={fadeUp}>
        I build thoughtful digital experiences and explore the intersection of software engineering and intelligent technology.
      </motion.p>
      <motion.div className="hero-actions" initial="hidden" animate="visible" variants={fadeUp}>
        <a href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={17}/></a>
        <a href="#contact" className="button button-ghost">Let's connect <ArrowRight size={16}/></a>
      </motion.div>
      <motion.div className="hero-code" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .55 }}>
        <div className="code-top"><span><i/><i/><i/></span><small>naveen.profile.js</small><span className="code-live">● LIVE</span></div>
        <pre><code><span className="code-purple">const</span> developer = {'{'}{'\n'}  name: <span className="code-gold">"Naveen Asundi"</span>,{'\n'}  focus: <span className="code-gold">"Building & learning"</span>,{'\n'}  interests: [<span className="code-green">"Full-stack"</span>, <span className="code-green">"AI"</span>]{'\n'}{'}'};</code></pre>
      </motion.div>
    </div>
    <motion.div className="hero-visual" initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .9, delay: .25 }}>
      <div className="visual-label label-top">BASED IN INDIA <span>↗</span></div>
      <div className="portrait-frame">
        <div className="portrait-glow" />
        <div className="portrait-placeholder">
  <img
    src="/profile.jpg"
    alt="Naveen Asundi"
    className="profile-photo"
  />
</div>
        <div className="frame-corner corner-a" /><div className="frame-corner corner-b" />
      </div>
      <div className="floating-card"><span className="floating-icon"><Sparkles size={17}/></span><div><strong>Always building</strong><small>Curiosity → code → creation</small></div></div>
      <div className="visual-label label-bottom">01 / INTRODUCTION</div>
    </motion.div>
    <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16}/></a>
    <div className="hero-index">PORTFOLIO <span>2026 — 2027</span></div>
  </section>;
}

function About() {
  return <section className="section about-section" id="about">
    <div className="section-number">01 <span>— ABOUT</span></div>
    <div className="about-layout">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br/><em>Builder by choice.</em></>} />
      <motion.div className="about-copy" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <p className="about-lead">I'm Naveen — a BCA student specializing in Artificial Intelligence, interested in building useful software and understanding how things work under the hood.</p>
        <p>I enjoy turning ideas into practical applications, learning backend and full-stack development, and experimenting with AI technologies. I believe strong fundamentals, consistent practice and real projects are the foundation of becoming a better engineer.</p>
        <div className="about-meta">
          <div><MapPin size={16}/><span>Hubli, Karnataka, India</span></div>
          <div><GraduationCap size={17}/><span>BCA (Artificial Intelligence) · 2028</span></div>
        </div>
        <a className="text-link" href="https://github.com/Naveen25-As" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={16}/></a>
      </motion.div>
    </div>
  </section>;
}

function Skills() {
  return <section className="section skills-section" id="skills">
    <div className="section-number">02 <span>— TOOLKIT</span></div>
    <SectionHeading eyebrow="TECHNICAL TOOLKIT" title={<>Tools I use to<br/><em>make things happen.</em></>} text="A growing toolkit across programming, web development, databases and emerging AI technologies."/>
    <div className="skills-grid">
      {skills.map((group, i) => <motion.article className="skill-card" key={group.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .06 }}>
        <div className="skill-card-head"><span className="skill-icon"><group.icon size={19}/></span><span className="skill-index">0{i + 1}</span></div>
        <h3>{group.title}</h3>
        <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
      </motion.article>)}
    </div>
    <p className="skills-note"><span className="status-dot"/> Skills evolve through continuous practice. Some technologies listed are currently being explored.</p>
  </section>;
}

function Projects() {
  return <section className="section projects-section" id="projects">
    <div className="section-number">03 <span>— SELECTED WORK</span></div>
    <SectionHeading eyebrow="THINGS I'VE BEEN BUILDING" title={<>Ideas made <em>real.</em></>} text="A selection of projects where I've explored software development, full-stack workflows and AI-powered ideas."/>
    <div className="projects-list">
      {projects.map((project, i) => <motion.article className="project-row" key={project.number} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}>
        <div className="project-number">{project.number}</div>
        <div className="project-main">
          <div className="project-category">{project.category}</div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
        <div className="project-side">
          <span className={`project-status ${project.status === 'Deployed' || project.status === 'Live' ? 'is-live' : ''}`}>{project.status}</span>
          <div className="project-links">
            {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}><ExternalLink size={17}/></a>}
            {project.code && <a href={project.code} target="_blank" rel="noreferrer" aria-label={`${project.name} source code`}><Github size={17}/></a>}
          </div>
        </div>
      </motion.article>)}
    </div>
  </section>;
}

function Journey() {
  return <section className="section journey-section" id="journey">
    <div className="section-number">04 <span>— THE JOURNEY</span></div>
    <SectionHeading eyebrow="EDUCATION & MILESTONES" title={<>Learning. Competing.<br/><em>Moving forward.</em></>}/>
    <div className="journey-grid">
      <article className="journey-card education-card">
        <span className="journey-icon"><GraduationCap size={21}/></span><span className="journey-date">2024 — 2028 (EXPECTED)</span>
        <h3>Bachelor of Computer Applications</h3><p className="journey-subtitle">Artificial Intelligence</p>
        <p>KLE Society's P. C. Jabin Science College<br/>Hubli, Karnataka</p>
        <span className="journey-tag">UNDERGRADUATE</span>
      </article>
      <article className="journey-card">
        <span className="journey-icon"><Trophy size={21}/></span><span className="journey-date">ACHIEVEMENT</span>
        <h3>Inter-College Kabaddi</h3><p>Back-to-back winner — a reminder that teamwork, discipline and consistency matter.</p>
      </article>
      <article className="journey-card">
        <span className="journey-icon"><Sparkles size={21}/></span><span className="journey-date">RECOGNITION</span>
        <h3>PUC Student of the Year</h3><p>Recognized for involvement in activities and college functions.</p>
      </article>
      <article className="journey-card">
        <span className="journey-icon"><Cpu size={21}/></span><span className="journey-date">LEADERSHIP</span>
        <h3>PUC Class Representative</h3><p>Built communication, coordination and responsibility through student leadership.</p>
      </article>
    </div>
  </section>;
}


function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle');

  const SERVICE_ID = 'service_b4pox77';
  const TEMPLATE_ID = 'template_f44qpxw';
  const PUBLIC_KEY = '_y2qMSBGY--2uNJYH';

  async function submit(e) {
    e.preventDefault();

    setStatus('sending');

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message
        },
        PUBLIC_KEY
      );

      setStatus('success');

      setForm({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

    } catch (error) {
console.error('EmailJS Error:', error);
console.error('Error Status:', error.status);
console.error('Error Text:', error.text);
      setStatus('error');
    }
  }

  return (
    <section className="section contact-section" id="contact">

      <div className="section-number">
        05 <span>— GET IN TOUCH</span>
      </div>

      <div className="contact-layout">

        <div>
          <SectionHeading
            eyebrow="HAVE A PROJECT OR OPPORTUNITY?"
            title={<>Let's make<br/><em>something matter.</em></>}
          />

          <p className="contact-intro">
            I'm always interested in connecting with people,
            learning about opportunities and discussing ideas
            around software and technology.
          </p>

          <div className="social-links">

            <a href="https://github.com/Naveen25-As"
              target="_blank" rel="noreferrer">
              <Github size={18}/> GitHub <ArrowUpRight size={15}/>
            </a>

            <a href="https://linkedin.com/in/naveen-asundi-0a75b7395/"
              target="_blank" rel="noreferrer">
              <Linkedin size={18}/> LinkedIn <ArrowUpRight size={15}/>
            </a>

            <a href="mailto:naveenasundi03@gmail.com">
              <Mail size={18}/> Email <ArrowUpRight size={15}/>
            </a>

          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>

          <label>
            Your name
            <input
              required
              value={form.name}
              onChange={e => setForm({...form, name:e.target.value})}
              placeholder="How should I call you?"
            />
          </label>

          <label>
            Your email
            <input
              required
              type="email"
              value={form.email}
              onChange={e => setForm({...form, email:e.target.value})}
              placeholder="you@example.com"
            />
          </label>

          <label>
            Subject
            <input
              required
              value={form.subject}
              onChange={e => setForm({...form, subject:e.target.value})}
              placeholder="What would you like to discuss?"
            />
          </label>

          <label>
            Message
            <textarea
              required
              rows="4"
              value={form.message}
              onChange={e => setForm({...form, message:e.target.value})}
              placeholder="Tell me a little about it..."
            />
          </label>

          <button
            className="button button-primary"
            type="submit"
            disabled={status === 'sending'}
          >
            {status === 'sending'
              ? 'Sending...'
              : 'Send a message'}

            <ArrowUpRight size={17}/>
          </button>

          {status === 'success' && (
            <p className="form-notice">
              ✓ Message sent successfully! I'll get back to you soon.
            </p>
          )}

          {status === 'error' && (
            <p className="form-notice">
              ✕ Something went wrong. Please try again.
            </p>
          )}

        </form>

      </div>
    </section>
  );
}

function Footer() {
  return <footer className="footer">
    <a href="#home" className="brand"><span className="brand-mark">N<span>A</span></span><span className="brand-name">NAVEEN<span>ASUNDI</span></span></a>
    <p>Designed with intent. Built with curiosity.</p>
    <a href="#home" className="back-top">BACK TO TOP ↑</a>
    <span className="copyright">© {new Date().getFullYear()} NAVEEN ASUNDI</span>
  </footer>;
}

export default function App() {
  return <><Navbar/><main><Hero/><About/><Skills/><Projects/><Journey/><Contact/></main><Footer/></>;
}
