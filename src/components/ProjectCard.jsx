import { SquareArrowUpRightExit } from 'lucide-react'
import GithubIcon from './GithubIcon.jsx'

export default function ProjectCard({ project, index }) {
  return <article id={`project-${project.id}`} className={`project-card project-card--${project.id}`}>
    <div className="project-copy">
      <p className="eyebrow">{String(index + 1).padStart(2, '0')}</p>
      <h3 className={project.id === 'runstop' ? 'project-title--serif' : undefined}>{project.title}</h3>
      <p>{project.summary}</p>
      {project.description && <p className="project-description">{project.description}</p>}
      <dl className="project-meta">
        <div><dt>Role</dt><dd>{project.role}</dd></div>
        {project.team && <div><dt>Team</dt><dd>{project.team}</dd></div>}
        {project.date && <div><dt>Date</dt><dd>{project.date}</dd></div>}
        {project.languages?.length > 0 && <div><dt>언어</dt><dd>{project.languages.join(' · ')}</dd></div>}
        {project.stack?.length > 0 && <div><dt>Stack</dt><dd>{project.stack.join(' · ')}</dd></div>}
      </dl>
      <div className="project-links">
        {project.detailPending ? <span className="project-pending">상세 페이지 준비 중</span> : <a className="text-link" href={`#/projects/${project.id}`}>자세히 보기 <SquareArrowUpRightExit size={16} aria-hidden="true" /></a>}
        {project.github && <a className="text-link" href={project.github} target="_blank" rel="noreferrer">GitHub <GithubIcon /></a>}
        {project.presentation && <a className="text-link" href={project.presentation} target="_blank" rel="noreferrer">참고 자료 <SquareArrowUpRightExit size={16} aria-hidden="true" /></a>}
      </div>
    </div>
    {project.screens ? <div className="project-screens" aria-label={`${project.title} 주요 화면`}>
      {project.screens.map((screen) => <figure key={screen.src}><img src={screen.src} alt={screen.alt} loading="lazy" /><figcaption>{screen.label}</figcaption></figure>)}
    </div> : <div className={`project-image${project.imageStyle === 'mockup' ? ' project-image--mockup' : ''}`}>{project.image ? <img src={project.image} alt={project.imageAlt || `${project.title} 앱 화면 목업`} /> : project.id === 'saiworld' ? <div className="saiworld-art" aria-hidden="true"><span className="saiworld-art-label">MULTI-AGENT SIMULATION</span><span className="saiworld-art-title">SAI<br />WORLD<span className="saiworld-art-dot">.</span></span><span className="saiworld-art-footer">A WORLD OF AGENTS <span>+</span></span></div> : <span>PROJECT IMAGE</span>}</div>}
  </article>
}
