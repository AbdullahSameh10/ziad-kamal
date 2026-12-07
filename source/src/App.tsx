type NavItem = { label: string; href: string };
type Cta = { label: string; href: string; variant: "solid" | "ghost" };
type Stat = { value: string; suffix?: string; label: string };
type WorkRow = { year: string; name: string; role: string; metric: string };
type Step = { index: string; title: string; body: string };

const NAV: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" }
];

const CTAS: Cta[] = [
  { label: "See selected work \u2192", href: "#work", variant: "solid" },
  { label: "Read the approach", href: "#approach", variant: "ghost" }
];

const STATS: Stat[] = [
  { value: "9", suffix: "yrs", label: "Shipping interfaces" },
  { value: "42", label: "Products launched" },
  { value: "99", suffix: "/100", label: "Median Lighthouse" },
  { value: "3", label: "Continents served" }
];

const WORK: WorkRow[] = [
  { year: "2026", name: "Halden Banking", role: "Design system + app shell", metric: "142 components" },
  { year: "2025", name: "Northwind Freight", role: "Live operations console", metric: "LCP 0.8s" },
  { year: "2025", name: "Mira Health", role: "Patient portal rebuild", metric: "+38% activation" },
  { year: "2024", name: "Atlas Learning", role: "Course player + editor", metric: "60fps motion" },
  { year: "2024", name: "Pylon Analytics", role: "Charting library", metric: "11kb gzipped" }
];

const STEPS: Step[] = [
  {
    index: "01",
    title: "Interface first",
    body: "I design in the browser, not in a picture of one. Every state, every breakpoint, every empty case is built before the design is signed off."
  },
  {
    index: "02",
    title: "Motion with a job",
    body: "Movement earns its place or it goes. Transitions explain hierarchy, confirm actions, and never stand between a person and the thing they came to do."
  },
  {
    index: "03",
    title: "Ship the seams",
    body: "Types, tokens, tests, docs. The work a team inherits matters as much as the screen it ships, so the seams are finished, not hidden."
  }
];

const WORDS: string[] = [
  "React",
  "TypeScript",
  "Design systems",
  "Motion",
  "Accessibility",
  "Performance",
  "Next.js",
  "Figma"
];

