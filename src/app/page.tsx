import SiteHeader from '@/components/site/site-header';
import Motion from '@/components/site/motion';
import ContactForm from '@/components/site/contact-form';
import {
  articles,
  certifications,
  education,
  experience,
  profile,
  projects,
  services,
  skillGroups,
} from '@/content/profile';

const Arrow = () => <span aria-hidden="true">↗</span>;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

export default function Home() {
  return (
    <div className="site-shell">
      <Motion />
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="hero" id="about">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="status-dot" /> {profile.role} · {profile.focus}
              </p>
              <h1>
                Hi, I’m
                <br />
                <em>{profile.name}.</em>
              </h1>
              <p className="hero-intro">{profile.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  View my projects <Arrow />
                </a>
                <a className="text-link" href="#contact">
                  Let’s talk <Arrow />
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <figure className="portrait-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.photo} alt={profile.name} width={460} height={460} />
                <figcaption className="portrait-caption">
                  <span>Based in {profile.location}</span>
                  <span>{profile.coordinates}</span>
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="container hero-foot">
            <span>Worked with · {profile.clients.join(' · ')}</span>
            <span>{profile.heroStack.join(' · ')}</span>
          </div>
        </section>

        {/* Experience */}
        <section className="section" id="experience">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Experience</p>
                <h2>Professional experience</h2>
              </div>
              <p>
                Shipping backend systems since 2020, from load-balanced services and secure auth to GST automation
                and AI assistants in production.
              </p>
            </div>
            <div className="experience-stack">
              {experience.map((job) => (
                <article className="experience-card" key={job.company}>
                  <div className="experience-meta">
                    <div className="company-mark">{job.mark}</div>
                    <div>
                      <p className="eyebrow">{job.period}</p>
                      <h3>{job.company}</h3>
                      <p>{job.mode}</p>
                    </div>
                  </div>
                  <div className="experience-role">
                    <p>{job.title}</p>
                    <h3>{job.track}</h3>
                    <div className="chip-list">
                      {job.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                  <ol className="experience-impact">
                    {job.impact.map((line, index) => (
                      <li key={line}>
                        <span>0{index + 1}</span>
                        <p>{line}</p>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="section" id="projects">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2>Projects</h2>
              </div>
              <p>From utility dashboards to voice AI: each project starts with a real operational problem and ends with a working system.</p>
            </div>
            <div className="projects-list">
              {projects.map((project) => (
                <article className="project" key={project.name}>
                  <div className="project-number">{project.number}</div>
                  <div>
                    <p className="project-type">{project.type}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="impact-list">
                      {project.impact.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="chip-list stack-list">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <div className="project-actions">
                      <a className="project-action" href={project.github} target="_blank" rel="noreferrer">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="https://cdn.simpleicons.org/github/ffffff" alt="" aria-hidden="true" /> GitHub repository
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="section" id="certifications">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Credentials</p>
                <h2>Certifications</h2>
              </div>
              <p>Programs that broadened my work across cloud, data science, agentic AI and full-stack engineering.</p>
            </div>
            <div className="certification-grid">
              {certifications.map((cert) => (
                <article className="certificate" key={cert.title}>
                  <div className="certificate-top">
                    <span>{cert.code}</span>
                    <span>Certified</span>
                  </div>
                  <p className="certificate-issuer">{cert.issuer}</p>
                  <h3>{cert.title}</h3>
                  <p className="certificate-focus">{cert.focus}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section" id="skills">
          <div className="container split-layout">
            <div className="skills-intro">
              <p className="eyebrow">Capabilities</p>
              <h2>Technical skills</h2>
              <p>
                I care about the whole backend: APIs that stay understandable, data that is modelled deliberately, and
                services that keep running when traffic spikes.
              </p>
            </div>
            <div className="skill-board">
              {skillGroups.map((group, index) => (
                <div className="skill-row" key={group.label}>
                  <span className="skill-index">0{index + 1}</span>
                  <h3>{group.label}</h3>
                  <div>
                    {group.items.map((item) => (
                      <span className="tech-item" key={item.name}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.icon} alt="" aria-hidden="true" loading="lazy" />
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & services */}
        <section className="section" id="journey">
          <div className="container">
            <div className="section-heading compact">
              <div>
                <p className="eyebrow">Background</p>
                <h2>Education &amp; focus</h2>
              </div>
            </div>
            <div className="journey-grid">
              <article className="journey-feature">
                <span className="journey-year">{education.period}</span>
                <p className="journey-kicker">Education</p>
                <h3>{education.degree}</h3>
                <p>{education.institution}</p>
                <p className="muted">{education.note}</p>
              </article>
              <div className="journey-stack">
                {services.map((service) => (
                  <article key={service.title}>
                    <span>{service.kicker}</span>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Writing */}
        <section className="section" id="writing">
          <div className="container split-layout">
            <div className="writing-title">
              <p className="eyebrow">Writing</p>
              <h2>Notes from the backend</h2>
              <p>Articles on Medium about interviews, JavaScript internals and building APIs that scale.</p>
              <a className="text-link" href={profile.links.medium} target="_blank" rel="noreferrer">
                All articles on Medium <Arrow />
              </a>
            </div>
            <div className="writing-list">
              {articles.map((article, index) => (
                <article key={article.title}>
                  <span className="writing-number">0{index + 1}</span>
                  <div>
                    <p className="writing-meta">
                      {article.category} · <time dateTime={article.date}>{formatDate(article.date)}</time>
                    </p>
                    <h3>
                      <a href={article.link} target="_blank" rel="noreferrer">
                        {article.title} <Arrow />
                      </a>
                    </h3>
                    <p>{article.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">Start a conversation</p>
              <h2>Get in touch</h2>
              <p>
                I’m open to backend and applied-AI roles, freelance API work, and conversations about automation and
                scalable systems.
              </p>
              <a className="mail-link" href={`mailto:${profile.email}`}>
                {profile.email} <Arrow />
              </a>
              <a className="mail-link phone-link" href={profile.phoneHref}>
                {profile.phone}
              </a>
              <div className="social-row">
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
                <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
                <a href={profile.links.medium} target="_blank" rel="noreferrer">Medium <Arrow /></a>
                <a href={profile.links.leetcode} target="_blank" rel="noreferrer">LeetCode <Arrow /></a>
                <a href={profile.links.whatsapp} target="_blank" rel="noreferrer">WhatsApp <Arrow /></a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with Next.js</span>
          <a href="#about">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
