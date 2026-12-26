'use client'

const stack = [
  ['01', 'MongoDB', 'Database'],
  ['02', 'Express.js', 'Backend'],
  ['03', 'React.js', 'Frontend'],
  ['04', 'Node.js', 'Runtime'],
]

export function TechStackSection() {
  return (
    <section className="tech-stack-section" id="stack" aria-labelledby="stack-title">
      <div className="section-topline"><p className="section-index">03 — Core stack</p><p>Full-stack / JavaScript</p></div>
      <div className="tech-heading"><h2 id="stack-title">Built on the<br /><em>MERN stack.</em></h2><p>Core technologies used to design, build, and ship modern web applications.</p></div>
      <div className="tech-grid">{stack.map(([number, name, type]) => <article className="tech-tile" key={name}><div><span>{number}</span><span>{type}</span></div><h3>{name}</h3><span className="tech-arrow" aria-hidden="true">↗</span></article>)}</div>
    </section>
  )
}