function Nav(): JSX.Element {
  return (
    <header className="nav">
      <a className="mark" href="#top" aria-label="Ziad Kamal">
        ZK
      </a>
      <div className="navname mono">
        Ziad Kamal<span className="dotsep">/</span>Design engineer
      </div>
      <nav className="navlinks">
        {NAV.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="avail mono" href="#contact">
        <s />
        Open &middot; Q1 2027
      </a>
    </header>
  );
}

function Aperture(): JSX.Element {
  const blades = Array.from({ length: 14 }, (_, i) => i);
  const ticks = Array.from({ length: 72 }, (_, i) => i);
  return (
    <svg viewBox="0 0 640 640" role="img" aria-label="Aperture mark built from fourteen metal blades">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#0fd88b" stopOpacity="0.26" />
          <stop offset="0.5" stopColor="#0fd88b" stopOpacity="0.07" />
          <stop offset="1" stopColor="#0fd88b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#050f0b" />
          <stop offset="0.28" stopColor="#0a2419" />
          <stop offset="0.46" stopColor="#12503a" />
          <stop offset="0.56" stopColor="#e6fff2" />
          <stop offset="0.62" stopColor="#2f9a70" />
          <stop offset="0.8" stopColor="#0b2b1f" />
          <stop offset="1" stopColor="#04100b" />
        </linearGradient>
        <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eafff6" stopOpacity="0.9" />
          <stop offset="0.3" stopColor="#8ff0c4" stopOpacity="0.16" />
          <stop offset="0.62" stopColor="#4fe3ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.08" />
        </linearGradient>
        <radialGradient id="core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f8ffe6" />
          <stop offset="0.42" stopColor="#d8ff6a" />
          <stop offset="0.78" stopColor="#9bf23f" stopOpacity="0.5" />
          <stop offset="1" stopColor="#9bf23f" stopOpacity="0" />
        </radialGradient>
        <filter id="fine">
          <feGaussianBlur stdDeviation="1.8" />
        </filter>
      </defs>

      <circle cx="320" cy="320" r="300" fill="url(#glow)" />

      <g stroke="rgba(233,243,237,.22)" strokeWidth="1">
        {ticks.map((i) => {
          const long = i % 6 === 0;
          return (
            <line
              key={i}
              x1="320"
              y1={long ? 14 : 20}
              x2="320"
              y2={long ? 42 : 33}
              transform={`rotate(${(i * 360) / 72} 320 320)`}
            />
          );
        })}
      </g>

      <circle cx="320" cy="320" r="252" fill="none" stroke="url(#ring)" strokeWidth="1.3" />
      <circle cx="320" cy="320" r="240" fill="none" stroke="rgba(233,243,237,.09)" strokeWidth="1" />

      <g transform="translate(320 320)">
        {blades.map((i) => (
          <g key={i} transform={`rotate(${(i * 360) / 14})`}>
            <path
              d="M0,-234 C 58,-226 108,-160 116,-84 L 46,-44 C 38,-124 16,-196 0,-234 Z"
              fill="url(#blade)"
              stroke="#020a07"
              strokeWidth="1.4"
            />
            <path
              d="M6,-228 C 56,-218 100,-158 108,-88"
              fill="none"
              stroke="#d8fff0"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
          </g>
        ))}
      </g>

      <circle cx="320" cy="320" r="72" fill="url(#core)" />
      <circle cx="320" cy="320" r="34" fill="#f4ffdb" />
      <circle cx="320" cy="320" r="34" fill="none" stroke="#eafff6" strokeOpacity="0.7" strokeWidth="1.2" filter="url(#fine)" />

      <path
        d="M124,204 A246,246 0 0 1 446,136"
        fill="none"
        stroke="#eafff6"
        strokeOpacity="0.6"
        strokeWidth="2"
        filter="url(#fine)"
      />

      <circle cx="320" cy="68" r="4" fill="#c9ff4d" />
      <circle cx="544" cy="404" r="3" fill="#4fe3ff" opacity="0.85" />
      <circle cx="96" cy="452" r="3" fill="#8ff0c4" opacity="0.8" />
    </svg>
  );
}

function Hero(): JSX.Element {
  return (
    <section className="hero">
      <div>
        <div className="eyebrow">
          Design engineer <b>&middot; Cairo &middot; since 2017</b>
        </div>
        <h1>
          I build
          <br />
          interfaces
          <br />
          that <em>move.</em>
        </h1>
        <p className="lede">
          Nine years turning dense product requirements into fast, tactile front-ends.{" "}
          <b>React, TypeScript, and motion that earns its keep</b> &mdash; shipped with the types, tokens and tests a
          team can actually inherit.
        </p>
        <div className="ctas">
          {CTAS.map((cta) => (
            <a key={cta.label} className={`pill ${cta.variant}`} href={cta.href}>
              {cta.label}
            </a>
          ))}
        </div>
      </div>
      <div className="obj">
        <div className="halo" aria-hidden="true" />
        <Aperture />
        <div className="reflect" aria-hidden="true">
          <Aperture />
        </div>
        <div className="chip ch1">
          <s />
          14 blades &middot; pure SVG
        </div>
        <div className="chip ch2">
          <s />
          0 images loaded
        </div>
        <div className="chip ch3">
          <s />
          60 fps &middot; reduced-motion safe
        </div>
      </div>
    </section>
  );
}

function Strip(): JSX.Element {
  return (
    <div className="strip">
      {STATS.map((stat) => (
        <div className="stat" key={stat.label}>
          <b>
            {stat.value}
            {stat.suffix ? <i>{stat.suffix}</i> : null}
          </b>
          <span>{stat.label}</span>
        </div>
      ))}
      <div className="hint mono">Scroll &darr; selected work</div>
    </div>
  );
}

function Marquee({ words }: { words: string[] }): JSX.Element {
  const loop = [...words, ...words];
  return (
    <div className="marq">
      <div className="track">
        {loop.map((word, index) => (
          <span key={`${word}-${index}`}>{word}</span>
        ))}
      </div>
    </div>
  );
}

function WorkIndex({ rows }: { rows: WorkRow[] }): JSX.Element {
  return (
    <section className="sec dark" id="work">
      <div className="sechead">
        <h2>
          Selected <em>work</em>
        </h2>
        <div className="idx mono">2019 &mdash; 2026 &middot; {rows.length} of 42</div>
      </div>
      <div className="rows">
        {rows.map((row) => (
          <a className="row" key={row.name} href="#contact">
            <span className="yr">{row.year}</span>
            <span className="nm">{row.name}</span>
            <span className="rl">{row.role}</span>
            <span className="mt">{row.metric}</span>
            <span className="ar">&rarr;</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Approach({ steps }: { steps: Step[] }): JSX.Element {
  return (
    <section className="sec" id="approach">
      <div className="sechead">
        <h2>
          How the work <em>gets made</em>
        </h2>
        <div className="idx mono">Three rules, kept</div>
      </div>
      <div className="cols">
        {steps.map((step) => (
          <div className="col" key={step.index}>
            <div className="n">{step.index}</div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact(): JSX.Element {
  return (
    <section className="contact" id="contact">
      <div className="eyebrow">
        Open for Q1 2027 <b>&middot; two slots</b>
      </div>
      <h2>
        Have an interface that needs
        <br />
        to feel <em>alive?</em>
      </h2>
      <a className="mail" href="#contact">
        ziad@ziadkamal.dev &nbsp;&rarr;
      </a>
    </section>
  );
}

function Foot(): JSX.Element {
  return (
    <footer className="foot">
      <span className="mono">&copy; 2026 Ziad Kamal</span>
      <span className="mono">Cairo &middot; remote</span>
      <div className="r mono">
        <a href="#work">Work</a>
        <a href="#approach">Approach</a>
        <a href="#contact">Contact</a>
      </div>
    </footer>
  );
}

export default function App(): JSX.Element {
  return (
    <div id="top">
      <div className="stage">
        <div className="grid" />
        <div className="bloom b1" />
        <div className="bloom b2" />
        <div className="bloom b3" />
        <div className="vign" />
        <Nav />
        <Hero />
        <Strip />
        <Marquee words={WORDS} />
      </div>
      <WorkIndex rows={WORK} />
      <Approach steps={STEPS} />
      <Contact />
      <Foot />
    </div>
  );
}
