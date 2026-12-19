import { SKILL_CATEGORIES, SOFT_SKILLS } from '../../data/skills'
import './Skills.css'

function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">
          Mes <span>compétences</span>
        </h2>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map(({ title, items }) => (
            <article key={title} className="skills__card">
              <h3 className="skills__card-title">{title}</h3>
              <ul className="skills__list">
                {items.map(({ name, main, logo }) => (
                  <li
                    key={name}
                    className={`skills__chip ${main ? 'skills__chip--main' : ''}`}
                  >
                    {logo && (
                      <img
                        src={`/skills/${logo}`}
                        alt=""
                        className="skills__logo"
                        width="18"
                        height="18"
                        loading="lazy"
                      />
                    )}
                    {name}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="skills__soft">
          <h3 className="skills__soft-title">Compétences transversales</h3>
          <ul className="skills__soft-list">
            {SOFT_SKILLS.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>

        <p className="skills__legend">
          <span className="skills__chip skills__chip--main">Pleine</span> = compétence
          principale
        </p>
      </div>
    </section>
  )
}

export default Skills
