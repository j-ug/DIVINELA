import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowDownRight,
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Menu,
  X,
} from 'lucide-react'
import { useEffect, useState, type CSSProperties } from 'react'

export const Route = createFileRoute('/')({
  component: DivineHome,
})

const projects = [
  {
    title: 'The Divine Home',
    image: '/images/divine-home.png',
    description:
      'A Project undertaken back in 2011., The Divine Home is just situated in the outskirts of Tiruchirappalli District at Makalipatti, Manapparai Where it all began',
    shape: 'project-wide',
  },
  {
    title: "Joe's Beach Resort",
    image: '/images/joes-beach-resort.jpg',
    description:
      'The resort is situated close to Ariyaman beach, providing guests with serene views and easy access to the sandy shores',
    shape: 'project-tall',
  },
  {
    title: 'Bharathiyar Street Public Park, Trichy',
    image: '/images/bharathiyar-park.jpg',
    shape: 'project-square',
  },
  {
    title: 'Agricultural Engineering College Kumulur Trichy',
    image: '/images/agricultural-college.jpg',
    shape: 'project-wide',
  },
  {
    title:
      'Chendhuran Group of Institutions, Thirumayam, Pudukkottai, India.',
    image: '/images/chendhuran-institutions.jpg',
    shape: 'project-panorama',
  },
]

const team = [
  {
    name: 'Mr. Benitto I. S',
    credentials: 'B.B.A',
    role: 'Admin Manager',
    image: '/images/benitto.jpeg',
  },
  {
    name: 'Er. Sathiyaraj M',
    credentials: 'B.E (Civil)',
    role: 'Senior Engineer',
    image: '/images/sathiyaraj.jpeg',
  },
  {
    name: 'L.Ar. Rishi Vardhan',
    credentials: 'M.Arch',
    role: 'Landscape Architect',
    image: '/images/rishi.jpeg',
  },
  {
    name: 'Ms. Sana Fathima',
    role: 'Social Media Assistant',
    image: '/images/sana.jpg',
  },
  {
    name: 'Mr. G. Jeswin Samuel',
    role: '(Student) Intern',
    image: '/images/jeswin.jpeg',
  },
  {
    name: 'Ms. Rajeswari',
    role: 'Housekeeping',
    image: '/images/rajeswari.jpg',
  },
]

const researchHighlights = [
  'Developed a knowledge management framework to preserve cultural values in heritage conservation, focused on Tiruchirappalli city.',
  'Principal Investigator for the Council of Architecture’s Urban Studio Research Project, leading the Uyyakondan Canal revitalization initiative.',
  'Expertise in historical landscape analysis, heritage conservation, and sustainable urban development methodologies.',
  'Recognized for interdisciplinary research incorporating cultural studies, urbanism, placemaking, and sustainable landscape design.',
  'Innovated the Travelling Transect-based Drawing approach for recording and conceptualizing cultural values in landscapes.',
  'Published key works on place identity in urban and highway landscapes, cultural heritage management using local experiential knowledge, and assessments of cultural experiences in historic urban centers.',
  'Research integrates ethnographic and participatory approaches, emphasizing values-based design to foster social responsibility.',
  'Active in investigating the natural, social, and visual processes within historic urban landscapes, contributing to smart city discourse.',
]

const navItems = ['projects', 'about', 'research', 'people', 'contact']

