import { useState } from 'react'
import { CATEGORIES, PROJECTS, GITHUB_PROFILE } from '../../data/projects'
import ProjectCard from './ProjectCard'
import './Projects.css'

function Projects() {
  const [filter, setFilter] = useState('all')
  const visible =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">
          Mes <span>projets</span>
        </h2>

        <div className="projects__filters" role="group" aria-label="Filtrer les projets">
          {CATEGORIES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`projects__filter ${filter === id ? 'projects__filter--active' : ''}`}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {visible.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <p className="projects__more">
          <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="btn btn-primary">
            Voir tous mes projets sur GitHub
          </a>
        </p>
      </div>
    </section>
  )
}

export default Projects
