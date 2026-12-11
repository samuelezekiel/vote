const manifesto = [
  {
    title: "01. a NACOS platform that works",
    body: "Keep improving the NACOS OAU website and student tools. Fast pages, clear information, fewer broken links, one place for events, dues, results and announcements.",
  },
  {
    title: "02. build in public, learn by shipping",
    body: "Open project teams for Nacosites. Real repos, real reviews, real deployments. Beginners get tasks they can finish. Experienced builders get ownership.",
  },
  {
    title: "03. skills that get you hired",
    body: "Practical sessions on Git, APIs, databases, deployment, portfolios and interviews. Less theory for theory sake. More proof of work.",
  },
  {
    title: "04. support for every level",
    body: "Study resources, past questions, course help channels and mentorship pairing across departments and levels, so nobody has to figure faculty out alone.",
  },
  {
    title: "05. transparent software office",
    body: "Publish what we are building, what shipped, and what is next. Students should see progress, not hear promises.",
  },
  {
    title: "06. opportunities, brought closer",
    body: "Hackathons, internships, fellowships and community events, tracked in one place with deadlines students can actually meet.",
  },
];

const proof = [
  {
    title: "NACOS OAU website",
    body: "Backend team lead on the current NACOS OAU website.",
  },
  {
    title: "SAMKIEL",
    body: "Founder of SAMKIEL Technologies. Studio products include Zox, a WhatsApp AI assistant with 467 users.",
  },
  {
    title: "Axile",
    body: "Lead Frontend Engineer at Axile, a live event ticketing platform.",
  },
  {
    title: "GDG OAU",
    body: "Lead community manager. The channel passed 600 members in about four weeks.",
  },
  {
    title: "AWS SBG OAU",
    body: "Co-Lead of the AWS Student Builder Group at OAU.",
  },
  {
    title: "Cowrywise OAU + D3V++",
    body: "Former Tech Lead at Cowrywise OAU. Co-founder of D3V++, a developer community at OAU.",
  },
];

const roadmap = [
  {
    title: "days 1 to 30",
    body: "Audit NACOS software and channels. Fix the urgent issues. Publish the software roadmap and open team applications.",
  },
  {
    title: "days 31 to 60",
    body: "Ship the first student tools and resource hub. Start build teams and practical skill sessions.",
  },
  {
    title: "days 61 to 100",
    body: "Launch the opportunities board, mentorship pairing and a public progress report to Nacosites.",
  },
];

export default function Home() {
  return (
    <>
      <header>
        <a className="brand" href="#top">
          {"</>"} samkiel
        </a>
        <nav>
          <a href="#manifesto">manifesto</a>
          <a href="#proof">proof</a>
          <a href="#roadmap">roadmap</a>
          <a href="#join">join</a>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <div>
            <p className="pill">NACOS OAU · Faculty of Computing · OAU</p>
            <h1>
              samkiel
              <br />
              <span>for Software Director</span>
            </h1>
            <p className="slogan">software with intention.</p>
            <p className="lead">
              300 level Software Engineering. I lead the backend team of the
              current NACOS OAU website. I am not coming to learn the job. I
              am coming to ship.
            </p>
            <div className="cta">
              <a className="btn" href="#manifesto">
                read the manifesto
              </a>
              <a className="btn ghost" href="#join">
                join the team
              </a>
            </div>
            <p className="note">
              Election date to be announced. Expected December 2026.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/samkiel.svg" alt="samkiel, campaign portrait" />
        </section>

        <section id="manifesto">
          <h2>the manifesto</h2>
          <p className="sub">Draft pillars. Final wording with samkiel.</p>
          <div className="grid">
            {manifesto.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="proof">
          <h2>proof of work</h2>
          <div className="grid">
            {proof.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="roadmap">
          <h2>first 100 days</h2>
          <div className="grid three">
            {roadmap.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="join" className="join">
          <h2>build with samkiel</h2>
          <p>Vote samkiel for Software Director, NACOS OAU.</p>
          <div className="cta center">
            <a className="btn" href="mailto:hello@samkiel.dev">
              hello@samkiel.dev
            </a>
            <a className="btn ghost" href="https://samkiel.dev">
              samkiel.dev
            </a>
          </div>
        </section>
      </main>
      <footer>
        <p>samkiel for Software Director, NACOS OAU · vote.samkiel.dev</p>
        <p className="fine">
          Campaign website. Not an official NACOS or OAU page.
        </p>
      </footer>
    </>
  );
}