function DivineHome() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateScroll = () => {
      document.documentElement.style.setProperty(
        '--scroll-progress',
        `${window.scrollY / (document.body.scrollHeight - window.innerHeight)}`,
      )
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <main>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="The Divine home">
          <span>The</span>
          <strong>Divine</strong>
          <small>Landscape Architects</small>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item}`}>
              {item}
            </a>
          ))}
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
          {navItems.map((item, index) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setMenuOpen(false)}
              style={{ '--menu-index': index } as CSSProperties}
            >
              <span>0{index + 1}</span>
              {item}
            </a>
          ))}
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">Tiruchirappalli · Tamil Nadu</p>
          <h1>
            <span>We Design Spaces</span>
            <span>that Inspire</span>
            <span className="hero-indent">And Buildings</span>
            <span className="hero-indent">that Endure</span>
          </h1>
          <a className="round-link" href="#projects" aria-label="View projects">
            <ArrowDownRight />
          </a>
        </div>
        <div className="hero-image-wrap" data-reveal>
          <img
            className="hero-image"
            src="/images/hero-landscape.png"
            alt="Landscape architecture visualization from The Divine"
          />
          <div className="hero-image-label">
            <span>Landscape</span>
            <span>Architecture</span>
          </div>
        </div>
      </section>

      <section className="projects section-shell" id="projects">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Selected work · 01</p>
          <h2>Projects shaped by place.</h2>
          <p className="section-note">
            Five works currently featured by The Divine.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project, index) => (
            <article
              className={`project ${project.shape}`}
              key={project.title}
              data-reveal
            >
              <div className="project-number">0{index + 1}</div>
              <div className="project-media">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-wash" />
              </div>
              <div className="project-copy">
                <h3>{project.title}</h3>
                {project.description && <p>{project.description}</p>}
                <span className="project-arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="about-image" data-reveal>
          <img
            src="/images/studio-landscape.jpg"
            alt="A completed landscape by The Divine"
            loading="lazy"
          />
          <span className="vertical-caption">Purpose · Beauty · Ecology</span>
        </div>
        <div className="about-copy" data-reveal>
          <p className="eyebrow">The Divine · 02</p>
          <h2>Every landscape tells a story.</h2>
          <p className="lead">
            Welcome to The Divine, a landscape architecture firm born from a
            shared passion for creating spaces that resonate with purpose,
            beauty, and ecological harmony.
          </p>
          <p>
            Located in Tiruchirappalli, we're dedicated to crafting sustainable
            and culturally sensitive designs that enhance the intricate
            connection between nature and the human-built environment.
          </p>
          <p>
            Our approach is deeply rooted in actionable knowledge, drawing
            inspiration from daily observations and experiences. We're
            committed to designs that not only look beautiful but also function
            sustainably, respect cultural heritage, and foster a profound sense
            of place.
          </p>
          <p>
            We're more than just landscape architects; we're stewards of the
            environment and educators dedicated to shaping future generations
            of designers. From large-scale projects to intimate spaces, The
            Divine is committed to delivering designs that are innovative,
            responsible, and deeply connected to the communities they serve.
          </p>
        </div>
      </section>

      <section className="leadership section-shell">
        <div className="section-heading leadership-heading" data-reveal>
          <p className="eyebrow">Our leadership</p>
          <h2>Practice, research, and education in conversation.</h2>
        </div>
        <div className="leadership-grid">
          <div className="principal-image" data-reveal>
            <img
              src="/images/principals.png"
              alt="Dr. J. Godwin Emmanuel and Dr. G. Ophylia Vinodhini"
              loading="lazy"
            />
          </div>
          <article data-reveal>
            <span>01</span>
            <h3>Dr. J. Godwin Emmanuel, PhD.</h3>
            <p>
              With over 20 years of experience, he leads our team as the Head of
              The Divine Landscape Architects. His expertise in sustainable and
              culturally sensitive design drives our innovative projects. His
              research focuses on knowledge management of cultural values in
              heritage conservation.
            </p>
          </article>
          <article data-reveal>
            <span>02</span>
            <h3>Dr. G. Ophylia Vinodhini, PhD.</h3>
            <p>
              She dedicates her efforts to the Divine Landscape Architecture
              Lab/Studio in collaboration with Dr. Emmanuel. Her research into
              place identity along highways supports a practice focused on how
              landscapes influence our sense of belonging.
            </p>
          </article>
        </div>
      </section>

      <section className="research section-shell" id="research">
        <div className="research-intro" data-reveal>
          <p className="eyebrow">Research · 03</p>
          <h2>Knowledge held in landscapes.</h2>
          <p>
            The practice connects cultural values, heritage conservation,
            placemaking, and sustainable urban development.
          </p>
        </div>
        <div className="research-list">
          {researchHighlights.map((highlight, index) => (
            <div
              className="research-row"
              key={highlight}
              data-reveal
              style={{ '--delay': `${index * 45}ms` } as CSSProperties}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{highlight}</p>
            </div>
          ))}
        </div>
        <details className="research-details" data-reveal>
          <summary>
            Professional experience, recognition, and affiliations
            <ArrowDownRight />
          </summary>
          <div className="details-grid">
            <div>
              <h3>Dr. J. Godwin Emmanuel</h3>
              <p>
                Principal Landscape Architect, The Divine Landscape Architects,
                Trichy (Since 2009). Designing and coordinating projects
                including housing, parks, resorts, educational institutions,
                industrial layouts, and commercial complexes. Previous roles at
                Ravikumar and Associates, Aamby Valley City (SAHARA Group), and
                OIKOS Landscape Architects.
              </p>
              <p>
                National seed research grant for urban revitalization projects
                (2022). Best Paper Award on cultural values in landscape
                research, ICDIMSE 2022. Fellow Member, Indian Society of
                Landscape Architects; Associate Member, Indian Institute of
                Architects; Registered Architect, Council of Architecture.
              </p>
            </div>
            <div>
              <h3>Dr. G. Ophylia Vinodhini</h3>
              <p>
                Partner, Divine Landscape Architects, Manaparai (Since 2009).
                Landscape design for Smart Cities Programme, Tiruchirappalli
                Corporation (2018-2019). Her research focuses on place identity,
                landscape visibility, cultural values, and sustainable urban
                design.
              </p>
              <p>
                Best House Award from Vijay TV-Dalmia in 2013. Best Paper Awards
                at VALUE Conference and ICDIMSE Conference (2020, 2022). Fellow,
                Indian Society of Landscape Architects; Fellow, Indian Institute
                of Architects; Registered Architect, Council of Architecture,
                India.
              </p>
            </div>
          </div>
        </details>
      </section>

      <section className="people section-shell" id="people">
        <div className="section-heading people-heading" data-reveal>
          <p className="eyebrow">Our team · 04</p>
          <h2>The people behind the practice.</h2>
        </div>
        <div className="team-track">
          {team.map((person, index) => (
            <article className="team-card" key={person.name} data-reveal>
              <div className="team-image">
                <img src={person.image} alt={person.name} loading="lazy" />
                <span>0{index + 1}</span>
              </div>
              <h3>{person.name}</h3>
              {person.credentials && <p>{person.credentials}</p>}
              <p>{person.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <div className="contact-title" data-reveal>
          <p className="eyebrow">Contact · 05</p>
          <h2>
            We're here to design
            <span>your landscapes.</span>
          </h2>
          <a href="mailto:godwinarchitect@gmail.com" className="contact-orbit">
            Start a conversation
            <ArrowUpRight />
          </a>
        </div>

        <div className="contact-grid" data-reveal>
          <div className="contact-item">
            <Mail />
            <span>Email Support</span>
            <a href="mailto:godwinarchitect@gmail.com">
              godwinarchitect@gmail.com
            </a>
            <a href="mailto:ophyliagodwin@gmail.com">
              ophyliagodwin@gmail.com
            </a>
          </div>
          <div className="contact-item">
            <Clock3 />
            <span>Office Hours</span>
            <p>Monday – Saturday</p>
            <p>09:30 – 17:00</p>
          </div>
          <div className="contact-item">
            <MapPin />
            <span>Address</span>
            <p>Karumandapam</p>
            <p>Tiruchirappalli, TN 620001</p>
          </div>
        </div>
      </section>

      <footer>
        <a className="wordmark footer-mark" href="#top">
          <span>The</span>
          <strong>Divine</strong>
        </a>
        <p>© 2025 The Divine LA, All Rights Reserved</p>
        <a href="#top">
          Back to top <ArrowUpRight />
        </a>
      </footer>
    </main>
  )
}
