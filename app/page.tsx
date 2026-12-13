"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { AUTUMN, CLICK } from "./audio-data";

const manifesto = [
  ["01", "the NACOS Innovation Hub, run properly", "The constitution makes the Software Director head of the Innovation Hub and the Software Committee. Training, mentorship, hackathons, real prototypes. I will run the Hub like a product, with programs you can see and join."],
  ["02", "build in public, learn by shipping", "I learned by building real things, not by watching tutorials alone. Join a team, pick a task, ship it, get reviewed. If you are new, you start small. If you are experienced, you own something real."],
  ["03", "skills that get you hired", "Git, APIs, databases, deployment, portfolios, interviews. The things companies actually ask for. We practise them properly, not just talk about them in a hall."],
  ["04", "support for every level", "Past questions, study resources and people you can actually ask when a course is stressing you. 100 level or final year, nobody should be figuring this faculty out alone."],
  ["05", "a transparent software office", "You will see what we are building, what has shipped and what is still pending. No long stories. If we miss something, we say it and fix it."],
  ["06", "opportunities, brought closer", "Internships, hackathons and fellowships pass people by because nobody saw them in time. I will track them in one place, with deadlines clear enough for you to act on."],
];

const proofLinks: Record<string, string> = {
  "NACOS OAU website": "https://nacos.oauife.edu.ng",
  SAMKIEL: "https://samkiel.tech",
  Axile: "https://axile.ng",
  "GDG OAU": "https://gdgoau.com",
  "AWS SBG OAU": "https://awssbgoau.app",
  "samkiel.dev community": "https://chat.whatsapp.com/IqrTRX851Wu9bbb5X1PbO7",
};
const proof = [
  ["NACOS OAU website", "I lead the backend team behind the current NACOS OAU website. The one you already use."],
  ["SAMKIEL", "My own company, started in 2023. Zox, our WhatsApp AI assistant, came out of the studio."],
  ["Axile", "I build the frontend for a live event ticketing platform. Real users, real deadlines."],
  ["GDG OAU", "Lead Community Manager for GDG OAU. 748 followers on the WhatsApp channel and counting."],
  ["AWS SBG OAU", "Co-leading the AWS student builder community here in OAU."],
  ["samkiel.dev community", "I run a WhatsApp community of 1.7k+ developers on my channel, plus 477 members in the group chat. Tech, hacks, humour, and help when you are stuck."],
  ["Cowrywise OAU + D3V++", "Tech Lead at Cowrywise OAU, ran a 12-week digital skills curriculum. I also co-founded D3V++ for developers in this faculty."],
  ["CDSS, Medical Rehabilitation", "I lead the team building CDSS for the Medical Rehabilitation department, OAU. I am the main builder. Still ongoing."],
  ["CSCON 5.0 + JCI Nigeria", "Built the CSCON 5.0 resources page. First runner-up at the JCI Nigeria hackathon with Voxy."],
];

const roadmap = [
  ["days 1 to 30", "I check everything we have, fix what is urgent, then publish the plan openly. Team applications open in this window too."],
  ["days 31 to 60", "First tools go live. Resource hub, build teams and the first practical sessions start."],
  ["days 61 to 100", "Opportunities board and mentorship pairing go live. Then I publish a plain report of what we did in 100 days."],
];

const faqs = [
  ["When is the election?", "Friday, 18 December 2026. Screening is Wednesday 16 December, manifesto and debate Thursday 17 December. Vote samkiel for Software Director."],
  ["Who can vote?", "Every registered NACOS member, all levels including Part 5. Bring your school ID on Friday, 18 December 2026. Secret ballot, simple majority wins."],
  ["Why samkiel?", "Because I already do this work here. I lead the backend team of our current website. I am not coming to learn the job. I am coming to ship."],
  ["How do I join the team?", "Join the WhatsApp group below, or mail hello@samkiel.dev and tell me what you build or want to learn. Beginners are welcome, seriously."],
];

