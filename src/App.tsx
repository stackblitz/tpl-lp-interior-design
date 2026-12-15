import { useState, useRef } from 'react'
import { studio, projects, services, faq } from './content'

type Project = (typeof projects)[number]
function Arrow({ angle = -45 }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      style={{ transform: 'rotate(' + angle + 'deg)' }}
    >
      <path d="M2 12h19m-8-8 8 8-8 8" />
    </svg>
  )
}
function Logo() {
  return (
    <a className="logo" href="#home">
      <svg
        aria-hidden="true"
        width="40"
        height="44"
        viewBox="0 0 40 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${i * 4 + 2} 41V20a${18 - i * 4} ${18 - i * 4} 0 0 1 ${36 - i * 8} 0v21`}
          />
        ))}
      </svg>
      {studio.name}
    </a>
  )
}
function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <Logo />
      <nav className={open ? 'open' : ''}>
        {studio.nav.map((label) => (
          <a key={label} href={'#' + label} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <a
        className="pill outline"
        href="#contact"
        onClick={() => setOpen(false)}
      >
        Start a project <Arrow />
      </a>
      <button
        className="menu"
        aria-expanded={open}
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        {open ? (
          '×'
        ) : (
          <svg width="27" height="20" stroke="currentColor">
            <path d="M0 6h27M0 14h27" />
          </svg>
        )}
      </button>
    </header>
  )
}
function sources(p: Project) {
  return '/' + p.image + '-small.webp 1050w, /' + p.image + '.webp 2200w'
}
function Hero({ show }: { show: (p: Project) => void }) {
  const [index, setIndex] = useState(0)
  const current = projects[index]
  const move = (by: number) =>
    setIndex((i) => (i + by + projects.length) % projects.length)
  return (
    <section id="home" aria-label="Featured homes">
      {projects.map((p, i) => (
        <img
          className={'slide ' + (index === i ? 'active' : '')}
          key={p.name}
          src={'/' + p.image + '.webp'}
          srcSet={sources(p)}
          sizes="(max-width: 690px) 500px, 100vw"
          fetchPriority={i ? 'low' : 'high'}
          alt={p.alt}
          aria-hidden={index !== i}
        />
      ))}
      <Header />
      <div className="headline">
        <div className="label">{studio.tagline}</div>
        <h1>
          {studio.title[0]}
          <br />
          <em>{studio.title[1]}</em>
        </h1>
        <a className="pill" href="#Projects">
          Explore projects <Arrow angle={90} />
        </a>
      </div>
      <div className="controls">
        <div className="pager">
          <button aria-label="Previous home" onClick={() => move(-1)}>
            <Arrow angle={180} />
          </button>
          <button aria-label="Next home" onClick={() => move(1)}>
            <Arrow angle={0} />
          </button>
        </div>
        <button
          className="featured"
          aria-live="polite"
          onClick={() => show(current)}
        >
          <span>{current.name}</span>
          <Arrow />
        </button>
      </div>
    </section>
  )
}
function Portfolio({ show }: { show: (p: Project) => void }) {
  return (
    <section id="Projects">
      <div className="label">Portfolio</div>
      <h2>
        Selected <em>projects</em>
      </h2>
      <div className="grid">
        {[projects[1], projects[2], projects[3], projects[0]].map((p) => (
          <button key={p.name} className="card" onClick={() => show(p)}>
            <span className="frame">
              <img
                loading="lazy"
                srcSet={sources(p)}
                sizes="(max-width:690px) 90vw, 44vw"
                src={'/' + p.image + '.webp'}
                alt={p.alt}
              />
            </span>
            <span className="caption">
              {p.name}
              <Arrow />
            </span>
            <span>
              {p.location} · {p.type} · {p.year}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
function Details({ items }: { items: string[][] }) {
  return (
    <div>
      {items.map(([title, copy]) => (
        <details key={title}>
          <summary>{title}</summary>
          <p>{copy}</p>
        </details>
      ))}
    </div>
  )
}
function Contact() {
  const [draft, setDraft] = useState('')
  return (
    <section id="contact" className="split">
      <div>
        <div className="label">Enquiries</div>
        <h2>
          Start a <em>project</em>
        </h2>
        <p>{studio.contact}</p>
        <a href={'mailto:' + studio.email}>{studio.email}</a>
      </div>
      {draft && (
        <div className="success" role="status">
          <h3>Your enquiry is ready.</h3>
          <p>
            We prepared your project brief. Send it by email to request your
            call.
          </p>
          <a
            className="pill"
            href={
              'mailto:' +
              studio.email +
              '?subject=Project%20enquiry&body=' +
              encodeURIComponent(draft)
            }
          >
            Email the studio <Arrow />
          </a>
          <button onClick={() => setDraft('')}>Edit details</button>
        </div>
      )}
      <form
        hidden={!!draft}
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const body = Array.from(
            data,
            ([key, value]) => key + ': ' + value,
          ).join('\n\n')
          // Connect the enquiry service here and wait for its response before confirming delivery.
          setDraft(body)
        }}
      >
        <label>
          Your name
          <input
            required
            name="Name"
            autoComplete="name"
            pattern=".*\S.*"
            maxLength={70}
          />
        </label>
        <label>
          Email address
          <input
            required
            name="Email"
            type="email"
            autoComplete="email"
            maxLength={150}
          />
        </label>
        <label>
          Service
          <select name="Service">
            {services.map(([title]) => (
              <option key={title}>{title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        <label>
          Project location, scope and timing
          <textarea
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim().length < 10
                  ? 'Enter at least 10 characters about your project.'
                  : '',
              )
            }
            name="Project"
            required
            minLength={10}
            maxLength={650}
            rows={3}
          />
        </label>
        <button className="pill">
          Prepare enquiry <Arrow />
        </button>
      </form>
    </section>
  )
}
export function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [project, setProject] = useState(projects[0])
  function show(p: Project) {
    setProject(p)
    dialog.current?.showModal()
  }
  return (
    <>
      <a className="skip" href="#Projects">
        Skip to projects
      </a>
      <main>
        <Hero show={show} />
        <Portfolio show={show} />
        <section className="split" id="Studio">
          <img src="/14.webp" alt="Timber chair and table under greenery" />
          <div>
            <div className="label">The studio</div>
            <h2>{studio.intro}</h2>
            <p>{studio.story}</p>
            <a className="pill outline" href="#contact">
              Meet the studio <Arrow />
            </a>
          </div>
        </section>
        <section className="split" id="Services">
          <div>
            <div className="label">How we work</div>
            <h2>
              Our <em>services</em>
            </h2>
          </div>
          <Details items={services} />
        </section>
        <section className="notes">
          <h2>
            Client <em>notes</em>
          </h2>
          <div>
            {[[studio.quote, studio.attribution], ...studio.notes].map(
              ([quote, name]) => (
                <figure key={name}>
                  <blockquote>“{quote}”</blockquote>
                  <figcaption>{name}</figcaption>
                </figure>
              ),
            )}
          </div>
        </section>
        <section className="split" id="FAQ">
          <h2>
            Common <em>questions</em>
          </h2>
          <Details items={faq} />
        </section>
        <Contact />
      </main>
      <footer>
        <div className="directory">
          <div>
            <Logo />
            <p>
              {studio.address}
              <br />
              {studio.hours}
            </p>
          </div>
          <div>
            {studio.nav.map((label) => (
              <a key={label} href={'#' + label}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <a href="#contact">
              Start a project <Arrow />
            </a>
            <a href={'mailto:' + studio.email}>{studio.email}</a>
          </div>
        </div>
        <div className="legal">
          <small>
            © {new Date().getFullYear()} {studio.name} Studio
          </small>
          <a href="#home">
            Back to top <Arrow angle={-90} />
          </a>
        </div>
      </footer>
      <dialog
        aria-labelledby="case"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <article>
          <button
            className="close"
            aria-label="Close project"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          <img
            srcSet={sources(project)}
            sizes="700px"
            src={'/' + project.image + '.webp'}
            alt={project.alt}
          />
          <div>
            <div className="label">
              {project.location} · {project.type} · {project.year}
            </div>
            <h2 id="case">{project.name}</h2>
            <p>{project.brief}</p>
            <a
              className="pill outline"
              href="#contact"
              onClick={() => dialog.current?.close()}
            >
              Start a project <Arrow />
            </a>
          </div>
        </article>
      </dialog>
    </>
  )
}
