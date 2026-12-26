const aboutLogo = "./logo.jpeg";
const aboutLogoAlt = "Muhammad Usman logo";

export function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="identity-block">
        <div className="about-logo-panel" aria-label="About logo area">
          {aboutLogo ? (
            <img
              className="about-logo-image"
              src={aboutLogo}
              alt={aboutLogoAlt}
            />
          ) : (
            <div className="about-logo-fallback" aria-hidden="true">
              MU
            </div>
          )}
        </div>
        <span className="identity-caption">
          About the developer
          <br />
          Personal information pending
        </span>
      </div>
      <div className="about-copy">
        <p className="section-index">02 — About</p>
        <h2 id="about-title">
          Thoughtful code.
          <br />
          <em>Useful outcomes.</em>
        </h2>
        <p className="about-lede">
          I&apos;m a MERN Stack Developer focused on building clear, reliable
          digital experiences.
        </p>
        <div className="about-columns">
          <p>
            I’m a MERN Stack Developer who enjoys building clean, responsive,
            and reliable web applications. I focus on writing maintainable code
            and creating practical solutions that provide a smooth user
            experience.
          </p>
          <dl>
            <div>
              <dt>Name</dt>
              <dd>Muhammad Usman</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Pakistan D.I.Khan</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Full-stack development</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