export default function Home() {
  const [sound, setSound] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [joinBarOpen, setJoinBarOpen] = useState(true);
  const audioRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const musicRef = useRef<HTMLAudioElement | null>(null);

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
    if (!musicRef.current) {
      const music = new Audio(AUTUMN);
      music.loop = true;
      music.volume = 0.55;
      musicRef.current = music;
    }
    if (!audioRef.current) {
      const ctx = new AudioContext();
      const gain = ctx.createGain();
      gain.connect(ctx.destination);
      audioRef.current = { ctx, gain };
    }
    audioRef.current.ctx.resume();
    const music = musicRef.current;
    music.muted = false;
    if (music.paused) {
      music.play().then(() => setSound(true)).catch(() => setSound(false));
    } else {
      music.pause();
      setSound(false);
    }
  };

  // Tekcify click sound on every button and link
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("button, a")) return;
      const click = new Audio(CLICK);
      click.volume = 0.7;
      click.play().catch(() => {});
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  // typing clicks while scrolling through the manifesto, Tekcify style
  useEffect(() => {
    let last = 0;
    let lastY = window.scrollY;
    const click = () => {
      if (!musicRef.current || musicRef.current.paused) return;
      const tick = new Audio(CLICK);
      tick.volume = 0.18;
      tick.play().catch(() => {});
      return;
    };
    const onScroll = () => {
      const el = document.getElementById("manifesto");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2;
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      const now = performance.now();
      if (inView && dy > 16 && now - last > 190) {
        last = now;
        click();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // autoplay: start muted on load (allowed everywhere), unmute and
  // resume on the first gesture. Mobile needs touchend or pointerup.
  useEffect(() => {
    if (!musicRef.current) {
      const music = new Audio(AUTUMN);
      music.loop = true;
      music.volume = 0.55;
      music.muted = true;
      musicRef.current = music;
      music.play().catch(() => {});
    }
    const events = ["pointerdown", "pointerup", "touchstart", "touchend", "keydown", "wheel", "click"] as const;
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, start));
    const start = () => {
      const music = musicRef.current;
      if (!music) return;
      music.muted = false;
      if (music.paused) music.play().then(() => setSound(true)).catch(() => {});
      else setSound(true);
      if (!audioRef.current) {
        const ctx = new AudioContext();
        const gain = ctx.createGain();
        gain.connect(ctx.destination);
        audioRef.current = { ctx, gain };
      }
      audioRef.current.ctx.resume();
      cleanup();
    };
    events.forEach((e) => window.addEventListener(e, start, { passive: true }));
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
                .to(".hero-silhouette, .hero-code", { opacity: 0, scale: 1.06, ease: "none" }, 0.15)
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
      document.body.classList.toggle("header-compact", y > 90);
      const fold = Math.min(1, Math.max(0, (y - 60) / 240));
      document.documentElement.style.setProperty("--fold", String(fold));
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
      <header className={menuOpen ? "menu-open" : ""}>
        <a className="brand" href="#top" aria-label="samkiel, Obafemi Awolowo University, Nigeria Association of Computing Students">
          <span className="brand-logos">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/oau-logo.svg" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/nacos-logo.svg" alt="" />
          </span>
          <span className="brand-names"><strong>OBAFEMI AWOLOWO UNIVERSITY</strong><small>NIGERIA ASSOCIATION OF COMPUTING STUDENTS</small></span><span className="brand-samkiel">samkiel</span>
        </a>
        <nav className={menuOpen ? "open" : ""} onClick={() => setMenuOpen(false)}>
          <a href="#manifesto">manifesto</a>
          <a href="#proof">proof</a>
          <a href="#roadmap">100 days</a>
          <a href="#join">join</a>
        </nav>
        <a className="wa-icon" href="https://chat.whatsapp.com/BP6DWxAN9TGDqnXeLGRpGH" target="_blank" rel="noreferrer" aria-label="Join the WhatsApp group">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z"/></svg>
        </a>
        <button className="sound" onClick={toggleSound} aria-pressed={sound} aria-label="Toggle ambient music">
          <span className={sound ? "bars on" : "bars"}><i /><i /><i /><i /></span>
        </button>
        <button className={menuOpen ? "menu-btn open" : "menu-btn"} onClick={() => setMenuOpen(!menuOpen)} aria-label="Open navigation menu" aria-expanded={menuOpen}><span className="lines"><i /><i /></span></button>
      </header>

      <main id="top">
        <section className="hero">
          <p className="hero-kicker">&gt; new build incoming</p>
          <div className="hero-stage">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-silhouette" src="/silhouette.svg" alt="" />
            <pre className="hero-code" aria-hidden="true">{"const samkiel = builder();\nwhile (true) { build(); }\n// for every Nacosite\ndeploy(18.12.2026);"}</pre>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-portrait" src="/samkiel-cutout.svg" alt="samkiel, campaign portrait" />
          </div>
          <h1>samkiel<span>.</span></h1>
          <p className="hero-role">for Software Director, NACOS OAU. I build software for this faculty already. Now I want to do it properly, for everybody.</p>
          <div className="hero-cta">
            <a className="btn" href="https://chat.whatsapp.com/BP6DWxAN9TGDqnXeLGRpGH" target="_blank" rel="noreferrer">join the WhatsApp group</a>
            <a className="btn ghost" href="#manifesto">read the manifesto</a>
          </div>
          <div className="hero-stats">
            <div><strong>300</strong><small>level, Software Engineering</small></div>
            <div><strong>1.7k+</strong><small>developers in my WhatsApp community</small></div>
            
          </div>
          <p className="scroll-hint">scroll</p>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i}>vote samkiel <em>{"</>"}</em> join the GC <em>{"</>"}</em> for every Nacosite <em>{"</>"}</em> </span>
            ))}
          </div>
        </div>

        <section id="manifesto" className="section">
          <p className="label">the manifesto</p>
          <h2 className="reveal-words">Six things I am promising you. No long talk.</h2>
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
          <h2 className="reveal-words">I am not coming to learn the job. I am coming to ship.</h2>
          <div className="flip-grid">
            {proof.map(([title, body]) => (
              <article className="flip-card" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
                {proofLinks[title] && (
                  <a className="live-btn" href={proofLinks[title]} target="_blank" rel="noreferrer">see live site ↗</a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="roadmap" className="section roadmap">
          <p className="label">first 100 days</p>
          <h2 className="reveal-words">If you vote me in, here is my first 100 days.</h2>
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
          <p>Vote samkiel for Software Director, NACOS OAU. Election day is Friday, 18 December 2026. Join the group so you do not miss anything.</p>
          <div className="cta">
            <a className="btn" href="https://chat.whatsapp.com/BP6DWxAN9TGDqnXeLGRpGH">join the WhatsApp group</a>
            <a className="btn ghost" href="mailto:hello@samkiel.dev">hello@samkiel.dev</a>
            <a className="btn ghost" href="https://samkiel.dev">samkiel.dev</a>
          </div>
        </section>
      </main>

      {joinBarOpen && (
        <div className="sticky-join">
          <a href="https://chat.whatsapp.com/BP6DWxAN9TGDqnXeLGRpGH" target="_blank" rel="noreferrer"><span>join the campaign GC</span><strong>join</strong></a>
          <button className="sticky-join-x" onClick={() => setJoinBarOpen(false)} aria-label="Dismiss join bar">×</button>
        </div>
      )}
      <footer>
        <p>samkiel for Software Director, NACOS OAU · vote.samkiel.dev</p>
        <div className="footer-word" aria-hidden="true">samkiel</div>
      </footer>
    </>
  );
}
