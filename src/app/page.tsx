import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

const interests = [
  "Machine Learning",
  "Deep Learning",
  "Generative AI",
  "Statistical Modelling",
  "Quantitative Finance",
  "Mathematical Computing",
  "Algorithms",
  "Low Latency Systems",
];

function SectionHeading({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-number">{number} /</span>
      <div>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </div>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function ProjectVisual({ kind }: { kind: string }) {
  if (kind === "simulation") {
    return (
      <div className="visual visual-chart" aria-label="Illustrative simulation paths">
        <div className="chart-topline">
          <span>SIMULATION MODEL</span>
          <span>ILLUSTRATIVE PATHS</span>
        </div>
        <svg viewBox="0 0 640 260" role="img" aria-labelledby="chart-title chart-desc">
          <title id="chart-title">Illustrative stochastic price paths</title>
          <desc id="chart-desc">
            A set of unlabeled sample paths illustrating the Monte Carlo simulation concept.
          </desc>
          <path className="chart-grid" d="M0 52H640M0 104H640M0 156H640M0 208H640" />
          <path className="chart-axis" d="M0 0V260H640" />
          <path className="chart-path chart-path-soft" d="M0 190 C45 175 60 196 98 170 S155 183 194 147 S252 169 288 131 S349 150 389 112 S439 130 480 91 S535 104 570 71 S614 86 640 48" />
          <path className="chart-path chart-path-light" d="M0 174 C35 199 67 156 103 181 S164 145 203 174 S255 119 298 151 S355 123 393 142 S442 87 481 112 S533 76 571 98 S612 57 640 78" />
          <path className="chart-path chart-path-strong" d="M0 197 C38 186 70 200 106 164 S157 193 197 151 S251 141 293 115 S349 155 393 99 S443 121 485 78 S532 105 574 58 S612 71 640 35" />
          <path className="chart-path chart-path-light" d="M0 205 C43 178 65 219 107 187 S156 210 198 180 S252 194 293 155 S351 174 393 143 S441 166 486 126 S531 151 571 113 S608 120 640 94" />
        </svg>
        <div className="chart-caption">
          <span>Sample paths</span>
          <span>Time →</span>
        </div>
      </div>
    );
  }

  if (kind === "matrix") {
    return (
      <div className="visual visual-matrix" aria-label="Matrix operations illustration">
        <span className="matrix-label">LINEAR ALGEBRA / OPERATIONS</span>
        <div className="matrix-equation" aria-hidden="true">
          <div className="matrix">
            <span>2</span><span>1</span><span>0</span>
            <span>-1</span><span>3</span><span>4</span>
            <span>5</span><span>2</span><span>1</span>
          </div>
          <span className="matrix-operator">×</span>
          <div className="matrix matrix-result">
            <span>1</span><span>0</span><span>2</span>
            <span>0</span><span>1</span><span>0</span>
            <span>0</span><span>0</span><span>1</span>
          </div>
          <span className="matrix-operator">→</span>
          <div className="matrix matrix-answer">
            <span>2</span><span>1</span><span>0</span>
            <span>-1</span><span>3</span><span>4</span>
            <span>5</span><span>2</span><span>1</span>
          </div>
        </div>
        <span className="matrix-footnote">TRANSFORMATIONS, MADE EXPLICIT</span>
      </div>
    );
  }

  return (
    <div className="visual visual-commerce" aria-label="E-commerce application flow diagram">
      <span className="commerce-label">APPLICATION FLOW</span>
      <div className="flow">
        <div className="flow-step"><span>01</span><strong>Browse</strong><small>Products</small></div>
        <i aria-hidden="true" />
        <div className="flow-step"><span>02</span><strong>Cart</strong><small>Supabase</small></div>
        <i aria-hidden="true" />
        <div className="flow-step flow-step-active"><span>03</span><strong>Checkout</strong><small>Razorpay</small></div>
      </div>
      <div className="commerce-footer">
        <span>SERVER-SIDE ORDER CREATION</span>
        <span>PAYMENT VERIFICATION</span>
      </div>
    </div>
  );
}

export default function Home() {
  const socialLinks = [
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin },
    ...(profile.github ? [{ label: "GitHub", href: profile.github }] : []),
  ];

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Pushpender Singh, home">
          <span className="wordmark-mark">PS</span>
          <span>{profile.shortName}</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#interests">Interests</a>
          <a href="#contact">Contact</a>
        </nav>
        {profile.resume ? (
          <a className="resume-link" href={profile.resume} download>
            Resume <Arrow diagonal />
          </a>
        ) : null}
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">Menu <span aria-hidden="true">+</span></summary>
          <nav aria-label="Mobile navigation">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#interests">Interests</a>
            <a href="#contact">Contact</a>
          </nav>
        </details>
      </header>

      <main id="home">
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-meta">
            <span><i className="status-dot" /> OPEN TO LEARNING & COLLABORATION</span>
            <span>BASED IN {profile.location.toUpperCase()}</span>
          </div>
          <div className="hero-content">
            <div className="hero-copy">
              <p className="eyebrow">COMPUTER SCIENCE · DATA · SOFTWARE</p>
              <h1 id="hero-title">
                Exploring the intersection of software, data and{" "}
                <span className="hero-highlight">intelligence.</span>
              </h1>
              <p className="hero-intro">{profile.introduction}</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#projects">Explore selected work <Arrow /></a>
                <a className="button button-text" href={`mailto:${profile.email}`}>Get in touch <Arrow diagonal /></a>
              </div>
            </div>
            <aside className="hero-aside" aria-label="Current academic affiliations">
              <span className="aside-label">CURRENTLY STUDYING</span>
              <p>BSc (Honours) Computer Science<br />Central University of Rajasthan</p>
              <p>BS Data Science and Applications<br />Indian Institute of Technology Madras</p>
              <span className="aside-rule" />
              <span className="aside-label">WORKING ACROSS</span>
              <p className="aside-topics">AI & machine learning<br />Mathematics<br />Quantitative computing</p>
            </aside>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="hero-index">PORTFOLIO / 2026</span>
          </div>
        </section>

        <section className="section page-width about-section" id="about">
          <SectionHeading number="01" title="A little about me" />
          <div className="about-content">
            <p className="about-lead">
              I study computer science with a parallel interest in the mathematics behind computation.
            </p>
            <div className="about-detail">
              <p>
                My work and learning span artificial intelligence, data science, software engineering, and quantitative computing. I enjoy moving between the foundations of a problem and the practical details of building a solution.
              </p>
              <p>
                Alongside my studies, I contribute to technical work at Mercor and take part in the software and coding communities at IIT Madras and CURAJ.
              </p>
              <a className="inline-link" href="#education">A two-campus education <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="section page-width education-section" id="education">
          <SectionHeading number="02" title="Education" description="Computer science and data science, studied in parallel." />
          <div className="education-list">
            {education.map((item, index) => (
              <article className="education-row" key={item.shortName}>
                <span className="row-index">0{index + 1}</span>
                <div className="education-main">
                  <div className="education-title">
                    <h3>{item.institution}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="degree">{item.degree} <span>·</span> {item.focus}</p>
                  <p className="coursework"><span>SELECTED COURSEWORK</span>{item.coursework}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section page-width experience-section" id="experience">
          <SectionHeading number="03" title="Experience" description="Applied work across evaluation, agent workflows, and data analytics." />
          <div className="experience-list">
            {experience.map((item, index) => (
              <article className="experience-row" key={`${item.organization}-${item.role}`}>
                <span className="row-index">0{index + 1}</span>
                <div className="experience-main">
                  <div className="experience-heading">
                    <div>
                      <p className="experience-org">{item.organization}</p>
                      <h3>{item.role}</h3>
                    </div>
                    <span className="experience-date">{item.period}</span>
                  </div>
                  <p className="experience-summary">{item.summary}</p>
                  <ul>
                    {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section page-width projects-section" id="projects">
          <SectionHeading number="04" title="Selected projects" description="Technical explorations in simulation, mathematical computing, and full-stack development." />
          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <div className="project-topline">
                  <span>{project.number} / {project.category}</span>
                  <span className="project-mark" aria-hidden="true">↗</span>
                </div>
                <div className="project-grid">
                  <div className="project-copy">
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-details">
                      <div><span>APPROACH</span><p>{project.approach}</p></div>
                      <div><span>IMPLEMENTATION</span><p>{project.implementation}</p></div>
                    </div>
                    <ul className="tech-list" aria-label="Technologies">
                      {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                    {project.repository || project.demo ? (
                      <div className="project-links">
                        {project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">Repository <Arrow diagonal /></a> : null}
                        {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo <Arrow diagonal /></a> : null}
                      </div>
                    ) : null}
                  </div>
                  <ProjectVisual kind={project.visual} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section page-width skills-section" id="skills">
          <SectionHeading number="05" title="Technical toolkit" description="Tools and concepts used across study and project work." />
          <div className="skills-list">
            {skillGroups.map((group, index) => (
              <div className="skill-row" key={group.title}>
                <span className="row-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <p>{group.skills.join("  /  ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section page-width interests-section" id="interests">
          <SectionHeading number="06" title="Research & interests" description="Areas I am interested in learning and exploring; not a list of publications." />
          <div className="interest-content">
            <p className="interest-note">QUESTIONS I KEEP COMING BACK TO</p>
            <ul className="interest-list">
              {interests.map((interest, index) => (
                <li key={interest}><span>0{index + 1}</span>{interest}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section page-width leadership-section" id="leadership">
          <SectionHeading number="07" title="Community" description="Learning with and contributing to student communities." />
          <div className="leadership-list">
            <div><span>HEAD</span><p>CodeCrafters <small>Software Development Society, IIT Madras</small></p></div>
            <div><span>MEMBER</span><p>Computer Science and Coding Society <small>Central University of Rajasthan</small></p></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-width contact-inner">
            <span className="eyebrow">LET&apos;S CONNECT</span>
            <h2>Have an interesting<br />problem in mind?</h2>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <Arrow diagonal /></a>
            <div className="contact-bottom">
              <span>For thoughtful conversations and collaborations.</span>
              <div className="social-links">
                {socialLinks.map((link) => (
                  <a key={link.label} href={link.href} target={link.label === "Email" ? undefined : "_blank"} rel={link.label === "Email" ? undefined : "noreferrer"}>
                    {link.label} <Arrow diagonal />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="wordmark" href="#home"><span className="wordmark-mark">PS</span><span>{profile.name}</span></a>
        <span>BUILT WITH CARE · {new Date().getFullYear()}</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
