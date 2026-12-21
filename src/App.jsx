import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  const projectId = hash.startsWith('#/projects/') ? hash.slice('#/projects/'.length) : null
  return <>
    <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
    <Header isDetail={Boolean(projectId)} />
    <main id="main-content">{projectId ? <ProjectDetail id={projectId} /> : <Home />}</main>
    <Footer />
    <ScrollToTop />
  </>
}
