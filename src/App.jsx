import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './App.css'

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

const heroVideos = ['/videos/hero.mp4', '/videos/hero2.mp4']

function HeroVideo() {
  const videoRef = useRef(null)
  const [currentVideo, setCurrentVideo] = useState(0)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const handleEnded = () => {
      const next = (currentVideo + 1) % heroVideos.length
      setCurrentVideo(next)
      video.src = heroVideos[next]
      video.play()
    }
    video.addEventListener('ended', handleEnded)
    return () => video.removeEventListener('ended', handleEnded)
  }, [currentVideo])

  return (
    <video
      ref={videoRef}
      className="hero-video"
      autoPlay
      muted
      playsInline
      src={heroVideos[0]}
    />
  )
}

const Icons = {
  sun: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>),
  leaf: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75"/></svg>),
  pool: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M2 12h20"/><path d="M2 18c2-1 4-1 6 0s4 1 6 0 4-1 6 0"/><path d="M2 6c2-1 4-1 6 0s4 1 6 0 4-1 6 0"/><path d="M9 6v12"/><path d="M15 6v12"/></svg>),
  fire: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M12 12c2-2.96 0-7-1-8 0 3.038-1.773 4.741-3 6-1.226 1.26-2 3.24-2 5a6 6 0 1012 0c0-1.532-1.056-3.94-2-5-1.786 3-2.791 3-4 2z"/></svg>),
  target: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>),
  tree: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M12 22v-7"/><path d="M5 12l7-9 7 9H5z"/><path d="M8 9l4-5.5L16 9"/></svg>),
  phone: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.86.37 1.72.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c1.09.33 1.95.57 2.81.7A2 2 0 0122 16.92z"/></svg>),
  message: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>),
  pin: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>),
  facebook: (<svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>),
  instagram: (<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>),
}

const navItems = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'apropos', label: 'À propos' },
  { id: 'galerie', label: 'Galerie' },
  { id: 'localisation', label: 'Localisation' },
  { id: 'contact', label: 'Contact' },
]

const features = [
  { icon: Icons.pool, label: 'Piscine avec cascade', color: 't' },
  { icon: Icons.fire, label: 'Barbecue & bar', color: 'g' },
  { icon: Icons.target, label: 'Table de billard', color: 'p' },
  { icon: Icons.tree, label: 'Jardin privé', color: 's' },
]

const galleryImages = [
  { src: '/images/pool-party.jpg', alt: 'Piscine avec cascade et ballons' },
  { src: '/images/pergola-lounge.jpg', alt: 'Pergola avec billard et guirlandes' },
  { src: '/images/garden-pool.jpg', alt: 'Vue jardin et piscine' },
  { src: '/images/bbq-bar.jpg', alt: 'Bar et barbecue en pierre' },
]

