const engineeringAreas = [
  {
    number: '01',
    title: 'Frontend Engineering',
    items: ['React', 'Component Architecture', 'Responsive UI', 'State Management', 'API Integration'],
  },
  {
    number: '02',
    title: 'Backend Engineering',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication', 'Authorization'],
  },
  {
    number: '03',
    title: 'Database & Data',
    items: ['MongoDB', 'Mongoose', 'Relationships', 'Validation', 'Query Design'],
  },
  {
    number: '04',
    title: 'Product Engineering',
    items: ['Performance', 'Security', 'Reusable Systems', 'Clean Architecture', 'Responsive UX'],
  },
]

export function EngineeringSection() {
  return (
    <section className="engineering-section" id="engineering" aria-labelledby="engineering-title">
      <div className="engineering-heading">
        <p className="section-index">02 — Engineering specification</p>
        <div>
          <h2 id="engineering-title">How I <em>build.</em></h2>
          <p className="engineering-intro">
            Practical systems thinking from interface architecture to the data layer — shaped around clarity, durability, and useful outcomes.
          </p>
        </div>
        <p className="engineering-note">Capabilities / details pending</p>
      </div>

      <div className="engineering-grid">
        {engineeringAreas.map((area) => (
          <article className="engineering-area" key={area.number}>
            <div className="area-topline">
              <span>{area.number}</span>
              <span aria-hidden="true">↗</span>
            </div>
            <h3>{area.title}</h3>
            <ul>
              {area.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
