import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Code, Briefcase, Mail, X, ExternalLink, Menu, Search, Eye } from 'lucide-react'
import './App.css'
import CustomCursor from './components/CustomCursor'
// DomeGallery removed
import BorderGlow from './components/BorderGlow'
import RotatingText from './components/RotatingText'
import PixelTransition from './components/PixelTransition'

import heroImage from './assets/hero_transparent.png'
import medicalAiImg from './assets/medical-ai.png'
import limeliteImg from './assets/limelite.png'
import certigenImg from './assets/certigen.png'
import bookImg from './assets/book.png'
import brainTumorImg from './assets/brain-tumor.jpeg'
import portfolioImg from './assets/portfolio.png'

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const headerRef = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 768px)').matches)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isSmallMobile, setIsSmallMobile] = useState(() => window.matchMedia('(max-width: 480px)').matches)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const handler = (e) => {
      setIsMobile(e.matches)
      if (!e.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', handler)
    const mq2 = window.matchMedia('(max-width: 480px)')
    const handler2 = (e) => setIsSmallMobile(e.matches)
    mq2.addEventListener('change', handler2)
    return () => {
      mq.removeEventListener('change', handler)
      mq2.removeEventListener('change', handler2)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (!headerRef.current) return
      if (window.scrollY > 50) {
        headerRef.current.classList.add('scrolled')
      } else {
        headerRef.current.classList.remove('scrolled')
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when modal or menu is open
  useEffect(() => {
    if (selectedProject || menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
  }, [selectedProject, menuOpen])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    // Small delay so drawer closes before scroll
    setTimeout(() => {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  }

  const [galleryItems, setGalleryItems] = useState([])

  const projects = [
    {
      id: 1,
      title: "Medical AI Receptionist",
      category: "AI & Healthcare",
      image: medicalAiImg,
      description: "An empathetic AI-driven receptionist for medical clinics, featuring emergency triage and automated registration.",
      longDescription: "Built with cutting-edge conversational AI models, this receptionist system can interact seamlessly with patients over the phone or web. It effectively triages incoming emergency calls, schedules appointments automatically based on real-time availability, and dramatically reduces front-desk workload.",
      tags: ["React", "Gemini AI", "WebSockets", "Node.js"],
      repo: null,
      link: null
    },
    {
      id: 2,
      title: "Lime Lite Foods",
      category: "E-commerce Optimization",
      image: limeliteImg,
      description: "Performance-optimized e-commerce platform with a focus on mobile responsiveness and high conversion rates.",
      longDescription: "A fully custom e-commerce solution built from the ground up for speed and scalability. Featuring a blazing fast checkout flow, dynamic product variants, and integrated payment gateways. The frontend relies on Next.js for SSR, ensuring maximum SEO performance.",
      tags: ["Next.js", "Vite", "CSS3", "Stripe"],
      repo: null,
      link: null
    },
    {
      id: 3,
      title: "Certi gen",
      category: "Enterprise Tools",
      image: certigenImg,
      description: "Automated document generation system for HR teams, streamlining internship and offer letter processing.",
      longDescription: "Certi gen eliminates the tedious manual creation of HR documents. By integrating deeply with MongoDB, HR administrators can bulk-generate uniquely serialized PDF certificates, offer letters, and NDAs, tracking signatures and delivery statuses directly from a custom dashboard.",
      tags: ["React", "Node.js", "MongoDB", "PDF-lib"],
      repo: "https://github.com/Jeff-Jacob-Jaison/Certificate-Genereation-Module",
      link: null
    },
    {
      id: 4,
      title: "Book App",
      category: "Full-Stack Web App",
      image: bookImg,
      description: "A comprehensive book management system built with the robust Laravel PHP framework.",
      longDescription: "A robust MVC architecture application handling user authentication, book cataloging, advanced search filters, and inventory tracking. Includes a fully functional admin panel built with modern Blade templates and a MySQL backend optimized for complex relational queries.",
      tags: ["Laravel", "PHP", "MySQL", "TailwindCSS"],
      repo: "https://github.com/Jeff-Jacob-Jaison/book",
      link: null
    },
    {
      id: 5,
      title: "Brain Tumor Analysis",
      category: "AI & Medical Imaging",
      image: brainTumorImg,
      description: "Deep learning model for automated brain tumor detection and classification from MRI scans using TensorFlow & Keras.",
      longDescription: "A convolutional neural network (CNN) pipeline trained on brain MRI datasets to classify tumors into categories — glioma, meningioma, pituitary, and no tumor. The model achieves high classification accuracy through data augmentation, transfer learning with pre-trained architectures, and fine-tuning. Includes a Python-based inference script for real-time MRI image prediction with confidence scores visualized as heatmaps.",
      tags: ["Python", "TensorFlow", "Keras", "CNN", "Medical Imaging"],
      repo: "https://github.com/Jeff-Jacob-Jaison/Brain-Tumor-Analysis",
      link: null
    },
    {
      id: 6,
      title: "Personal Portfolio",
      category: "Frontend Development",
      image: portfolioImg,
      description: "A highly interactive and visually engaging personal portfolio built with React and Framer Motion.",
      longDescription: "A modern personal portfolio website built with React, showcasing projects, skills, and experience. It features smooth animations using Framer Motion, an interactive design, and a responsive layout for all devices. The project emphasizes clean code, aesthetics, and user experience.",
      tags: ["React", "JavaScript", "Framer Motion", "CSS"],
      repo: "https://github.com/Jeff-Jacob-Jaison/Personal-Portfolio",
      link: null
    }
  ]

  const row1Skills = [
    { name: "React.js", tag: "Frontend" },
    { name: "Next.js", tag: "Frontend" },
    { name: "JavaScript", tag: "Language" },
    { name: "PHP", tag: "Language" },
    { name: "Laravel", tag: "Backend" },
    { name: "Vite", tag: "Tools" },
    { name: "CSS3 / SCSS", tag: "Design" },
    { name: "Figma", tag: "Design" }
  ]

  const row2Skills = [
    { name: "Gemini AI", tag: "AI" },
    { name: "WebSockets", tag: "Real-time" },
    { name: "Node.js", tag: "Backend" },
    { name: "MongoDB", tag: "Database" },
    { name: "MySQL", tag: "Database" },
    { name: "Git / GitHub", tag: "Tools" }
  ]

  const row3Skills = [
    { name: "TailwindCSS", tag: "Design" },
    { name: "TypeScript", tag: "Language" },
    { name: "REST APIs", tag: "Backend" },
    { name: "Python", tag: "Language" },
    { name: "TensorFlow", tag: "AI" },
    { name: "Docker", tag: "Tools" },
    { name: "Linux", tag: "Tools" }
  ]

  useEffect(() => {
    const allSkills = [...row1Skills, ...row2Skills]

    // Ensure document.fonts is ready if possible so "Inter" is loaded
    const generate = () => {
      const items = allSkills.map(skill => {
        const canvas = document.createElement('canvas')
        const scale = 2
        canvas.width = 340 * scale
        canvas.height = 150 * scale
        const ctx = canvas.getContext('2d')

        // Background
        ctx.fillStyle = '#d6c1b2'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // Border bottom
        ctx.fillStyle = 'rgba(255, 255, 255, 0.03)'
        ctx.fillRect(0, canvas.height - 4 * scale, canvas.width, 4 * scale)

        const padX = 40 * scale
        let currentY = 32 * scale

        // Tag
        ctx.font = `700 ${13.6 * scale}px Inter, sans-serif`
        if ('letterSpacing' in ctx) ctx.letterSpacing = `${1 * scale}px`

        const tagText = skill.tag.toUpperCase()
        const tagMetrics = ctx.measureText(tagText)
        const tagHeight = 13.6 * scale
        const tagPadX = 11 * scale
        const tagPadY = 4 * scale
        const tagWidth = tagMetrics.width

        const tagTotalW = tagWidth + tagPadX * 2
        const tagTotalH = tagHeight + tagPadY * 2

        ctx.fillStyle = 'rgba(43, 27, 31, 0.1)'
        ctx.beginPath()
        if (ctx.roundRect) {
          ctx.roundRect(padX, currentY, tagTotalW, tagTotalH, 100 * scale)
        } else {
          ctx.rect(padX, currentY, tagTotalW, tagTotalH)
        }
        ctx.fill()

        ctx.strokeStyle = 'rgba(43, 27, 31, 0.2)'
        ctx.lineWidth = 1 * scale
        ctx.stroke()

        ctx.fillStyle = '#1a1012'
        ctx.textBaseline = 'top'
        ctx.textAlign = 'left'
        ctx.fillText(tagText, padX + tagPadX, currentY + tagPadY + 1 * scale)

        currentY += tagTotalH + 10 * scale

        // Name
        ctx.font = `700 ${28.8 * scale}px Inter, sans-serif`
        if ('letterSpacing' in ctx) ctx.letterSpacing = `-${0.5 * scale}px`

        ctx.fillText(skill.name, padX, currentY + 4 * scale)

        return {
          image: canvas.toDataURL('image/png'),
          text: ''
        }
      })
      setGalleryItems(items)
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(generate)
    } else {
      // Fallback
      setTimeout(generate, 100)
    }
  }, [])

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  // Nav links data
  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="app-container">
      <CustomCursor />

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          >
            <button className="drawer-close" onClick={() => setMenuOpen(false)}>
              <X size={24} />
            </button>
            <div className="drawer-logo">J.</div>
            <ul className="drawer-nav">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    className="drawer-nav-link"
                    href={href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="drawer-tagline">Frontend Developer</p>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Fixed Navbar */}
      <header className="header" ref={headerRef}>
        <motion.div className="progress-bar" style={{ scaleX }} />
        <div className="logo-container">
          <a href="https://www.instagram.com/_jeffjacob_/" target="_blank" rel="noreferrer" className="logo">J.</a>
        </div>

        {/* Desktop Nav */}
        <nav className="nav desktop-nav">
          {navLinks.map(({ label, href }) => (
            <a key={href} className="nav-link" href={href}>{label}</a>
          ))}
        </nav>

        {/* Hamburger (mobile only) */}
        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Hero Content */}
      <main className="hero-section" id="home">
        <motion.div
          className="text-container"
          style={{ zIndex: 2 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="titles-wrapper">
            <div className="bg-text">FRONTEN<span>D</span></div>
            <div className="bg-text-outline" style={{ visibility: 'hidden' }} aria-hidden="true">DEVELOPE<span>R</span></div>
          </div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        >
          <img src={heroImage} alt="Jeff" className="hero-image" />
        </motion.div>

        <motion.div
          className="text-container"
          style={{ zIndex: 6 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="titles-wrapper">
            <div className="bg-text" style={{ visibility: 'hidden' }} aria-hidden="true">FRONTEN<span>D</span></div>
            <div className="bg-text-outline">DEVELOPE<span>R</span></div>
          </div>
        </motion.div>

      </main>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <motion.div
          className="about-inner"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="about-left" variants={fadeUp}>
            <span className="about-tag">WHO I AM</span>
            <h2 className="about-heading">
              CRAFTING DIGITAL EXPERIENCES <br />
              WITH{' '}
              <RotatingText
                texts={['PURPOSE.', 'VISION.', 'IMPACT.', 'INTEGRITY.']}
                mainClassName="text-rotate-custom"
                staggerFrom={"last"}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                layoutTransition={{ type: "tween", ease: "easeInOut", duration: 0.5 }}
                animatePresenceMode="popLayout"
                rotationInterval={4000}
              />
            </h2>
            <p className="about-bio">
              I'm Jeff, a Frontend Developer dedicated to building high-performance,
              visually engaging digital experiences. I focus on creating seamless,
              user-centric interfaces that combine clean code with modern design
              principles to leave a lasting impact.
            </p>
            <p className="about-bio">
              Beyond development, I stay ahead of industry trends by exploring
              new creative tools, experimenting with emerging design patterns,
              and refining my technical craft.
            </p>
            <a className="about-cta" href="#contact">Let's Work Together →</a>
          </motion.div>

          <div className="about-right">
            <div className="about-stats">
              <PixelTransition
                firstContent={
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="stat-initial">J.</span>
                  </div>
                }
                secondContent={
                  <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <span className="stat-number">2+</span>
                    <span className="stat-label">Years of Experience</span>
                  </div>
                }
                gridSize={12}
                pixelColor="var(--color-cream)"
                className="stat-card"
                aspectRatio="0"
                style={{ height: '150px' }}
                once={true}
              />
              <PixelTransition
                firstContent={
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="stat-initial">J.</span>
                  </div>
                }
                secondContent={
                  <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <span className="stat-number">15+</span>
                    <span className="stat-label">Projects Completed</span>
                  </div>
                }
                gridSize={12}
                pixelColor="var(--color-cream)"
                className="stat-card"
                aspectRatio="0"
                style={{ height: '150px' }}
                once={true}
              />
              <PixelTransition
                firstContent={
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="stat-initial">J.</span>
                  </div>
                }
                secondContent={
                  <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <span className="stat-number">5+</span>
                    <span className="stat-label">Happy Clients</span>
                  </div>
                }
                gridSize={12}
                pixelColor="var(--color-cream)"
                className="stat-card"
                aspectRatio="0"
                style={{ height: '150px' }}
                once={true}
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills-section" id="skills">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <span className="about-tag">MY EXPERTISE</span>
          <h2 className="about-heading">Technical Skills</h2>
        </motion.div>

        <div className="marquee-wrapper">
          {/* Row 1 - scrolls left */}
          <div className="marquee-row">
            <div className="marquee-track marquee-left">
              <div className="marquee-content">
                {row1Skills.map((skill, i) => (
                  <div key={i} className="skill-marquee-card">
                    <span className="skill-marquee-tag">{skill.tag}</span>
                    <span className="skill-marquee-name">{skill.name}</span>
                  </div>
                ))}
              </div>
              <div className="marquee-content" aria-hidden="true">
                {row1Skills.map((skill, i) => (
                  <div key={i} className="skill-marquee-card">
                    <span className="skill-marquee-tag">{skill.tag}</span>
                    <span className="skill-marquee-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2 - scrolls right */}
          <div className="marquee-row">
            <div className="marquee-track marquee-right">
              <div className="marquee-content">
                {row2Skills.map((skill, i) => (
                  <div key={i} className="skill-marquee-card">
                    <span className="skill-marquee-tag">{skill.tag}</span>
                    <span className="skill-marquee-name">{skill.name}</span>
                  </div>
                ))}
              </div>
              <div className="marquee-content" aria-hidden="true">
                {row2Skills.map((skill, i) => (
                  <div key={i} className="skill-marquee-card">
                    <span className="skill-marquee-tag">{skill.tag}</span>
                    <span className="skill-marquee-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 3 - scrolls left */}
          <div className="marquee-row">
            <div className="marquee-track marquee-left">
              <div className="marquee-content">
                {row3Skills.map((skill, i) => (
                  <div key={i} className="skill-marquee-card">
                    <span className="skill-marquee-tag">{skill.tag}</span>
                    <span className="skill-marquee-name">{skill.name}</span>
                  </div>
                ))}
              </div>
              <div className="marquee-content" aria-hidden="true">
                {row3Skills.map((skill, i) => (
                  <div key={i} className="skill-marquee-card">
                    <span className="skill-marquee-tag">{skill.tag}</span>
                    <span className="skill-marquee-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects-section" id="projects">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <span className="about-tag">MY WORK</span>
          <h2 className="about-heading">Selected Projects</h2>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={fadeUp}
              style={{ height: '100%' }}
            >
              <BorderGlow
                backgroundColor="#1A1518"
                borderRadius={16}
                glowRadius={30}
                glowIntensity={1.0}
                colors={['#E5A88B', '#F7B7A3', '#c98a72']}
                className="h-full"
                style={{ height: '100%' }}
              >
                <div
                  className="project-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="project-image-container">
                    <img src={project.image} alt={project.title} className="project-image" />
                    <div className="project-overlay">
                      <div className="project-tags">
                        {project.tags.map(tag => <span key={tag} className="project-tag">{tag}</span>)}
                      </div>
                    </div>
                  </div>
                  <div className="project-content">
                    <span className="project-category">{project.category}</span>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <button className="project-link">View Details →</button>
                  </div>
                </div>
              </BorderGlow>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <motion.div
          className="contact-inner"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="contact-left" variants={fadeUp}>
            <span className="about-tag">GET IN TOUCH</span>
            <h2 className="about-heading">Let's build<br />something<br />extraordinary.</h2>
            <p className="contact-bio">
              Have a project in mind or just want to chat? I'm always open to discussing new opportunities, creative ideas, or visions.
            </p>
            <p className="contact-easter-egg">
              <Search size={14} strokeWidth={2.5} /> psst — I've hidden my Instagram somewhere on this page. Think you can find it? <Eye size={14} strokeWidth={2.5} />
            </p>
          </motion.div>

          <motion.div className="contact-right" variants={fadeUp}>
            <div className="contact-cards">
              <a href="mailto:hello@example.com" className="contact-card">
                <div className="contact-card-icon">
                  <Mail size={28} />
                </div>
                <div className="contact-card-body">
                  <span className="contact-card-label">Email</span>
                  <span className="contact-card-value">jeffjacob1527@gmail.com</span>
                </div>
                <span className="contact-card-arrow">→</span>
              </a>

              <a href="https://github.com/Jeff-Jacob-Jaison" target="_blank" rel="noreferrer" className="contact-card">
                <div className="contact-card-icon">
                  <Code size={28} />
                </div>
                <div className="contact-card-body">
                  <span className="contact-card-label">GitHub</span>
                  <span className="contact-card-value">Check out my Works</span>
                </div>
                <span className="contact-card-arrow">→</span>
              </a>

              <a href="https://www.linkedin.com/in/jeffjacobjaison/" target="_blank" rel="noreferrer" className="contact-card">
                <div className="contact-card-icon">
                  <Briefcase size={28} />
                </div>
                <div className="contact-card-body">
                  <span className="contact-card-label">LinkedIn</span>
                  <span className="contact-card-value">Connect with me</span>
                </div>
                <span className="contact-card-arrow">→</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Jeff Jacob Jaison. All rights reserved.</p>
      </footer>

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              className="modal-container"
              initial={isSmallMobile
                ? { opacity: 0, y: '100%' }
                : { opacity: 0, scale: 0.92, x: '-50%', y: '-45%' }}
              animate={isSmallMobile
                ? { opacity: 1, y: 0 }
                : { opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={isSmallMobile
                ? { opacity: 0, y: '100%' }
                : { opacity: 0, scale: 0.92, x: '-50%', y: '-45%' }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <button className="modal-close" onClick={() => setSelectedProject(null)}>
                <X size={24} />
              </button>

              <div className="modal-image-wrapper">
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>

              <div className="modal-content">
                <span className="project-category">{selectedProject.category}</span>
                <h3 className="modal-title">{selectedProject.title}</h3>

                <div className="modal-tags">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>

                <p className="modal-description">{selectedProject.longDescription}</p>

                <div className="modal-actions">
                  {selectedProject.repo && (
                    <a href={selectedProject.repo} target="_blank" rel="noreferrer" className="modal-action-btn modal-btn-outline">
                      <Code size={16} /> View Repo
                    </a>
                  )}
                  {selectedProject.link && (
                    <a href={selectedProject.link} target="_blank" rel="noreferrer" className="modal-action-btn modal-btn-solid">
                      <ExternalLink size={16} /> Visit Site
                    </a>
                  )}
                  {!selectedProject.repo && !selectedProject.link && (
                    <span className="modal-no-link">🔒 Private Project</span>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  )
}

export default App
