const commitments = [
  ["01", "revive the Innovation Hub", "The Hub becomes a practical place to build, not a name in the constitution. Training, mentorships, hackathons and real projects, run openly with the Software Committee."],
  ["02", "a NACOS platform that works", "The NACOS website and digital notice board should be reliable, useful and kept up to date, so students can find information without stress."],
  ["03", "build in public, learn by shipping", "Students will learn by building real things and showing their work, including a NACOS blog where students write about what they are learning and building."],
  ["04", "skills that get students hired", "Workshops and mentorship focused on practical software, AI and cybersecurity skills, portfolios and opportunities with clear deadlines brought closer to students."],
  ["05", "support every level", "From 100 level finding their feet to final year students preparing for life after school, the software office should be open and useful to every NACOSite."],
  ["06", "an open software office", "Plans, progress and decisions shared plainly. Collaboration is welcome, and anything that binds the Association goes through the proper constitutional process."],
];

const faqs = [
  ["What was the result?", "Samuel Ezekiel (samkiel) won the Software Director election with 473 votes to 357, a margin of 116 votes, in the NACOS OAU election held on Friday, 18 December 2026."],
  ["What happens next?", "Swearing-in follows the constitutional process. The exact date will be announced by the Electoral Commission, so watch official NACOS channels."],
  ["What is the first priority?", "Reviving the Innovation Hub and making the NACOS platform work, with the Software Committee, as promised in the manifesto."],
  ["How can I get involved?", "Watch official NACOS channels for Hub programmes, workshops and calls to join working groups. Builders at every level are welcome."],
];

export default function Home() {
  return (
    <>
      <header>
        <a className="brand" href="#top" aria-label="Obafemi Awolowo University, Nigeria Association of Computing Students">
          <span className="brand-logos">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/oau-logo.svg" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/nacos-logo.svg" alt="" />
          </span>
          <span className="brand-names"><strong>OBAFEMI AWOLOWO UNIVERSITY</strong><small>NIGERIA ASSOCIATION OF COMPUTING STUDENTS</small></span>
          <span className="brand-samkiel">samkiel</span>
        </a>
        <nav>
          <a href="#result">result</a>
          <a href="#next">what next</a>
          <a href="#faq">questions</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="hero-kicker">&gt; deployed</p>
          <h1>thank you<span>.</span></h1>
          <p className="hero-role">NACOSites, you voted, and Samuel Ezekiel (samkiel) is your Software Director-elect. 473 votes to 357. This win belongs to everyone who believed we can build a NACOS that works.</p>
          <div className="hero-stats">
            <div><strong>473</strong><small>votes for samkiel</small></div>
            <div><strong>116</strong><small>vote margin</small></div>
            <div><strong>elect</strong><small>Software Director-elect, NACOS OAU</small></div>
          </div>
          <p className="scroll-hint">scroll</p>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i}>thank you, NACOSites <em>{"</>"}</em> software director-elect <em>{"</>"}</em> now we build <em>{"</>"}</em> </span>
            ))}
          </div>
        </div>

        <section id="result" className="section">
          <p className="label">the result</p>
          <h2>473 to 357. Deployed to production.</h2>
          <div className="stack">
            <article className="stack-card">
              <span className="stack-num">473</span>
              <h3>Samuel Ezekiel (samkiel), elected</h3>
              <p>Software Director, NACOS OAU, elected on Friday, 18 December 2026. Thank you to everyone who came out, voted, shared, prayed, campaigned and believed.</p>
            </article>
            <article className="stack-card">
              <span className="stack-num">116</span>
              <h3>A clear margin, a clear mandate</h3>
              <p>The work now is delivery: revive the Innovation Hub, make the NACOS platform work, and help students build skills and products that matter.</p>
            </article>
          </div>
        </section>

        <section id="next" className="section">
          <p className="label">what next</p>
          <h2>The manifesto becomes the work plan.</h2>
          <div className="stack">
            {commitments.map(([num, title, body]) => (
              <article className="stack-card" key={num}>
                <span className="stack-num">{num}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="section faq">
          <p className="label">questions, answered plainly</p>
          <h2>After the win.</h2>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}<span>+</span></summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <section className="join">
          <h2>now we build.</h2>
          <p>Thank you, NACOSites. The campaign is over, the work starts now. Builder mode stays on.</p>
        </section>
      </main>

      <footer>
        <p>Samuel Ezekiel (samkiel) · Software Director-elect, NACOS OAU</p>
        <p className="fine">Elected Friday, 18 December 2026 · 473 votes to 357</p>
        <div className="footer-word" aria-hidden="true">samkiel</div>
      </footer>
    </>
  );
}
