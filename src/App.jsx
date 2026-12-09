import React, { useState, useEffect } from 'react'
import SplitLanding from './components/SplitLanding'
import DetailHeader from './components/DetailHeader'
import AboutView from './components/AboutView'
import PortfolioView from './components/PortfolioView'

export default function App() {
  const [activeView, setActiveView] = useState('landing') // 'landing' | 'about' | 'portfolio'

  const handleNavigate = (view) => {
    setActiveView(view)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && activeView !== 'landing' && !document.querySelector('.modal.show')) {
        handleNavigate('landing')
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [activeView])

  if (activeView === 'landing') {
    return <SplitLanding onSelect={handleNavigate} />
  }

  return (
    <div className="detail-shell">
      <DetailHeader activeView={activeView} onNavigate={handleNavigate} />
      {activeView === 'about' ? (
        <AboutView onOpenPortfolio={() => handleNavigate('portfolio')} />
      ) : (
        <PortfolioView onOpenAbout={() => handleNavigate('about')} />
      )}
    </div>
  )
}
