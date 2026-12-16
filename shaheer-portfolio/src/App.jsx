import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  Compass,
  Layers3,
  Menu,
  Moon,
  Orbit,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { portfolioData } from './data/portfolioData'
import './App.css'

const skillIcons = [Layers3, Sparkles, Orbit, Compass]
const projectAccents = ['mint', 'peach', 'blue', 'lilac', 'yellow']

function ProjectVisual({ project, accent, modal = false, media = project.media, children }) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className={`${modal ? 'modal-visual' : 'project-art'} project-art-${accent}`}>
      <img
        className={`project-media-image ${imageLoaded ? 'is-loaded' : ''}`}
        src={media.src}
        alt={media.caption}
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageFailed(true)}
      />
      {modal ? (
        <div className={`modal-visual-placeholder ${imageLoaded ? 'is-hidden' : ''}`}>
          <span>{imageFailed ? 'PREVIEW UNAVAILABLE' : 'LOADING PROJECT VISUAL'}</span>
          <p>{media.caption}</p>
        </div>
      ) : (
        <>
          {!imageLoaded && (
            <div className="project-art-shape">
              <span>{project.title.split(' ')[0]}</span>
            </div>
          )}
          <span className="project-number">{project.id.toUpperCase()}</span>
          <span className="project-open"><ArrowUpRight size={17} /></span>
          <span className="project-art-caption">{project.category}</span>
        </>
      )}
      {modal && children}
    </div>
  )
}

