import React, { useState } from 'react'
import { CContainer, CButton } from '@coreui/react'
import { ArrowLeft, Check, Copy } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function DetailHeader({ activeView, onNavigate }) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <header className="detail-navbar">
      <CContainer className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <CButton
          type="button"
          onClick={() => onNavigate('landing')}
          className="btn-editorial-outline btn-sm d-inline-flex align-items-center gap-2"
        >
          <ArrowLeft size={15} />
          <span>Beranda</span>
        </CButton>

        <nav className="nav-switch-pill" aria-label="Navigasi Halaman">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={`nav-switch-pill__btn ${activeView === 'about' ? 'is-active' : ''}`}
          >
            About Me
          </button>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className={`nav-switch-pill__btn ${activeView === 'portfolio' ? 'is-active' : ''}`}
          >
            Portfolio
          </button>
        </nav>

        <CButton
          type="button"
          onClick={handleCopyEmail}
          className="btn-editorial btn-sm d-none d-md-inline-flex align-items-center gap-2"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Email Tersalin!' : PROFILE.email}</span>
        </CButton>
      </CContainer>
    </header>
  )
}
