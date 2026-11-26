import { useEffect, useState } from "react";
import Ascii from "./Ascii";
import { me, projects, jobs, tech } from "./data";

function useTyped(text) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(text.length); return; }
    let id;
    const t = setTimeout(() => {
      id = setInterval(() => setN((v) => (v >= text.length ? v : v + 1)), 85);
    }, 700);
    return () => { clearTimeout(t); clearInterval(id); };
  }, [text]);
  return text.slice(0, n);
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="sec">
      <h2><span>/</span> {title}<i /></h2>
      {children}
    </section>
  );
}

function Jobs() {
  const [i, setI] = useState(0);
  const j = jobs[i];
  return (
    <div className="jobs">
      <div className="tabs" role="tablist" aria-label="Roles">
        {jobs.map((x, k) => (
          <button key={x.org} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>
            {x.org}
          </button>
        ))}
      </div>
      <div className="panel" role="tabpanel">
        <h3>{j.role} <span>@ {j.org}</span></h3>
        <p className="when">{j.when}</p>
        <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </div>
  );
}

export default function App() {
  const typed = useTyped(me.hello);
  const [photo, setPhoto] = useState(true);

  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">{me.name}</a>
        <nav className="menu" aria-label="Sections">
          <a href="#work">Work</a><a href="#about">About</a><a href="#experience">Experience</a>
        </nav>
        <nav className="ext" aria-label="Elsewhere">
          <a href={`mailto:${me.email}`}>mail</a>
          <a href={me.github} target="_blank" rel="noopener noreferrer">github</a>
          <a href={me.linkedin} target="_blank" rel="noopener noreferrer">linkedin</a>
        </nav>
      </header>

      <main>
        <section id="top" className="hero">
          <Ascii />
          <div className="intro">
            <h1>{typed}<b className="caret" aria-hidden="true" /></h1>
            <p>{me.bio}</p>
            <a className="btn" href={`mailto:${me.email}`}>Say hi</a>
          </div>
        </section>

        <Section id="work" title="work">
          {projects.map((p) => (
            <article className="row" key={p.name}>
              <h3>{p.name}</h3>
              <div>
                <p>{p.line}</p>
                <p className="stack">{p.stack.join("  /  ")}</p>
              </div>
              <nav className="links" aria-label={`${p.name} links`}>
                {p.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                ))}
              </nav>
            </article>
          ))}
        </Section>

        <Section id="about" title="about me">
          <div className={photo ? "about" : "about solo"}>
            <div>
              <p>I'm a 300-level Mechatronics Engineering student at the University of Nigeria, Nsukka. I run Pecklog, where I build n8n workflows and agentic systems, and I'm a Product &amp; AI Associate at Intera.</p>
              <p>The long game is robotics. Right now that means learning how real systems fail, which is most of what automation work teaches you. Away from the screen, I debate (British Parliamentary).</p>
              <p className="lead">Tools I reach for:</p>
              <ul className="tech">{tech.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            {photo && <img src="/me.jpg" alt="Uju Ndukwu" onError={() => setPhoto(false)} />}
          </div>
        </Section>

        <Section id="experience" title="experience"><Jobs /></Section>
      </main>

      <footer className="foot">
        <p>Open to remote roles and contracts. <a href={`mailto:${me.email}`}>{me.email}</a></p>
        <p>Built and designed by {me.name}.</p>
      </footer>
    </>
  );
}
