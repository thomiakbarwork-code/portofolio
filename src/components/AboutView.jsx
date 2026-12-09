import React from 'react'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CBadge,
  CProgress,
  CButton,
} from '@coreui/react'
import {
  Briefcase,
  GraduationCap,
  Code2,
  Award,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'
import {
  PROFILE,
  EXPERIENCES,
  EDUCATION,
  SKILL_GROUPS,
  ORGANIZATIONS,
} from '../data/portfolioData'

export default function AboutView({ onOpenPortfolio }) {
  return (
    <CContainer className="py-4 py-md-5">
      {/* Intro Profile Hero Card */}
      <CCard className="editorial-card mb-4 mb-md-5">
        <CCardBody className="p-4 p-lg-5">
          <CRow className="align-items-center g-4">
            <CCol lg={4} className="text-center">
              <div className="mini-portrait-frame">
                <img src={PROFILE.portrait} alt={PROFILE.shortName} />
              </div>
            </CCol>

            <CCol lg={8}>
              <span className="section-kicker d-block mb-2">01 / About Me</span>
              <h1 className="section-heading mb-2">{PROFILE.name}</h1>
              <p className="fs-5 fw-semibold mb-3" style={{ color: 'var(--accent)' }}>
                {PROFILE.role} &bull; {PROFILE.location}
              </p>
              <p className="mb-4" style={{ lineHeight: 1.75, fontSize: '1.02rem' }}>
                {PROFILE.summary}
              </p>

              {/* Contact Buttons */}
              <div className="d-flex flex-wrap gap-2 mb-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="contact-pill"
                >
                  <Mail size={14} />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="contact-pill"
                >
                  <Phone size={14} />
                  <span>{PROFILE.phone}</span>
                </a>
                <span className="contact-pill">
                  <MapPin size={14} />
                  <span>{PROFILE.location}</span>
                </span>
              </div>

              {/* Highlights Strip */}
              <CRow className="g-2 g-md-3">
                {PROFILE.highlights.map((item) => (
                  <CCol xs={6} sm={3} key={item.label}>
                    <div
                      className="p-3 rounded-4 h-100"
                      style={{
                        background: 'var(--bg-base)',
                        border: '1px solid var(--hairline)',
                      }}
                    >
                      <div className="small text-uppercase font-mono-tech" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                        {item.label}
                      </div>
                      <div className="fw-bold mt-1" style={{ color: 'var(--ink-dark)', fontSize: '0.95rem' }}>
                        {item.value}
                      </div>
                    </div>
                  </CCol>
                ))}
              </CRow>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      <CRow className="g-4">
        {/* Left Column: Experience & Education */}
        <CCol lg={7}>
          {/* Experience */}
          <CCard className="editorial-card mb-4">
            <CCardBody className="p-4">
              <div className="d-flex align-items-center gap-2 mb-4">
                <Briefcase size={20} />
                <h2 className="h4 fw-bold m-0 font-serif-editorial" style={{ fontSize: '1.75rem', color: 'var(--ink-dark)' }}>
                  Work Experience
                </h2>
              </div>

              <div className="timeline-list">
                {EXPERIENCES.map((exp) => (
                  <div
                    key={exp.id}
                    className={`timeline-item ${exp.current ? 'is-current' : ''}`}
                  >
                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-1">
                      <div>
                        <h3 className="h6 fw-bold mb-0" style={{ color: 'var(--ink-dark)', fontSize: '1.05rem' }}>
                          {exp.role}
                        </h3>
                        <div className="fw-semibold small" style={{ color: 'var(--accent)' }}>
                          {exp.company}, {exp.location}
                        </div>
                      </div>
                      <CBadge
                        className="font-mono-tech fw-normal px-3 py-2 rounded-pill"
                        style={{
                          backgroundColor: exp.current ? 'var(--ink)' : 'var(--bg-sand)',
                          color: exp.current ? 'var(--bg-base)' : 'var(--ink-dark)',
                          fontSize: '0.72rem',
                        }}
                      >
                        {exp.period}
                      </CBadge>
                    </div>

                    <ul className="mt-2 ps-3 mb-0 d-flex flex-column gap-1" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                      {exp.responsibilities.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CCardBody>
          </CCard>

          {/* Education */}
          <CCard className="editorial-card mb-4 mb-lg-0">
            <CCardBody className="p-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <GraduationCap size={20} />
                <h2 className="h4 fw-bold m-0 font-serif-editorial" style={{ fontSize: '1.75rem', color: 'var(--ink-dark)' }}>
                  Education
                </h2>
              </div>

              <div
                className="p-3 p-md-4 rounded-4"
                style={{
                  background: 'var(--bg-base)',
                  border: '1px solid var(--hairline)',
                }}
              >
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                  <div>
                    <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--ink-dark)', fontSize: '1.05rem' }}>
                      {EDUCATION.institution}, {EDUCATION.location}
                    </h3>
                    <div className="fw-medium">{EDUCATION.degree}</div>
                  </div>
                  <span className="font-mono-tech small px-3 py-1 rounded-pill" style={{ background: 'var(--bg-sand)', color: 'var(--ink-dark)' }}>
                    {EDUCATION.period}
                  </span>
                </div>
                <div className="mt-2 d-inline-flex align-items-center gap-2 small fw-semibold" style={{ color: 'var(--accent)' }}>
                  <CheckCircle2 size={15} />
                  <span>GPA : {EDUCATION.gpa}</span>
                </div>
              </div>
            </CCardBody>
          </CCard>
        </CCol>

        {/* Right Column: Skills & Organizations */}
        <CCol lg={5}>
          {/* Technical Skills */}
          <CCard className="editorial-card mb-4">
            <CCardBody className="p-4">
              <div className="d-flex align-items-center gap-2 mb-4">
                <Code2 size={20} />
                <h2 className="h4 fw-bold m-0 font-serif-editorial" style={{ fontSize: '1.75rem', color: 'var(--ink-dark)' }}>
                  Technical Skills
                </h2>
              </div>

              <div className="d-flex flex-column gap-4">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category}>
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="fw-bold small" style={{ color: 'var(--ink-dark)' }}>
                        {group.category}
                      </span>
                      <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                        {group.level}%
                      </span>
                    </div>
                    <CProgress value={group.level} className="mb-2" />
                    <div className="d-flex flex-wrap gap-1 mt-2">
                      {group.items.map((skill) => (
                        <span key={skill} className="skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CCardBody>
          </CCard>

          {/* Organizational Experience & Achievements */}
          <CCard className="editorial-card">
            <CCardBody className="p-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <Award size={20} />
                <h2 className="h4 fw-bold m-0 font-serif-editorial" style={{ fontSize: '1.75rem', color: 'var(--ink-dark)' }}>
                  Organizations &amp; Achievements
                </h2>
              </div>

              <div className="d-flex flex-column gap-3">
                {ORGANIZATIONS.map((org) => (
                  <div
                    key={org.id}
                    className="p-3 rounded-4"
                    style={{
                      background: 'var(--bg-base)',
                      border: '1px solid var(--hairline)',
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                      <h3 className="h6 fw-bold m-0" style={{ color: 'var(--ink-dark)', fontSize: '0.94rem' }}>
                        {org.title}
                      </h3>
                      <span className="font-mono-tech flex-shrink-0" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
                        {org.period}
                      </span>
                    </div>
                    <p className="small m-0" style={{ color: 'var(--ink-muted)', lineHeight: 1.55 }}>
                      {org.detail}
                    </p>
                  </div>
                ))}
              </div>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Bottom CTA to Portfolio */}
      <div className="text-center mt-5 pt-2">
        <CButton
          type="button"
          onClick={onOpenPortfolio}
          className="btn-editorial px-4 py-2 d-inline-flex align-items-center gap-2"
        >
          <span>Lanjut Lihat Portfolio &amp; Proyek</span>
          <ArrowRight size={16} />
        </CButton>
      </div>
    </CContainer>
  )
}
