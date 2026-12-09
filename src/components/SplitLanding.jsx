import React, { useState, useEffect } from 'react'
import { ArrowLeft, ArrowRight, Mail, Phone, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function SplitLanding({ onSelect }) {
  const [activeSide, setActiveSide] = useState('neutral') // 'left' | 'right' | 'neutral'

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setActiveSide('left')
      } else if (e.key === 'ArrowRight') {
        setActiveSide('right')
      } else if (e.key === 'Enter') {
        if (activeSide === 'left') onSelect('about')
        if (activeSide === 'right') onSelect('portfolio')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeSide, onSelect])

  const handleStageMouseMove = (e) => {
    const { clientX, currentTarget } = e
    const { left, width } = currentTarget.getBoundingClientRect()
    const ratio = (clientX - left) / width
    if (ratio < 0.46) {
      setActiveSide('left')
    } else if (ratio > 0.54) {
      setActiveSide('right')
    }
  }

  const stageClass =
    activeSide === 'left'
      ? 'split-stage is-left-active'
      : activeSide === 'right'
        ? 'split-stage is-right-active'
        : 'split-stage'

  const directionText =
    activeSide === 'left'
      ? '← About Me · Klik untuk buka profil'
      : activeSide === 'right'
        ? 'Portfolio · Klik untuk buka karya →'
        : 'Arahkan ke kiri atau kanan & klik menu'

  return (
    <main
      className={stageClass}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={() => setActiveSide('neutral')}
    >
      {/* Top Floating Brand & Quick Contact */}
      <header className="stage-topbar">
        <div className="brand-mark">
          <span className="brand-mark__monogram">TA</span>
          <div>
            <div className="brand-mark__name">{PROFILE.name}</div>
            <div className="brand-mark__role">{PROFILE.role}</div>
          </div>
        </div>

        <div className="contact-quick-group">
          <a href={`tel:${PROFILE.phone}`} className="contact-pill">
            <Phone size={13} />
            <span>{PROFILE.phone}</span>
          </a>
          <a href={`mailto:${PROFILE.email}`} className="contact-pill">
            <Mail size={13} />
            <span>{PROFILE.email}</span>
          </a>
        </div>
      </header>

      {/* Full-Screen Left & Right Split Menus */}
      <div className="split-panels">
        {/* LEFT: ABOUT ME */}
        <button
          type="button"
          className="split-panel split-panel--left"
          onMouseEnter={() => setActiveSide('left')}
          onFocus={() => setActiveSide('left')}
          onClick={() => onSelect('about')}
          aria-label="Buka halaman About Me"
        >
          <span className="split-panel__watermark" aria-hidden="true">
            ABOUT
          </span>

          <div className="split-panel__content">
            <span className="split-panel__index">01 / Profile &amp; Journey</span>
            <h1 className="split-panel__title">About Me</h1>
            <p className="split-panel__desc">
              Full Stack Programmer yang berpengalaman membangun sistem enterprise, integrasi perbankan, serta manajemen aplikasi produksi.
            </p>
            <span className="split-panel__cta">
              <ArrowLeft size={16} />
              <span>Lihat Profil &amp; Pengalaman</span>
            </span>
          </div>
        </button>

        {/* CENTER PORTRAIT (rotates/faces left or right based on activeSide) */}
        <div className="portrait-stage" aria-hidden="true">
          <div className="portrait-arch" />
          <div className="portrait-mover">
            <img
              src={PROFILE.portrait}
              alt={PROFILE.shortName}
              className="portrait-img"
              draggable={false}
            />
          </div>
        </div>

        {/* RIGHT: PORTFOLIO */}
        <button
          type="button"
          className="split-panel split-panel--right"
          onMouseEnter={() => setActiveSide('right')}
          onFocus={() => setActiveSide('right')}
          onClick={() => onSelect('portfolio')}
          aria-label="Buka halaman Portfolio"
        >
          <span className="split-panel__watermark" aria-hidden="true">
            WORKS
          </span>

          <div className="split-panel__content">
            <span className="split-panel__index">02 / Selected Works</span>
            <h1 className="split-panel__title">Portfolio</h1>
            <p className="split-panel__desc">
              Eksplorasi proyek unggulan mulai dari H2H Banking Integration, National Dashboard, Core Support, hingga SPPD terintegrasi.
            </p>
            <span className="split-panel__cta">
              <span>Lihat Proyek &amp; Sertifikasi</span>
              <ArrowRight size={16} />
            </span>
          </div>
        </button>
      </div>

      {/* Bottom Directional Hint Pill */}
      <div className="direction-indicator d-flex align-items-center gap-2">
        <Sparkles size={13} />
        <span>{directionText}</span>
      </div>
    </main>
  )
}
