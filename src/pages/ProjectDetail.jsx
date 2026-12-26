import { useEffect } from 'react'
import { projects } from '../data/projects.js'
import RunStopDetail from './RunStopDetail.jsx'
import SaiWorldDetail from './SaiWorldDetail.jsx'

export default function ProjectDetail({ id }) {
  const project = projects.find((item) => item.id === id)
  useEffect(() => { window.scrollTo(0, 0) }, [id])
  if (!project) return <section className="section container"><h1>프로젝트를 찾을 수 없습니다.</h1><a href="./#projects">프로젝트 목록으로 돌아가기</a></section>
  if (project.id === 'runstop') return <RunStopDetail project={project} />
  if (project.id === 'saiworld') return <SaiWorldDetail project={project} />
  if (project.detailPending) return <section className="section container"><h1>{project.title}</h1><p>상세 페이지를 준비하고 있습니다.</p><a className="text-link" href="./#projects">← 프로젝트 목록으로 돌아가기</a></section>
  return <article className="section container detail">
    <a className="text-link" href="./#projects">← 프로젝트 목록</a>
    <p className="eyebrow">PROJECT DETAIL</p><h1>{project.title}</h1><p className="detail-summary">{project.summary}</p>
    <dl className="project-meta"><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>Date</dt><dd>{project.date}</dd></div><div><dt>Stack</dt><dd>{project.stack.join(' · ')}</dd></div></dl>
    {project.image && <img className="detail-image" src={project.image} alt={`${project.title} 대표 이미지`} />}
    <section><h2>Overview</h2><p>{project.overview}</p></section>
    <section><h2>My contribution</h2><p>{project.contribution}</p></section>
    <section><h2>Result</h2><p>{project.result}</p></section>
    {project.github && <a className="text-link" href={project.github}>GitHub ↗</a>}
  </article>
}
