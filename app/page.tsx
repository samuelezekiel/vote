"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const manifesto = [
  ["01", "a NACOS platform that works", "One reliable place for announcements, events and student resources. Fast pages, clear information, fewer broken links. Where dues or results need executive approval, I will push for it openly and publish the status."],
  ["02", "build in public, learn by shipping", "Open project teams for Nacosites. Real repos, real reviews, real deployments. Beginners get tasks they can finish. Experienced builders get ownership."],
  ["03", "skills that get you hired", "Practical sessions on Git, APIs, databases, deployment, portfolios and interviews. Less theory for theory sake. More proof of work."],
  ["04", "support for every level", "Study resources, past questions, course help channels and mentorship pairing across departments and levels, so nobody has to figure faculty out alone."],
  ["05", "a transparent software office", "Publish what we are building, what shipped, and what is next. Students should see progress, not hear promises."],
  ["06", "opportunities, brought closer", "Hackathons, internships, fellowships and community events, tracked in one place with deadlines students can actually meet."],
];

const proof = [
  ["NACOS OAU website", "Backend team lead on the current NACOS OAU website."],
  ["SAMKIEL", "Founder of SAMKIEL Technologies. Studio products include Zox, a WhatsApp AI assistant with 467 users."],
  ["Axile", "Lead Frontend Engineer at Axile, a live event ticketing platform."],
  ["GDG OAU", "Lead community manager. The channel passed 600 members in about four weeks."],
  ["AWS SBG OAU", "Co-Lead of the AWS Student Builder Group at OAU."],
  ["Cowrywise OAU + D3V++", "Former Tech Lead at Cowrywise OAU. Co-founder of D3V++, a developer community at OAU."],
];

const roadmap = [
  ["days 1 to 30", "Audit NACOS software and channels. Fix the urgent issues. Publish the software roadmap and open team applications."],
  ["days 31 to 60", "Ship the first student tools and resource hub. Start build teams and practical skill sessions."],
  ["days 61 to 100", "Launch the opportunities board, mentorship pairing and a public progress report to Nacosites."],
];

const faqs = [
  ["When is the election?", "The date is not announced yet. It is expected in December 2026. This page will update when NACOS announces it."],
  ["Why samkiel?", "I already lead the backend team of the current NACOS OAU website. I am not coming to learn the job. I am coming to ship."],
  ["How do I join the team?", "Send a mail to hello@samkiel.dev with what you build or want to learn. Beginners are welcome."],
];