function SplashScreen({ onFinish }) {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 100)
    const t2 = setTimeout(() => setPhase(2), 2800)
    const t3 = setTimeout(() => onFinish(), 3500)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onFinish])

  return (
    <motion.div
      className="splash"
      animate={phase === 2 ? { opacity: 0, scale: 1.1 } : {}}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
    >
      <motion.div
        className="splash-line splash-line-top"
        initial={{ scaleX: 0 }}
        animate={phase >= 1 ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
      />
      <div className="splash-content">
        <motion.p
          className="splash-welcome"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Bienvenue à
        </motion.p>
        <motion.h1
          className="splash-title"
          initial={{ opacity: 0, y: 30 }}
          animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.6 }}
        >
          Casablanca
        </motion.h1>
        <motion.div
          className="splash-line-short"
          initial={{ scaleX: 0 }}
          animate={phase >= 1 ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
        />
      </div>
      <motion.div
        className="splash-line splash-line-bottom"
        initial={{ scaleX: 0 }}
        animate={phase >= 1 ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
      />
    </motion.div>
  )
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [theme, setTheme] = useState('light')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  const toggleTheme = () => setTheme(t => t === 'light' ? 'nature' : 'light')

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />
  }

  return (
    <>
      {/* NAV */}
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-logo" onClick={() => scrollTo('accueil')}>
          Maison <span className="logo-highlight">d&apos;hôtes</span>
        </div>
        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item.id}><a onClick={() => scrollTo(item.id)}>{item.label}</a></li>
          ))}
        </ul>
        <div className="nav-right">
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === 'light' ? Icons.sun : Icons.leaf}
            {theme === 'light' ? 'Light' : 'Nature'}
          </button>
          <button className={`hamburger${mobileOpen ? ' open' : ''}`} onClick={() => setMobileOpen(!mobileOpen)}>
            <span /><span /><span />
          </button>
        </div>
        <ul className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
          {navItems.map(item => (
            <li key={item.id}><a onClick={() => scrollTo(item.id)}>{item.label}</a></li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <HeroVideo />
      <section className="hero" id="accueil">
        <div className="hero-overlay" />
        <motion.div className="hero-content" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}>
          <motion.div className="hero-badge" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.6 }}>
            Bienvenue à
          </motion.div>
          <h1>Maison d&apos;hôtes<br /><span className="highlight">Casablanca</span></h1>
          <p className="hero-desc">Votre espace privé pour des moments inoubliables. Piscine, jardin, barbecue — célébrez vos fiançailles, diplômes et fêtes dans un cadre unique à Casablanca.</p>
          <div className="hero-buttons">
            <a className="btn btn-primary" onClick={() => scrollTo('contact')}>Réserver maintenant</a>
            <a className="btn btn-outline" onClick={() => scrollTo('galerie')}>Voir l&apos;espace</a>
          </div>
        </motion.div>
        <div className="scroll-indicator">
          <span>Défiler</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* A PROPOS */}
      <section className="section about" id="apropos">
        <Reveal>
          <div className="section-head">
            <p className="section-tag">Découvrir</p>
            <h2 className="section-title">Un lieu fait pour célébrer</h2>
            <div className="section-line" />
          </div>
        </Reveal>
        <div className="about-grid">
          <Reveal delay={0.1}>
            <div className="about-img-wrap">
              <div className="about-img">
                <img src="/images/pergola-lounge.jpg" alt="Espace lounge avec pergola" />
              </div>
              <div className="about-accent" />
              <div className="about-accent-2" />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="about-text">
              <h3>Votre événement, notre passion</h3>
              <p>Que ce soit pour des fiançailles, une remise de diplôme, un anniversaire ou une simple soirée entre amis, notre maison d&apos;hôtes vous offre un cadre exceptionnel avec piscine, jardin verdoyant et espaces aménagés pour vos célébrations.</p>
              <p>Profitez d&apos;un espace entièrement privé avec barbecue, coin lounge sous la pergola, table de billard et une piscine avec cascade — tout ce qu&apos;il faut pour des souvenirs mémorables.</p>
              <div className="features-grid">
                {features.map((f, i) => (
                  <motion.div className="feature-card" key={i} whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                    <div className={`feature-icon ${f.color}`}>{f.icon}</div>
                    <span>{f.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GALERIE */}
      <section className="section gallery" id="galerie">
        <Reveal>
          <div className="section-head">
            <p className="section-tag">Explorer</p>
            <h2 className="section-title">Notre Espace</h2>
            <div className="section-line" />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="gallery-grid">
            {galleryImages.map((img, i) => (
              <motion.div className="gallery-item" key={i} whileHover={{ scale: 1.02 }} transition={{ duration: 0.4 }}>
                <div className="g-overlay" />
                <img src={img.src} alt={img.alt} />
              </motion.div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* LOCALISATION */}
      <section className="section location" id="localisation">
        <Reveal>
          <div className="section-head">
            <p className="section-tag">Nous trouver</p>
            <h2 className="section-title">Localisation</h2>
            <div className="section-line" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="location-wrap">
            <div className="map-box"><iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3200!2d10.604527!3d36.698761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e0!3m2!1sfr!2stn!4v1700000000000!5m2!1sfr!2stn" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
            <div className="location-details">
              <div className="loc-item">{Icons.pin} Menzel Bouzalfa</div>
              <div className="loc-item">{Icons.phone} +212 25942711</div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <div className="contact-bg-circle-1" />
        <div className="contact-bg-circle-2" />
        <Reveal>
          <div className="section-head">
            <p className="section-tag">Réserver</p>
            <h2 className="section-title">Contactez-nous</h2>
            <div className="section-line" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="contact-wrap">
            <p className="contact-desc">Envie de réserver notre espace pour votre prochain événement ? Contactez-nous pour vérifier la disponibilité et organiser votre célébration.</p>
            <div className="contact-cards">
              <motion.a href="tel:+21225942711" className="contact-card" whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                <div className="icon-circle phone">{Icons.phone}</div>
                <span className="label">Téléphone</span>
                <p className="value">+212 25942711</p>
              </motion.a>
              <motion.a href="https://wa.me/21225942711" target="_blank" rel="noopener noreferrer" className="contact-card" whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                <div className="icon-circle whatsapp">{Icons.message}</div>
                <span className="label">WhatsApp</span>
                <p className="value">Envoyez un message</p>
              </motion.a>
            </div>
            <div className="socials">
              <motion.a href="#" target="_blank" className="social-btn fb" aria-label="Facebook" whileHover={{ y: -4, scale: 1.08 }}>{Icons.facebook}</motion.a>
              <motion.a href="#" target="_blank" className="social-btn ig" aria-label="Instagram" whileHover={{ y: -4, scale: 1.08 }}>{Icons.instagram}</motion.a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">Maison d&apos;hôtes Casablanca</div>
          <p>&copy; 2026 Maison d&apos;hôtes Casablanca. Tous droits réservés.</p>
        </div>
      </footer>
    </>
  )
}
