import { moreProjects } from '../data/projects.js'

export default function MoreProjects() {
  if (!moreProjects.length) return null
  return <section className="section container"><p className="eyebrow">MORE WORKS</p><h2>More projects.</h2>
    <ul>{moreProjects.map((project) => <li key={project.title}>{project.title} — {project.summary}</li>)}</ul>
  </section>
}
