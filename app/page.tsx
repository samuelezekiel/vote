const steps = [
  ["01", "come to the faculty", "Voting is today, Friday 18 December 2026, at the Faculty of Computing Science and Engineering. Come out and vote in person."],
  ["02", "bring your ID", "Bring your school ID card. No ID card with you? Your student portal homepage on your phone is also accepted."],
  ["03", "get accredited", "Show your ID, get checked in, and collect your ballot paper. Every registered NACOS member can vote, all levels including Part 5."],
  ["04", "mark it right", "For each office, put one clear tick or check inside the box beside your choice. Keep the mark inside the box, do not tick two boxes for the same office, and do not write your name on the ballot."],
  ["05", "fold and drop it", "Fold your ballot paper and drop it in the ballot box yourself. Voting is by secret ballot, nobody should see how you voted."],
  ["06", "keep it peaceful", "No campaigning at the polling station. Vote, step aside, and let the process run. Results are announced after counting."],
];

const faqs = [
  ["When is voting?", "Today, Friday 18 December 2026, at the faculty. Come early so accreditation does not rush you."],
  ["Who can vote?", "Every registered NACOS OAU member, all levels including Part 5."],
  ["What do I bring?", "Your school ID card, or your student portal homepage open on your phone."],
  ["How do I avoid a void vote?", "One tick or check, inside one box, for each office. Do not mark two boxes for the same office and do not write anything else on the ballot paper."],
  ["Is my vote secret?", "Yes. It is a secret ballot. Mark your paper privately, fold it, and drop it in the box."],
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
        </a>
        <nav>
          <a href="#how">how to vote</a>
          <a href="#faq">questions</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="hero-kicker">&gt; election day</p>
          <h1>come vote<span>.</span></h1>
          <p className="hero-role">NACOS OAU elections are today, Friday 18 December 2026, right at the faculty. Bring your school ID, or your portal homepage on your phone, and exercise your franchise.</p>
          <div className="hero-stats">
            <div><strong>today</strong><small>Friday, 18 December 2026</small></div>
            <div><strong>faculty</strong><small>Faculty of Computing Science and Engineering</small></div>
            <div><strong>ID</strong><small>school ID card or portal homepage</small></div>
          </div>
          <p className="scroll-hint">scroll</p>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i}>come vote <em>{"</>"}</em> bring your ID <em>{"</>"}</em> mark it right <em>{"</>"}</em> </span>
            ))}
          </div>
        </div>

        <section id="how" className="section">
          <p className="label">how to vote right</p>
          <h2>Six simple steps. No void votes.</h2>
          <div className="stack">
            {steps.map(([num, title, body]) => (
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
          <h2>Before you vote.</h2>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}<span>+</span></summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <section className="join">
          <h2>your vote counts.</h2>
          <p>Come to the faculty today, get accredited with your ID, mark one box per office, fold it, and drop it in the box.</p>
        </section>
      </main>

      <footer>
        <p>NACOS OAU elections · Friday, 18 December 2026</p>
        <div className="footer-word" aria-hidden="true">NACOS</div>
      </footer>
    </>
  );
}