function GalleryThumbnail({ media, index, active, onSelect }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <button
      className={`modal-gallery-thumbnail ${active ? 'is-active' : ''}`}
      type="button"
      onClick={onSelect}
      aria-label={`Show image ${index + 1}: ${media.caption}`}
      aria-pressed={active}
    >
      {!imageFailed ? (
        <img src={media.src} alt="" onError={() => setImageFailed(true)} />
      ) : (
        <span className="modal-gallery-thumbnail-placeholder">{String(index + 1).padStart(2, '0')}</span>
      )}
    </button>
  )
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('shaheer-portfolio-theme') ?? 'light'
    } catch {
      return 'light'
    }
  })
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')
  const [activeCareer, setActiveCareer] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('shaheer-portfolio-theme', theme)
    } catch {
      // Theme still works for this visit when storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    if (!selectedProject) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setSelectedProject(null)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [selectedProject])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email)
      setCopied(true)
      setCopyError('')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
      setCopyError('Clipboard access unavailable. Check your browser permissions.')
    }
  }

  const career = portfolioData.careerJourney
  const currentCareer = career[activeCareer]
  const galleryItems = selectedProject?.media.gallery?.length
    ? selectedProject.media.gallery
    : selectedProject
      ? [selectedProject.media]
      : []
  const activeMedia = galleryItems[selectedGalleryIndex] ?? galleryItems[0]
  const hasGallery = galleryItems.length > 1

  function showGalleryItem(index) {
    setSelectedGalleryIndex((index + galleryItems.length) % galleryItems.length)
  }

  return (
    <main className="site-shell mx-auto">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label={`${portfolioData.profile.name}, home`}>
          <span className="wordmark-mark">S.</span>
          <span>{portfolioData.profile.name.toUpperCase()}</span>
        </a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a>
          <a href="#journey" onClick={() => setMenuOpen(false)}>Journey</a>
          <a href="#expertise" onClick={() => setMenuOpen(false)}>Expertise</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="topbar-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a className="availability" href={`mailto:${portfolioData.profile.email}`}>
            <span className="availability-dot" />
            {portfolioData.profile.availability}
          </a>
          <button
            className="icon-button menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <section className="hero-grid" id="home">
        <div className="hero-card surface">
          <div className="hero-copy">
            <p className="hero-role">{portfolioData.profile.role}</p>
            <p className="eyebrow"><span className="eyebrow-line" />ENTERPRISE UI · AI · DATA</p>
            <h1>Designing the interface between people and possibility.</h1>
            <p className="hero-description">{portfolioData.profile.tagline}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={portfolioData.profile.resumePdf} download>
                Download resume <ArrowDown size={16} />
              </a>
              <a className="button button-secondary" href={portfolioData.profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={16} />
              </a>
              <button className="button button-secondary hero-copy-email" type="button" onClick={copyEmail}>
                {copied ? <><Check size={15} /> Copied</> : <><Clipboard size={15} /> Copy email</>}
              </button>
            </div>
            {copyError && <p className="copy-error" role="status">{copyError}</p>}
          </div>
          <div className="hero-art" aria-label="Abstract architectural line illustration">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core"><span>S</span></div>
            <span className="art-label art-label-top">PEOPLE × TECHNOLOGY</span>
            <span className="art-label art-label-bottom">BUILT FOR WHAT&apos;S NEXT</span>
            <span className="art-coordinate">25°12&apos;N<br />55°16&apos;E</span>
          </div>
          <div className="hero-meta">
            <span>{portfolioData.profile.location}</span>
            <span className="hero-meta-divider" />
            <span>{career[0].period.split('–')[0].trim()} — PRESENT</span>
          </div>
        </div>
        <aside className="hero-aside surface">
          <div className="portrait-panel">
            <div className="portrait-grid" />
            <div className="leadership-pillars">
              <span className="leadership-pillars-label">CORE LEADERSHIP PILLARS</span>
              <h3>Strategy through execution</h3>
              <ul>
                <li><span>01</span>Enterprise UI &amp; Design Systems</li>
                <li><span>02</span>React / TypeScript Architecture</li>
                <li><span>03</span>GenAI &amp; Executive BI</li>
              </ul>
            </div>
            <span className="portrait-index">PROFILE / 001</span>
          </div>
          <div className="aside-copy">
            <span className="mini-label">A LITTLE ABOUT ME</span>
            <p>{portfolioData.profile.tagline}</p>
            <a href="#journey" className="text-link">Explore my journey <ArrowDownRight size={16} /></a>
          </div>
        </aside>
      </section>

      <section className="stats-strip" aria-label="Career highlights">
        {portfolioData.stats.map((stat) => (
          <div className="stat-item" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="work-section section-block" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />PROOF OF PRACTICE</p>
            <h2>Selected work<span className="heading-period">.</span></h2>
          </div>
          <span className="section-count">01 — {String(portfolioData.projects.length).padStart(2, '0')} <span> / ENTERPRISE PLATFORMS</span></span>
        </div>
        <div className="project-grid">
          {portfolioData.projects.map((project, index) => (
            <button
              className={`project-card project-${projectAccents[index % projectAccents.length]}`}
              key={project.id}
              type="button"
              onClick={() => {
                setSelectedGalleryIndex(0)
                setSelectedProject(project)
              }}
              aria-label={`Open ${project.title} case study`}
            >
              <div className={`project-brand-header${project.id === 'nafis' ? ' project-brand-header-nafis' : ''}`}>
                <span className="project-brand-pill" aria-label={`${project.title} brand`}>
                  {project.logos.map((logo, logoIndex) => (
                    <span className="project-brand-logo-wrap" key={logo}>
                      {project.id === 'nafis' && logoIndex > 0 && (
                        <span className="project-brand-divider" aria-hidden="true" />
                      )}
                      <img
                        className="project-brand-logo"
                        src={logo}
                        alt={project.id === 'nafis'
                          ? (logoIndex === 0 ? 'MoHRE logo' : 'NAFIS logo')
                          : `${project.title} logo`}
                      />
                    </span>
                  ))}
                </span>
              </div>
              <div className="project-card-copy">
                <div className="project-title-line">
                  <h3>{project.title}</h3>
                  <span>{project.category}</span>
                </div>
                <span className="project-metric">{project.metric}</span>
                <p>{project.subtitle}</p>
                <span className="project-discover">View project <ArrowRight size={14} /></span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="journey-section section-block" id="journey">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />A CAREER IN CONSTANT MOTION</p>
            <h2>Career &amp; tech evolution<span className="heading-period">.</span></h2>
          </div>
          <span className="section-count">{career[0].period.split('–')[0].trim()} — PRESENT</span>
        </div>
        <div className="journey-card surface">
          <div className="journey-map">
            <div className="journey-map-top"><span>THE EVOLUTION MAP</span><span>SELECT A MILESTONE ↘</span></div>
            <div className="journey-track" aria-label="Career progression">
              <div className="journey-track-line"><span style={{ width: `${((activeCareer + 1) / career.length) * 100}%` }} /></div>
              {career.map((item, index) => (
                <button
                  type="button"
                  className={`journey-node ${activeCareer === index ? 'is-active' : ''}`}
                  key={item.id}
                  onClick={() => setActiveCareer(index)}
                  aria-pressed={activeCareer === index}
                >
                  <span className="journey-node-dot">{item.id}</span>
                  <span className="journey-node-label">{item.role}</span>
                  <span className="journey-node-period">{item.period}</span>
                </button>
              ))}
            </div>
            <div className="journey-annotation"><span>01</span><span>Craft → Systems → Intelligence</span><span>{String(career.length).padStart(2, '0')}</span></div>
          </div>
          <div className="journey-detail">
            <div className="journey-detail-top"><span>CHAPTER {currentCareer.id}</span><span>{currentCareer.period}</span></div>
            <h3>{currentCareer.role}</h3>
            <p className="career-company">{currentCareer.company}</p>
            <p>{currentCareer.summary}</p>
            <div className="tag-list">
              {currentCareer.tools.map((item) => <span className="tag" key={item}>{item}</span>)}
            </div>
            <span className="journey-spark"><Sparkles size={18} /></span>
          </div>
        </div>
      </section>

      <section className="expertise-section section-block" id="expertise">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />TOOLS FOR THOUGHTFUL BUILDING</p>
            <h2>Skills &amp; learning<span className="heading-period">.</span></h2>
          </div>
          <span className="section-count">CRAFT MEETS CURIOSITY</span>
        </div>
        <div className="expertise-grid">
          <article className="skill-card surface skill-feature">
            <div className="skill-card-heading"><span className="skill-icon"><Layers3 size={19} /></span><span>01 / PRACTICE</span></div>
            <h3>Where strategy<br />becomes interface.</h3>
            <p>A considered mix of product perspective, design craft, and the architecture to take ideas further.</p>
            <div className="skill-categories">
              {portfolioData.skills.map((group, index) => {
                const Icon = skillIcons[index % skillIcons.length]
                return (
                  <div className="skill-category" key={group.category}>
                    <div className="skill-category-heading"><Icon size={16} /><h4>{group.category}</h4></div>
                    <div className="tag-list">
                      {group.items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                    </div>
                  </div>
                )
              })}
            </div>
          </article>
          <article className="cert-card surface">
            <div className="skill-card-heading"><span className="skill-icon skill-icon-warm"><Sparkles size={18} /></span><span>02 / CONTINUOUS LEARNING</span></div>
            <h3>AI &amp; analytics<br />certifications.</h3>
            <p>Credentials and focused learning in the fast-moving world of intelligent products.</p>
            <div className="cert-list">
              {portfolioData.certifications.map((cert, index) => (
                <div className="cert-item" key={cert.credentialId}>
                  <span className="cert-index">0{index + 1}</span>
                  <div>
                    <h4>{cert.title}</h4>
                    <div className="tag-list">
                      {cert.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                    </div>
                  </div>
                  <ChevronRight className="cert-arrow" size={16} />
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="contact-section section-block" id="contact">
        <div className="contact-card">
          <div className="contact-topline"><span>HAVE SOMETHING GOOD IN MIND?</span><ArrowUpRight size={18} /></div>
          <div className="contact-content">
            <div><p className="eyebrow"><span className="eyebrow-line" />LET&apos;S MAKE IT MATTER</p><h2>Make the complex<br />feel simple.</h2></div>
            <div className="contact-actions">
              <p>{portfolioData.profile.email}<br />{portfolioData.profile.phone}</p>
              <button className="button button-light" onClick={copyEmail} type="button">
                {copied ? <><Check size={16} /> Email copied</> : <><Clipboard size={16} /> Copy email</>}
              </button>
              <a href={portfolioData.profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link"><span className="linkedin-mark" aria-hidden="true">in</span> Connect on LinkedIn <ArrowUpRight size={14} /></a>
            </div>
          </div>
          <div className="contact-decoration">S<span>.</span></div>
        </div>
      </section>

      <footer className="footer">
        <a className="wordmark" href="#home"><span className="wordmark-mark">S.</span><span>{portfolioData.profile.name.toUpperCase()}</span></a>
        <p>{portfolioData.education.degree} · {portfolioData.education.institution}</p>
        <span>Designed &amp; built with intention. <span className="footer-year">© 2026</span></span>
      </footer>

      {selectedProject && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProject(null)
        }}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="icon-button modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={19} /></button>
            <ProjectVisual
              key={`modal-${selectedProject.id}-${selectedGalleryIndex}`}
              project={selectedProject}
              media={activeMedia}
              accent={projectAccents[portfolioData.projects.indexOf(selectedProject) % projectAccents.length]}
              modal
            >
              {hasGallery && (
                <>
                  <button
                    className="modal-gallery-arrow modal-gallery-previous"
                    type="button"
                    onClick={() => showGalleryItem(selectedGalleryIndex - 1)}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    className="modal-gallery-arrow modal-gallery-next"
                    type="button"
                    onClick={() => showGalleryItem(selectedGalleryIndex + 1)}
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </ProjectVisual>
            {hasGallery && (
              <div className="modal-gallery">
                <p className="modal-gallery-caption" key={`${selectedProject.id}-${selectedGalleryIndex}`}>
                  <span>{String(selectedGalleryIndex + 1).padStart(2, '0')} / {String(galleryItems.length).padStart(2, '0')}</span>
                  {activeMedia.caption}
                </p>
                <div className="modal-gallery-thumbnails" aria-label="Project image gallery">
                  {galleryItems.map((media, index) => (
                    <GalleryThumbnail
                      key={`${media.src}-${index}`}
                      media={media}
                      index={index}
                      active={selectedGalleryIndex === index}
                      onSelect={() => setSelectedGalleryIndex(index)}
                    />
                  ))}
                </div>
              </div>
            )}
            <div className="modal-content">
              <p className="eyebrow"><span className="eyebrow-line" />{selectedProject.category}</p>
              <h2 id="modal-title">{selectedProject.title}<span className="heading-period">.</span></h2>
              <p className="modal-summary">{selectedProject.subtitle}</p>
              <div className="modal-info-grid">
                <div className="modal-info"><span>THE CHALLENGE</span><p>{selectedProject.challenge}</p></div>
                <div className="modal-info"><span>ARCHITECTURE &amp; TOOLS</span><p>{selectedProject.architecture}</p><div className="tag-list">{selectedProject.tags.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>
                <div className="modal-info modal-impact"><span>IMPACT</span><p>{selectedProject.impact}</p></div>
              </div>
              <div className="modal-actions">
                <a className="button button-primary" href={selectedProject.liveUrl} target="_blank" rel="noreferrer">Visit live portal <ArrowUpRight size={16} /></a>
                {selectedProject.confidential && <span className="modal-footnote">Some project implementation details are confidential.</span>}
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
