import { projects } from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Projects() {
  return <section id="projects" className="section projects-section"><div className="container">
    <p className="eyebrow">SELECTED WORKS</p><h2>Projects.</h2>
    {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
  </div></section>
}
