import Image from 'next/image';
import SiteHeader from '@/components/site/site-header';
import Motion from '@/components/site/motion';
import ContactForm from '@/components/site/contact-form';
import CompanyLogo from '@/components/site/company-logo';
import SkillIcon from '@/components/site/skill-icon';
import {
  achievements,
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
                <span className="status-dot" /> {profile.currentRole}
              </p>
              <h1>
                Hi, I’m
                <br />
                <em>{profile.name}.</em>
              </h1>
              <p className="hero-headline">{profile.headline}</p>
              <p className="hero-intro">{profile.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  View my projects <Arrow />
                </a>
                <a className="button button-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <Arrow />
                </a>
                <a className="button button-ghost" href={profile.links.github} target="_blank" rel="noreferrer">
                  GitHub <Arrow />
                </a>
                <a className="button button-ghost" href="#contact">
                  Contact me <Arrow />
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <figure className="portrait-frame">
                <Image src={profile.photo} alt={`Portrait of ${profile.name}`} priority sizes="(max-width: 900px) 300px, 280px" />
                <figcaption className="portrait-caption">
                  <span>Based in {profile.location}</span>
                  <span>{profile.coordinates}</span>
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="container hero-foot">
            <span>Experience at · {profile.companies.join(' · ')}</span>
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
                4+ years across backend development, API integration and quality engineering, from workflow
                automation and e-commerce APIs to voice AI and retail AdTech.
              </p>
            </div>
            <div className="experience-stack">
              {experience.map((job) => (
                <article className="experience-card" key={job.company}>
                  <div className="experience-meta">
                    <CompanyLogo company={job.company} mark={job.mark} logo={job.logo} />
                    <div>
                      <p className="eyebrow">{job.period}</p>
                      <h3>{job.company}</h3>
                      <p className={job.current ? 'is-current' : undefined}>{job.mode}</p>
                    </div>
                  </div>
                  <div className="experience-role">
                    <p className="experience-title">{job.title}</p>
                    {job.projects && <h3 className="experience-projects">{job.projects}</h3>}
                    <div className="chip-list">
                      {job.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                  <ul className="experience-impact">
                    {job.impact.map((line) => (
                      <li key={line}>
                        <span aria-hidden="true">✦</span>
                        <p>{line}</p>
                      </li>
                    ))}
                  </ul>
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
              <p>Enterprise integrations, AI automation and product backends. Client work is described without confidential data.</p>
            </div>
            <div className="projects-list">
              {projects.map((project) => (
                <article className={project.image ? 'project has-media' : 'project'} key={project.name}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-body">
                    <p className="project-type">{project.type}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="chip-list stack-list">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <div className="project-actions">
                      {project.github ? (
                        <a className="project-action" href={project.github} target="_blank" rel="noreferrer">
                          <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
                          GitHub repository
                        </a>
                      ) : (
                        <span className="project-note">{project.note}</span>
                      )}
                    </div>
                  </div>
                  {project.image && (
                    <figure className="project-media">
                      <Image src={project.image} alt={project.imageAlt ?? project.name} sizes="(max-width: 900px) 100vw, 440px" loading="lazy" />
                    </figure>
                  )}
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
              <p>Programs that broadened my work across agentic AI, machine learning, data science, cloud and full-stack engineering.</p>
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
                Backend engineering and quality engineering in one toolkit: I build APIs, then prove they behave
                across web, mobile and cloud.
              </p>
            </div>
            <div className="skill-board">
              {skillGroups.map((group, index) => (
                <div className="skill-row" key={group.label}>
                  <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{group.label}</h3>
                  <div>
                    {group.items.map((item) => (
                      <span className="tech-item" key={item.name}>
                        <SkillIcon name={item.name} />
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
                <h2>{achievements.length ? 'Education & achievements' : 'Education & focus'}</h2>
              </div>
            </div>
            <div className="journey-grid">
              <article className="journey-feature">
                <span className="journey-year">{education.period}</span>
                <p className="journey-kicker">Education</p>
                <h3>{education.degree}</h3>
                <p>{education.institution}</p>
                <p className="muted">{education.place}</p>
                <p className="muted">{education.note}</p>
                {achievements.length > 0 && (
                  <div className="achievement-list">
                    <p className="journey-kicker">Achievements</p>
                    {achievements.map((item) => (
                      <div className="achievement" key={item.title}>
                        <span>{item.label}</span>
                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                      </div>
                    ))}
                  </div>
                )}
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
              <h2>Notes from the Deep Chat</h2>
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
                I’m open to Backend, Python/FastAPI, API automation, SDET, integration engineering and GenAI backend
                roles.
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
