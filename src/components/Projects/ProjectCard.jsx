import { useState } from 'react'

function ProjectCard({ project }) {
  const { title, image, description, tech, github, demo } = project
  // Tant que l'image n'existe pas dans public/projects/, on affiche un fond dégradé
  const [imageMissing, setImageMissing] = useState(false)

  return (
    <article className="project-card">
      <div className="project-card__media">
        {imageMissing ? (
          <span className="project-card__placeholder" aria-hidden="true">
            {title.charAt(0)}
          </span>
        ) : (
          <img
            src={image}
            alt={`Aperçu du projet ${title}`}
            loading="lazy"
            onError={() => setImageMissing(true)}
          />
        )}
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__text">{description}</p>

        <ul className="project-card__tech">
          {tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="project-card__links">
          <a href={github} target="_blank" rel="noreferrer" className="btn btn-outline">
            Code
          </a>
          {demo && (
            <a href={demo} target="_blank" rel="noreferrer" className="btn btn-primary">
              Démo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
