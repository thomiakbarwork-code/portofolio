import React, { useState } from 'react'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CBadge,
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
} from '@coreui/react'
import {
  ArrowUpRight,
  Award,
  Layers,
  ArrowLeft,
  CheckCircle2,
  Mail,
} from 'lucide-react'
import { PROJECTS, CERTIFICATIONS, PROFILE } from '../data/portfolioData'

export default function PortfolioView({ onOpenAbout }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const categories = ['All', ...new Set(PROJECTS.map((p) => p.category))]

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory)

  return (
    <CContainer className="py-4 py-md-5">
      {/* Header Banner */}
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4 pb-3 border-bottom" style={{ borderColor: 'var(--hairline)' }}>
        <div>
          <span className="section-kicker d-block mb-2">02 / Selected Works</span>
          <h1 className="section-heading m-0">Featured Projects &amp; Certifications</h1>
          <p className="mt-2 mb-0" style={{ color: 'var(--ink-muted)', maxWidth: '620px' }}>
            Kumpulan sistem produksi, integrasi layanan perbankan, dashboard monitoring, serta sertifikasi profesional yang telah dikerjakan.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="d-flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Projects Grid */}
      <CRow className="g-4 mb-5">
        {filteredProjects.map((project) => (
          <CCol md={6} key={project.id}>
            <CCard
              className="editorial-card editorial-card--interactive h-100"
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveProject(project)}
            >
              <CCardBody className="p-4 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="font-mono-tech fw-semibold" style={{ color: 'var(--accent)', fontSize: '0.82rem' }}>
                      PROJECT {project.index}
                    </span>
                    <CBadge
                      className="rounded-pill px-3 py-1 fw-semibold"
                      style={{
                        backgroundColor: 'var(--bg-sand)',
                        color: 'var(--ink-dark)',
                        fontSize: '0.72rem',
                      }}
                    >
                      {project.category}
                    </CBadge>
                  </div>

                  <h2 className="font-serif-editorial fw-bold mb-1" style={{ fontSize: '1.85rem', color: 'var(--ink-dark)' }}>
                    {project.title}
                  </h2>
                  <p className="small fw-semibold mb-3" style={{ color: 'var(--accent)' }}>
                    {project.tagline}
                  </p>
                  <p className="mb-4" style={{ lineHeight: 1.65, fontSize: '0.94rem' }}>
                    {project.summary}
                  </p>
                </div>

                <div>
                  <div className="d-flex flex-wrap gap-1 mb-3">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="d-flex justify-content-between align-items-center pt-3 border-top" style={{ borderColor: 'var(--hairline)' }}>
                    <span className="small fw-semibold d-inline-flex align-items-center gap-1" style={{ color: 'var(--ink-dark)' }}>
                      <Layers size={14} /> Lihat Detail Scope
                    </span>
                    <span
                      className="rounded-circle d-inline-flex align-items-center justify-content-center"
                      style={{
                        width: '32px',
                        height: '32px',
                        background: 'var(--ink)',
                        color: 'var(--bg-base)',
                      }}
                    >
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
      </CRow>

      {/* Certifications Section */}
      <CCard className="editorial-card mb-5">
        <CCardBody className="p-4 p-lg-5">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
            <div className="d-flex align-items-center gap-2">
              <Award size={22} />
              <h2 className="font-serif-editorial fw-bold m-0" style={{ fontSize: '2rem', color: 'var(--ink-dark)' }}>
                Certifications
              </h2>
            </div>
            <span className="font-mono-tech small" style={{ color: 'var(--ink-muted)' }}>
              2021 — 2024
            </span>
          </div>

          <CRow className="g-3">
            {CERTIFICATIONS.map((cert) => (
              <CCol md={6} key={cert.id}>
                <div
                  className="p-3 p-md-4 rounded-4 h-100 d-flex justify-content-between align-items-start gap-3"
                  style={{
                    background: 'var(--bg-base)',
                    border: '1px solid var(--hairline)',
                  }}
                >
                  <div>
                    <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--ink-dark)', lineHeight: 1.45 }}>
                      {cert.title}
                    </h3>
                    <div className="small" style={{ color: 'var(--ink-muted)' }}>
                      {cert.issuer}
                    </div>
                  </div>
                  <CBadge
                    className="font-mono-tech px-3 py-2 rounded-pill flex-shrink-0"
                    style={{
                      backgroundColor: 'var(--ink)',
                      color: 'var(--bg-base)',
                      fontSize: '0.75rem',
                    }}
                  >
                    {cert.year}
                  </CBadge>
                </div>
              </CCol>
            ))}
          </CRow>
        </CCardBody>
      </CCard>

      {/* Bottom CTA */}
      <div className="d-flex flex-wrap justify-content-center gap-3">
        <CButton
          type="button"
          onClick={onOpenAbout}
          className="btn-editorial-outline px-4 py-2 d-inline-flex align-items-center gap-2"
        >
          <ArrowLeft size={16} />
          <span>Kembali ke About Me</span>
        </CButton>
        <a
          href={`mailto:${PROFILE.email}`}
          className="btn btn-editorial px-4 py-2 d-inline-flex align-items-center gap-2 text-decoration-none"
        >
          <Mail size={16} />
          <span>Hubungi {PROFILE.shortName}</span>
        </a>
      </div>

      {/* Project Detail Modal (CoreUI Modal) */}
      <CModal
        visible={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
        alignment="center"
        size="lg"
      >
        {activeProject && (
          <>
            <CModalHeader>
              <div>
                <span className="font-mono-tech d-block" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
                  PROJECT {activeProject.index} &bull; {activeProject.category}
                </span>
                <CModalTitle className="font-serif-editorial fw-bold fs-2" style={{ color: 'var(--ink-dark)' }}>
                  {activeProject.title}
                </CModalTitle>
              </div>
            </CModalHeader>
            <CModalBody className="p-4">
              <p className="fw-semibold mb-2" style={{ color: 'var(--accent)' }}>
                {activeProject.tagline}
              </p>
              <p className="mb-4" style={{ lineHeight: 1.7 }}>
                {activeProject.summary}
              </p>

              <h3 className="h6 fw-bold text-uppercase font-mono-tech mb-3" style={{ fontSize: '0.78rem', color: 'var(--ink-dark)' }}>
                Key Scope &amp; Deliverables
              </h3>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                {activeProject.scope.map((item, idx) => (
                  <li key={idx} className="d-flex align-items-start gap-2">
                    <CheckCircle2 size={16} className="mt-1 flex-shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="h6 fw-bold text-uppercase font-mono-tech mb-2" style={{ fontSize: '0.78rem', color: 'var(--ink-dark)' }}>
                Technology Stack
              </h3>
              <div className="d-flex flex-wrap gap-2">
                {activeProject.techStack.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </CModalBody>
            <CModalFooter>
              <CButton
                type="button"
                onClick={() => setActiveProject(null)}
                className="btn-editorial px-4"
              >
                Tutup
              </CButton>
            </CModalFooter>
          </>
        )}
      </CModal>
    </CContainer>
  )
}