export default function Home() {
  const [sound, setSound] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const audioRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);

  const whoosh = () => {
    try {
      const ctx = audioRef.current?.ctx ?? new AudioContext();
      ctx.resume();
      const dur = 0.55;
      const buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 1.2;
      filter.frequency.setValueAtTime(400, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(3800, ctx.currentTime + dur * 0.7);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + dur * 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start();
    } catch {}
  };

  const toggleSound = () => {
    if (!audioRef.current) {
      const ctx = new AudioContext();
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 900;
      gain.connect(filter).connect(ctx.destination);
      // soft ambient pad, generated live, no audio file needed
      [196, 246.94, 293.66, 392].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 ? "triangle" : "sine";
        osc.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = 0.05;
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.07 + i * 0.03;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 0.025;
        lfo.connect(lfoGain).connect(g.gain);
        osc.connect(g).connect(gain);
        osc.start();
        lfo.start();
      });
      audioRef.current = { ctx, gain };
    }
    const { ctx, gain } = audioRef.current;
    ctx.resume();
    const next = !sound;
    gain.gain.linearRampToValueAtTime(next ? 0.6 : 0, ctx.currentTime + 1.2);
    setSound(next);
  };

  // soft click on every button and link, Tekcify style
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("button, a")) return;
      const a = audioRef.current;
      if (!a || a.ctx.state !== "running") return;
      const ctx = a.ctx;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(520, ctx.currentTime + 0.07);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  // typing clicks while scrolling through the manifesto, Tekcify style
  useEffect(() => {
    let last = 0;
    let lastY = window.scrollY;
    const click = () => {
      const a = audioRef.current;
      if (!a || a.ctx.state !== "running") return;
      const ctx = a.ctx;
      const dur = 0.03;
      const buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 1800;
      const gain = ctx.createGain();
      gain.gain.value = 0.12;
      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start();
    };
    const onScroll = () => {
      const el = document.getElementById("manifesto");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2;
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      const now = performance.now();
      if (inView && dy > 4 && now - last > 70) {
        last = now;
        click();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // autoplay ambient song: browsers block unmuted autoplay, so keep
  // trying on every interaction until the audio context is running
  useEffect(() => {
    const events = ["pointerdown", "touchstart", "keydown", "scroll", "wheel", "click"] as const;
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, start));
    const start = () => {
      if (!audioRef.current) toggleSound();
      const a = audioRef.current;
      if (a) {
        a.ctx.resume();
        if (a.ctx.state === "running") {
          a.gain.gain.linearRampToValueAtTime(0.6, a.ctx.currentTime + 1.2);
          setSound(true);
          cleanup();
        }
      }
    };
    events.forEach((e) => window.addEventListener(e, start, { passive: true }));
    start();
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // preloader
      gsap.timeline()
        .fromTo(".preloader-mark", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5 })
        .call(whoosh)
        .to(".preloader", { yPercent: -100, duration: 0.7, ease: "power4.inOut" })
        .set(".preloader", { display: "none" });

      if (reduced) return;

      // hero pinned reveal: silhouette to portrait
      gsap.timeline({
        scrollTrigger: { trigger: ".hero", start: "top top", end: "+=140%", scrub: 1, pin: true },
      })
        .to(".hero-anticiwait", { xPercent: -6, opacity: 1, ease: "none" }, 0)
        .to(".hero-silhouette", { opacity: 0, scale: 1.06, ease: "none" }, 0.15)
        .fromTo(".hero-portrait", { opacity: 0, scale: 1.12, filter: "blur(14px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", ease: "none" }, 0.15)
        .fromTo(".hero-role", { y: 60, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.55)
        .fromTo(".hero-stats div", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, ease: "none" }, 0.7);

      // word by word headlines
      gsap.utils.toArray<HTMLElement>(".reveal-words").forEach((el) => {
        const words = el.textContent?.trim().split(/\s+/) || [];
        el.innerHTML = words.map((w) => `<span class="word">${w}</span>`).join(" ");
        gsap.fromTo(el.querySelectorAll(".word"), { opacity: 0.18 }, {
          opacity: 1, stagger: 0.08, ease: "none",
          scrollTrigger: { trigger: el, start: "top 82%", end: "top 38%", scrub: 1 },
        });
      });

      // stacking manifesto cards
      gsap.utils.toArray<HTMLElement>(".stack-card").forEach((card, i, cards) => {
        if (i === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.96, rotate: i % 2 ? 0.6 : -0.6, ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top+=120", scrub: 1 },
        });
      });

      // flip proof cards
      gsap.utils.toArray<HTMLElement>(".flip-card").forEach((card, i) => {
        gsap.fromTo(card, { rotateY: 88, y: 70, opacity: 0 }, {
          rotateY: 0, y: 0, opacity: 1, duration: 0.9, delay: (i % 3) * 0.12, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%" },
        });
      });

      // roadmap progress line
      gsap.fromTo(".road-line-fill", { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: ".roadmap", start: "top 65%", end: "bottom 60%", scrub: 1 },
      });
      gsap.utils.toArray<HTMLElement>(".road-item").forEach((item) => {
        gsap.fromTo(item, { x: 70, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 85%" },
        });
      });

      // scroll progress
      gsap.fromTo(".progress", { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });
    });

    // header hide on scroll down
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      document.body.classList.toggle("header-hidden", y > 140 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // custom cursor, desktop only
    const cursor = document.querySelector<HTMLElement>(".cursor");
    const move = (e: MouseEvent) => {
      if (cursor) gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.35, ease: "power3.out" });
    };
    if (window.matchMedia("(pointer: fine)").matches) window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", move);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <>
      <div className="preloader"><div className="preloader-mark">{"</>"}</div></div>
      <div className="progress" />
      <div className="cursor" aria-hidden="true" />
      <header>
        <a className="brand" href="#top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/oau.svg" alt="Obafemi Awolowo University" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/nacos.svg" alt="Nigeria Association of Computing Students" />
          <span>samkiel</span>
        </a>
        <nav className={menuOpen ? "open" : ""}>
          <a href="#manifesto">manifesto</a>
          <a href="#proof">proof</a>
          <a href="#roadmap">100 days</a>
          <a href="#join">join</a>
        </nav>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open navigation menu" aria-expanded={menuOpen}>☰</button>
        <button className="sound" onClick={toggleSound} aria-pressed={sound} aria-label="Toggle ambient music">
          <span className={sound ? "bars on" : "bars"}><i /><i /><i /><i /></span>
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <p className="hero-kicker">&gt; new build incoming</p>
          <div className="hero-stage">
            <div className="hero-anticiwait" aria-hidden="true">ANTICIWAIT</div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-silhouette" src="/silhouette.svg" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-portrait" src="/samkiel.svg" alt="samkiel, campaign portrait" />
          </div>
          <h1>samkiel<span>.</span></h1>
          <p className="hero-role">for Software Director, NACOS OAU. Software with intention, built by a builder.</p>
          <div className="hero-stats">
            <div><strong>300</strong><small>level, Software Engineering</small></div>
            
          </div>
          <p className="scroll-hint">scroll</p>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i}>software with intention · built by a builder · anticiwait · </span>
            ))}
          </div>
        </div>

        <section id="manifesto" className="section">
          <p className="label">the manifesto</p>
          <h2 className="reveal-words">Six commitments. Built with Nacosites, shipped in public.</h2>
          <div className="stack">
            {manifesto.map(([num, title, body]) => (
              <article className="stack-card" key={num}>
                <span className="stack-num">{num}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="proof" className="section">
          <p className="label">proof of work</p>
          <h2 className="reveal-words">Not coming to learn the job. Coming to ship.</h2>
          <div className="flip-grid">
            {proof.map(([title, body]) => (
              <article className="flip-card" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="roadmap" className="section roadmap">
          <p className="label">first 100 days</p>
          <h2 className="reveal-words">What happens after the vote.</h2>
          <div className="road">
            <div className="road-line"><div className="road-line-fill" /></div>
            {roadmap.map(([title, body]) => (
              <article className="road-item" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section faq">
          <p className="label">questions, answered plainly</p>
          <h2 className="reveal-words">Before you vote.</h2>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}<span>+</span></summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <section id="join" className="join">
          <h2 className="reveal-words">deploy samkiel.</h2>
          <p>Vote samkiel for Software Director, NACOS OAU. Election date to be announced, expected December 2026.</p>
          <div className="cta">
            <a className="btn" href="https://chat.whatsapp.com/JSmn9sLiuRgEnB6mgd0lyi?s=cl&p=i&iam=2">join the WhatsApp group</a>
            <a className="btn ghost" href="mailto:hello@samkiel.dev">hello@samkiel.dev</a>
            <a className="btn ghost" href="https://samkiel.dev">samkiel.dev</a>
          </div>
        </section>
      </main>

      <footer>
        <p>samkiel for Software Director, NACOS OAU · vote.samkiel.dev</p>
        <div className="footer-word" aria-hidden="true">samkiel</div>
      </footer>
    </>
  );
}
