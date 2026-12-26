import { useEffect, useState } from 'react'

const links = [
  { id: 'about', label: 'About' },
  { id: 'project-saiworld', label: 'SAIWORLD' },
  { id: 'project-runstop', label: 'RunStop' },
  { id: 'project-alibi', label: 'Alibi' },
  { id: 'contact', label: 'Contact' },
]

export default function Header({ projectId }) {
  const [activeSection, setActiveSection] = useState(null)

  useEffect(() => {
    if (projectId) return

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35
      let current = null
      for (const { id } of links) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= marker) current = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = 'contact'
      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [projectId])

  const activeId = projectId ? `project-${projectId}` : activeSection
  const prefix = projectId ? './' : ''
  return <header className="site-header">
    <a className="logo" href="./">MY<span>PORTFOLIO</span></a>
    <nav aria-label="주요 메뉴">
      {links.map(({ id, label }) => <a key={id} href={`${prefix}#${id}`} aria-current={activeId === id ? 'location' : undefined}>{label}</a>)}
    </nav>
  </header>
}
