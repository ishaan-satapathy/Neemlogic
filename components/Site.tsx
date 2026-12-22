"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useEffect, useId, useRef } from "react";
import { activeGreen, approach, services, whatWeDo, workCta } from "../content/extra";
import { ares, build, contact, gap, hero, ninety, operate, processes, site, start, work } from "../content/site";
import ContactForm from "./ContactForm";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const img = {
  rails: "/img/monochrome_sync_metaphor.webp",
  board: "/img/advisory_glass_board.webp",
  table: "/img/side_by_side_table.webp",
  tower: "/img/architectural_glass_monolith.webp",
  boardBw: "/img/advisory_glass_board-bw.webp",
  tableBw: "/img/side_by_side_table-bw.webp",
};
const serviceImgs = [img.board, img.tower, img.rails, img.table];
const caseImgs = [img.boardBw, img.tableBw];
const STRIPS = 8;
/* How late each strip starts, so their edges step like the recording (0 = first). */
const STRIP_LAG = [0.12, 0.05, 0.09, 0, 0.07, 0.03, 0.1, 0.02];
const IMG_W = 1344;
const IMG_H = 756;

/* The three strokes of the logo, drawn in the display font's own units (cap height 700, N width 546,
   stems 90) so the mark sits on the baseline like a letter: [centre x, centre y, length, angle]. */
type Stroke = [number, number, number, number];
const SHAPES: Record<"n" | "star", Stroke[]> = {
  n: [
    [45, 350, 700, 90],
    [273, 350, 951, 57.38],
    [501, 350, 700, 90],
  ],
  star: [
    [273, 350, 700, 90],
    [273, 350, 700, 30],
    [273, 350, 700, 150],
  ],
};
const ends = ([cx, cy, len, deg]: Stroke) => {
  const a = (deg * Math.PI) / 180;
  const dx = (Math.cos(a) * len) / 2;
  const dy = (Math.sin(a) * len) / 2;
  return { x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy };
};
const drawLines = (lines: SVGLineElement[], state: Stroke[]) =>
  lines.forEach((l, i) => {
    const e = ends(state[i]);
    l.setAttribute("x1", String(e.x1));
    l.setAttribute("y1", String(e.y1));
    l.setAttribute("x2", String(e.x2));
    l.setAttribute("y2", String(e.y2));
  });

/** NeemLogic mark: three strokes that rest as an N and spin into a star. The clip cuts the diagonal
 *  flat at the cap line and the baseline, so the joins stay clean like the letter in the font. */
function Morph({ className }: { className: string }) {
  const clip = `nl${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg className={`morph ${className}`} viewBox="0 0 546 700" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <rect x="-400" y="0" width="1346" height="700" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {SHAPES.n.map((s, i) => (
          <line key={i} {...ends(s)} strokeWidth={i === 1 ? 84 : 90} />
        ))}
      </g>
    </svg>
  );
}

const navLinks = [
  ["What we do", "#services"],
  ["Principles", "#principles"],
  ["First 90 days", "#ninety"],
  ["Our work", "#work"],
  ["ARES", "#ares"],
  ["Questions", "#faq"],
];
const principles = gap.tiles.slice(2);
const results = work.projects.flatMap((p) => p.figures.map(([n, t]) => ({ n, t, client: p.client, kind: p.kind })));

const words = (text: string) =>
  text.split(" ").map((w, i) => (
    <span className="w" key={i}>
      {w}{" "}
    </span>
  ));

function Corner() {
  return (
    <svg className="corner" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M1 1.5h7.5V10" />
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href");
      if (!id) return;
      const el = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      e.preventDefault();
      lenis.scrollTo(el ?? 0, { duration: 1.6 });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const nav = q(".nav")[0] as HTMLElement;


      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 901px)" }, (ctx) => {
        const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;

        /* Logo: rests as an N, spins into a star while the page moves. */
        const navLines = q(".nav .morph line") as unknown as SVGLineElement[];
        const state = SHAPES.n.map((s) => [...s]) as Stroke[];
        const draw = () => drawLines(navLines, state);
        let shape: keyof typeof SHAPES = "n";
        const morphTo = (to: keyof typeof SHAPES) => {
          if (shape === to) return;
          shape = to;
          SHAPES[to].forEach((target, i) =>
            gsap.to(state[i], { 0: target[0], 1: target[1], 2: target[2], 3: target[3], duration: 0.7, ease: "expo.out", onUpdate: draw, overwrite: true }),
          );
        };
        const settle = gsap.delayedCall(0.22, () => morphTo("n")).pause();
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (Math.abs(self.getVelocity()) > 40) morphTo("star");
            settle.restart(true);
          },
        });

        /* Hero entrance. */
        const heroTitle = SplitText.create(q(".hero__title"), { type: "lines", mask: "lines" });
        gsap
          .timeline({ defaults: { ease: "expo.out", duration: 1.3 } })
          .from(heroTitle.lines, { yPercent: 105, stagger: 0.1 }, 0.15)
          .from(q(".hero__box"), { clipPath: "inset(0% 0% 100% 0%)", duration: 1.5, ease: "expo.inOut" }, 0)
          .from(q(".hero__foot > *, .hero__aim"), { y: 24, opacity: 0, stagger: 0.08 }, 0.6);

        /* Hero scroll: the photo breaks into strips that open to full screen, then the caption reads in. */
        if (wide) {
          const media = q(".hero__media")[0] as HTMLElement;
          const box = q(".hero__box")[0] as HTMLElement;
          const strips = q(".strip") as HTMLElement[];
          media.classList.add("is-live");
          gsap.set(media, { autoAlpha: 0 });
          /* As in the recording: the box itself becomes the strips (it hides the moment they take over),
             the strips stay side by side while the group opens to full screen, and each strip runs a
             little behind or ahead, so its edges step and its slice of the photo sits off from its
             neighbours until they all line up as one picture. */
          const ease = gsap.parseEase("power2.inOut");
          const clamp = gsap.utils.clamp(0, 1);
          const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
          const o = { t: 0 };
          let m = { W: 0, H: 0, bx: 0, by: 0, bw: 0, bh: 0 };
          const render = () => {
            const { W, H, bx, by, bw, bh } = m;
            const pg = ease(o.t);
            const gl = lerp(bx, 0, pg);
            const gw = lerp(bw, W, pg);
            strips.forEach((strip, i) => {
              const p = ease(clamp((o.t - STRIP_LAG[i]) / 0.88));
              const left = gl + (i * gw) / STRIPS;
              const right = gl + ((i + 1) * gw) / STRIPS;
              const top = lerp(by, 0, p);
              const bottom = lerp(by + bh, H, p);
              strip.style.clipPath = `inset(${top}px ${W - right}px ${H - bottom}px ${left}px)`;
              /* The photo covers this strip's own stage of the box-to-screen rectangle (and always the strip). */
              const rl = Math.min(lerp(bx, 0, p), left);
              const rr = Math.max(lerp(bx + bw, W, p), right);
              const s = Math.max((rr - rl) / IMG_W, (bottom - top) / IMG_H);
              const cx = (rl + rr) / 2;
              const cy = (top + bottom) / 2;
              (strip.firstElementChild as HTMLElement).style.transform =
                `translate(${cx - (IMG_W * s) / 2}px, ${cy - (IMG_H * s) / 2}px) scale(${s})`;
            });
          };
          const measure = () => {
            const r = media.getBoundingClientRect();
            const b = box.getBoundingClientRect();
            m = { W: r.width, H: r.height, bx: b.left - r.left, by: b.top - r.top, bw: b.width, bh: b.height };
            render();
          };
          measure();
          const tl = gsap.timeline({
            scrollTrigger: { trigger: q(".hero")[0], start: "top top", end: "+=160%", pin: true, scrub: 0.8, onRefresh: measure },
          });
          tl.set(media, { autoAlpha: 1 }, 0.01).set(box, { autoAlpha: 0 }, 0.01);
          tl.to(o, { t: 1, duration: 0.72, ease: "none", onUpdate: render }, 0.02);
          tl.to(q(".hero__cap"), { opacity: 1, duration: 0.1 }, 0.75).fromTo(
            q(".hero__cap .w"),
            { opacity: 0.12 },
            { opacity: 1, stagger: 0.04, duration: 0.2, ease: "none" },
            0.78,
          );
        }

        /* Section headings rise line by line. */
        q("[data-split]").forEach((el) =>
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 105,
                duration: 1.1,
                ease: "expo.out",
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
          }),
        );

        /* Counters. */
        q("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const o = { v: 0 };
          el.textContent = `0${suffix}`;
          gsap.to(o, {
            v: end,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => (el.textContent = `${Math.round(o.v)}${suffix}`),
          });
        });
        gsap.from(q(".fig__rule"), {
          scaleX: 0,
          duration: 1.3,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: q(".figs")[0], start: "top 88%", once: true },
        });

        /* About photo drifts inside its frame. */
        gsap.fromTo(q(".about__img img"), { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1.15, ease: "none", scrollTrigger: { trigger: q(".about__img")[0], scrub: true } });

        /* Principles: the green panel widens from the left, then pins while six lines fall into step. */
        gsap.fromTo(
          q(".hold__bg"),
          { clipPath: "inset(0% 47% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: q(".hold")[0], start: "top 80%", end: "top top", scrub: true } },
        );
        if (wide) {
        gsap.fromTo(
          q(".hold__right"),
          { autoAlpha: 0 },
          { autoAlpha: 1, ease: "none", scrollTrigger: { trigger: q(".hold")[0], start: "top 18%", end: "top top", scrub: true } },
        );
        const lines = q(".hold__lines line");
        const items = q(".hold__item");
        q(".hold")[0].classList.add("is-pinned");
        lines.forEach((l, i) => {
          const x = Number(l.getAttribute("x1"));
          gsap.set(l, { x: 150 - x, rotation: i * 30 - 90, transformOrigin: "50% 50%" });
        });
        gsap.set(items, { yPercent: 30, autoAlpha: 0 });
        gsap.set(items[0], { yPercent: 0, autoAlpha: 1 });
        const hold = gsap.timeline({
          scrollTrigger: { trigger: q(".hold")[0], start: "top top", end: `+=${items.length * 55}%`, pin: true, scrub: 0.8 },
        });
        lines.forEach((l, i) => {
          hold.to(l, { x: 0, rotation: 0, duration: 1, ease: "power2.inOut" }, i);
          if (i > 0) {
            hold.to(items[i - 1], { yPercent: -30, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, i);
            hold.to(items[i], { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out" }, i + 0.4);
          }
        });
        hold.to({}, { duration: 0.6 });
        }

        /* Ninety days: the progress line fills down the steps. */
        gsap.fromTo(
          q(".ninety__fill"),
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: q(".ninety__steps")[0], start: "top 55%", end: "bottom 55%", scrub: true } },
        );

        /* Case photos open from the top, one after the other. */
        q(".case__img").forEach((el, i) =>
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 0% 100% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: { trigger: q(".work__grid")[0], start: `top ${85 - i * 12}%`, end: `top ${35 - i * 12}%`, scrub: true },
            },
          ),
        );

        /* Quote darkens word by word; result cards drift sideways. */
        gsap.fromTo(
          q(".quote__text .w"),
          { opacity: 0.16 },
          { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: q(".quote__text")[0], start: "top 75%", end: "bottom 50%", scrub: true } },
        );
        const track = q(".quote__track")[0] as HTMLElement;
        q(".quote__row")[0].classList.add("is-driven");
        gsap.fromTo(
          track,
          { x: () => innerWidth * 0.15 },
          {
            x: () => -Math.max(0, track.scrollWidth - innerWidth + innerWidth * 0.05),
            ease: "none",
            scrollTrigger: { trigger: q(".quote__row")[0], start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
          },
        );

        /* Loose photos move at their own speed. */
        q("[data-speed]").forEach((el) => {
          const s = Number(el.dataset.speed);
          gsap.fromTo(
            el,
            { y: () => 160 * s },
            { y: () => -160 * s, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } },
          );
        });

        /* Process names slide in from alternate sides. */
        q(".ind__name").forEach((el, i) =>
          gsap.fromTo(
            el,
            { xPercent: i % 2 ? -9 : 12 },
            { xPercent: i % 2 ? 0 : 5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          ),
        );

        /* ARES: pinned calendar, each phase fills its bar and lights its items in turn. */
        if (wide) {
          const cells = q(".cal__cell");
          q(".cal")[0].classList.add("is-live");
          const cal = gsap.timeline({
            scrollTrigger: { trigger: q(".cal")[0], start: "top top", end: "+=180%", pin: true, scrub: 0.6 },
          });
          cells.forEach((cell, i) => {
            const at = i;
            cal.to(cell.querySelector(".cal__fill"), { scaleX: 1, duration: 1, ease: "none" }, at);
            cal.to(cell.querySelectorAll(".cal__head"), { opacity: 1, duration: 0.2 }, at);
            cell.querySelectorAll("li").forEach((li, j) => cal.to(li, { opacity: 1, duration: 0.2 }, at + 0.15 + j * 0.28));
          });
        }

        /* Footer wordmark (as in the recording): the mark and letters rise out of the bottom edge one after
           another while the page reaches its end, and the star turns into the N stroke by stroke. */
        const footLines = q(".foot__mark .morph line") as unknown as SVGLineElement[];
        const fState = SHAPES.star.map((s) => [...s]) as Stroke[];
        const fDraw = () => drawLines(footLines, fState);
        fDraw();
        const footChars = SplitText.create(q(".foot__word"), { type: "chars" }).chars;
        const ftl = gsap.timeline({
          scrollTrigger: { trigger: q(".foot__mark")[0], start: "top bottom", endTrigger: q(".foot")[0], end: "bottom bottom", scrub: true },
        });
        ftl.from([q(".foot__morph")[0], ...footChars], { yPercent: 42, ease: "none", duration: 0.7, stagger: 0.03 }, 0);
        SHAPES.n.forEach((target, i) =>
          ftl.to(fState[i], { 0: target[0], 1: target[1], 2: target[2], 3: target[3], duration: 0.3, ease: "power2.inOut", onUpdate: fDraw }, 0.3 + i * 0.1),
        );
      });

      /* (Created after the pins.) Nav takes the colour of the section underneath it. */
      q("[data-nav]").forEach((sec) =>
        ScrollTrigger.create({
          trigger: sec,
          start: "top 72px",
          end: "bottom 72px",
          onToggle: (self) => self.isActive && nav.style.setProperty("--nav-bg", sec.dataset.nav!),
        }),
      );

      /* After the pins: list states that depend on final positions. */
      q(".svc__item").forEach((item, i) =>
        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => {
            if (!self.isActive) return;
            q(".svc__item").forEach((el, j) => el.classList.toggle("is-on", j === i));
            q(".svc__media img").forEach((el, j) => el.classList.toggle("is-on", j <= i));
          },
        }),
      );
      q(".step").forEach((step) => ScrollTrigger.create({ trigger: step, start: "top 55%", end: "bottom 55%", toggleClass: "is-on" }));
    },
    { scope: root },
  );

  const s = start;

  return (
    <div ref={root}>
      <a href="#main" className="skip">
        Skip to content
      </a>

      <header className="nav">
        <a href="#top" className="nav__brand" aria-label={`${site.name}, back to top`}>
          <span className="nav__name wm">
            <Morph className="wm__n" />
            {site.name.slice(1)}
          </span>
          <span className="nav__tag">{hero.tag}</span>
        </a>
        <nav className="nav__links" aria-label="Main">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} className="nav__link">
              {label}
            </a>
          ))}
        </nav>
        <a href="#ares" className="nav__cell">
          <Corner />
          {approach.label}
        </a>
        <a href="#contact" className="nav__cell nav__cell--accent">
          <Corner />
          Talk to us
        </a>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero sec lines" id="top" data-nav="#ffffff">
          <h1 className="hero__title">
            {hero.lines[0]} {hero.lines[1]} {hero.accent}
          </h1>
          <div className="hero__box">
            <img src={img.rails} alt="" width={1344} height={756} fetchPriority="high" />
          </div>
          <div className="hero__foot">
            <p>
              {hero.typed.prefix}
              {hero.typed.phrases.join(" ").replace(/\.\s/g, ", ").replace(/, ([^,]+)$/, " and $1")}
            </p>
            <div className="hero__ctas">
              <a href="#contact" className="btn">
                {hero.cta}
                <Corner />
              </a>
              <a href="#services" className="ulink">
                {s.secondary}
              </a>
            </div>
          </div>
          <p className="hero__aim">
            <span>{approach.label}</span>
            {approach.line}
          </p>
          <div className="hero__media" aria-hidden="true">
            {Array.from({ length: STRIPS }, (_, i) => (
              <div className="strip" key={i}>
                <img src={img.rails} alt="" />
              </div>
            ))}
            <p className="hero__cap">{words(`${gap.title} ${gap.accent}`)}</p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="sec about lines" data-nav="#ffffff">
          <p className="label">{whatWeDo.eyebrow}</p>
          <h2 className="h2 about__title" data-split>
            {whatWeDo.title}
          </h2>
          <div className="about__grid">
            <figure className="about__img">
              <img src={img.table} alt="" width={1152} height={864} loading="lazy" />
            </figure>
            <div className="about__text">
              <p>
                {gap.lead} {gap.leadNote}
              </p>
              <a href="#services" className="ulink">
                {gap.link}
              </a>
            </div>
          </div>
          <div className="figs">
            <div className="fig">
              <span className="fig__rule" />
              <span className="fig__n" data-count="30">
                30
              </span>
              <p>days {gap.tiles[0][2]}</p>
            </div>
            <div className="fig">
              <span className="fig__rule" />
              <span className="fig__n">4–6</span>
              <p>weeks {gap.tiles[1][2]}</p>
            </div>
            <div className="fig">
              <span className="fig__rule" />
              <span className="fig__n" data-count="70" data-suffix="%">
                70%
              </span>
              <p>{work.projects[0].figures[1][1]}</p>
            </div>
            <div className="fig">
              <span className="fig__rule" />
              <span className="fig__n" data-count="25" data-suffix="%">
                25%
              </span>
              <p>{work.projects[0].figures[0][1]}</p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="sec svc lines" id="services" data-nav="#ffffff">
          <header className="head head--wide">
            <h2 className="h2" data-split>
              {whatWeDo.eyebrow}
            </h2>
            <p>{gap.text}</p>
          </header>
          <div className="svc__body">
            <div className="svc__media">
              {serviceImgs.map((src, i) => (
                <img key={src} src={src} alt="" className={i === 0 ? "is-on" : ""} style={{ zIndex: i }} loading="lazy" />
              ))}
            </div>
            <div className="svc__list">
              {services.map((sv, i) => (
                <article className={`svc__item${i === 0 ? " is-on" : ""}`} key={sv.label}>
                  <h3>{sv.label}</h3>
                  <p className="svc__sub">{sv.title}</p>
                  <p>{sv.text}</p>
                  <ul className="tags">
                    {sv.tags.map((t) => (
                      <li key={t}>+ {t}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRINCIPLES */}
        <section className="sec hold" id="principles" data-nav="#56c98a">
          <div className="hold__bg lines" />
          <div className="hold__inner">
            <div className="hold__left">
              <h2 className="h2">{gap.leadNote}</h2>
              <svg className="hold__lines" viewBox="0 0 300 300" aria-hidden="true">
                {principles.map((_, i) => {
                  const x = 45 + i * 42;
                  return <line key={i} x1={x} y1={30} x2={x} y2={270} />;
                })}
              </svg>
            </div>
            <div className="hold__right">
              {principles.map(([, title, text]) => (
                <article className="hold__item" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* NINETY DAYS */}
        <section className="sec ninety lines" id="ninety" data-nav="#ffffff">
          <div className="ninety__left">
            <h2 className="h2" data-split>
              {ninety.eyebrow}
            </h2>
            <p>
              {ninety.title} {ninety.text}
            </p>
            <a href="#contact" className="btn btn--line">
              {hero.cta}
              <Corner />
            </a>
          </div>
          <div className="ninety__steps">
            <span className="ninety__track" aria-hidden="true">
              <span className="ninety__fill" />
            </span>
            <ol>
            {ninety.steps.map((st) => (
              <li className="step" key={st.stage}>
                <span className="step__mark" aria-hidden="true" />
                <p className="step__label">
                  Day {st.days}
                </p>
                <h3>{st.stage}</h3>
                <p>{st.text}</p>
              </li>
            ))}
            </ol>
          </div>
        </section>

        {/* WORK */}
        <section className="sec work lines tone-mint" id="work" data-nav="#e9f8ef">
          <header className="head">
            <h2 className="h2" data-split>
              {work.title}
            </h2>
            <p>{work.text}</p>
          </header>
          <div className="work__grid">
            {work.projects.map((p, i) => (
              <article className="case" key={p.client}>
                <div className="case__img">
                  <img src={caseImgs[i]} alt="" width={1152} height={864} loading="lazy" />
                </div>
                <p className="case__client">{p.client}</p>
                <p className="case__kind">{p.kind}</p>
                <h3>{p.title}</h3>
                <dl className="case__figs">
                  {p.figures.map(([n, t]) => (
                    <div key={n}>
                      <dt>{n}</dt>
                      <dd>{t}</dd>
                    </div>
                  ))}
                </dl>
                {i === 0 && (
                  <dl className="case__facts">
                    {activeGreen.map(([n, t]) => (
                      <div key={t}>
                        <dt>{n}</dt>
                        <dd>{t}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* QUOTE */}
        <section className="sec quote lines tone-grey" data-nav="#f3f4f1">
          <p className="quote__label">{ares.eyebrow}</p>
          <div className="quote__main">
            <p className="quote__text">{words(ares.text)}</p>
            <p className="quote__by">
              <b>{approach.label}</b>
              {ares.title}
            </p>
          </div>
          <div className="quote__row">
            <div className="quote__track">
              {results.map((r) => (
                <article className="qcard" key={r.n}>
                  <p className="qcard__n">{r.n}</p>
                  <p>{r.t}</p>
                  <p className="qcard__by">
                    <b>{r.client}</b>
                    {r.kind}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHERE */}
        <section className="sec where lines" data-nav="#ffffff">
          <header className="head">
            <h2 className="h2" data-split>
              {workCta.title}
            </h2>
            <p>{workCta.text}</p>
          </header>
          <div className="where__field">
            <figure className="wf wf1" data-speed="0.25">
              <img src={img.rails} alt="" loading="lazy" />
            </figure>
            <figure className="wf wf2" data-speed="0.7">
              <img src={img.tower} alt="" loading="lazy" />
            </figure>
            <figure className="wf wf3" data-speed="0.45">
              <img src={img.board} alt="" loading="lazy" />
            </figure>
          </div>
        </section>

        {/* PROCESSES */}
        <section className="sec inds lines tone-lav" id="processes" data-nav="#efeaff">
          <header className="head">
            <h2 className="h2" data-split>
              {operate.title}
            </h2>
            <p>{operate.text}</p>
          </header>
          <ul className="inds__list">
            {processes.map((p) => (
              <li className="ind" key={p.id}>
                <span className="ind__name">{p.title}</span>
                <p className="ind__text">{p.tagline}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ARES */}
        <section className="sec cal lines" id="ares" data-nav="#ffffff">
          <header className="head">
            <h2 className="h2" data-split>
              {ares.title}
            </h2>
            <p>{ares.text}</p>
          </header>
          <div className="cal__grid">
            {ares.phases.map((ph) => (
              <div className="cal__cell" key={ph.name}>
                <span className="cal__bar" aria-hidden="true">
                  <span className="cal__fill" />
                </span>
                <h3 className="cal__head">{ph.name}</h3>
                <p className="cal__head cal__sub">{ph.title}</p>
                <ol>
                  {ph.items.map((it, j) => (
                    <li key={it}>
                      <b>
                        {ph.letter}
                        {j + 1}
                      </b>
                      <span>{it}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* OFFERS */}
        <section className="sec fees lines" data-nav="#ffffff">
          <div className="fees__intro">
            <p className="label">{build.eyebrow}</p>
            <h2 className="h2 h2--sm" data-split>
              {build.title}
            </h2>
          </div>
          {build.offers.map((o, i) => (
            <article className={`offer${i === 1 ? " offer--hot" : ""}`} key={o.title}>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              <ul className="checks">
                {o.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a href="#contact" className={`btn ${i === 1 ? "btn--white" : "btn--line"}`}>
                {i === 0 ? hero.cta : "Talk to us"}
                <Corner />
              </a>
            </article>
          ))}
          <div className="offer offer--plain">
            <h3>
              {s.title} {s.accent}
            </h3>
            <p>{s.text}</p>
            <a href="#contact" className="ulink">
              {approach.cta}
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec faq lines tone-grey" id="faq" data-nav="#f3f4f1">
          <div className="faq__left">
            <h2 className="h2" data-split>
              {gap.eyebrow}
            </h2>
            <p>
              {contact.writeTo}{" "}
              <a className="ulink" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
          <Accordion.Root type="single" collapsible className="acc">
            {gap.items.map(([qq, a]) => (
              <Accordion.Item value={qq} key={qq} className="acc__item">
                <Accordion.Header asChild>
                  <h3>
                    <Accordion.Trigger className="acc__trigger">
                      {qq}
                      <span className="acc__icon" aria-hidden="true" />
                    </Accordion.Trigger>
                  </h3>
                </Accordion.Header>
                <Accordion.Content className="acc__content">
                  <p>{a}</p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </section>

        {/* CONTACT */}
        <section className="sec contact lines tone-green" id="contact" data-nav="#dff5e8">
          <h2 className="h2 contact__title" data-split>
            {contact.title} {contact.accent}
          </h2>
          <div className="contact__info">
            <p className="contact__text">{contact.text}</p>
            <dl>
              <div>
                <dt>Write</dt>
                <dd>
                  <a className="ulink" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
              {contact.facts.map((f, i) => (
                <div key={f}>
                  <dt>{["Reply", "First workflow", "Privacy"][i]}</dt>
                  <dd>{f}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="contact__form">
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="foot sec lines tone-green" data-nav="#dff5e8">
        <div className="foot__top">
          <div>
            <p className="foot__lead">
              {s.title} {s.accent}
            </p>
            <a href="#contact" className="btn btn--ink">
              {s.primary}
              <Corner />
            </a>
          </div>
          <div className="foot__col">
            <p>Company</p>
            <a className="ulink" href="#services">
              What we do
            </a>
            <a className="ulink" href="#ares">
              {approach.label}
            </a>
            <a className="ulink" href="#work">
              Our work
            </a>
            <a className="ulink" href="#contact">
              Contact
            </a>
          </div>
          <div className="foot__col">
            <p>Services</p>
            {services.map((sv) => (
              <a className="ulink" href="#services" key={sv.label}>
                {sv.label}
              </a>
            ))}
          </div>
          <div className="foot__col">
            <p>Write to us</p>
            <a className="ulink" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a href="#top" className="foot__up" aria-label="Back to top">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
              </svg>
            </a>
          </div>
        </div>
        <div className="foot__mark" aria-hidden="true">
          <Morph className="wm__n foot__morph" />
          <span className="foot__word">{site.name.slice(1)}</span>
        </div>
        <div className="foot__bottom">
          <p>{site.copyright}</p>
          <p>{hero.tag}</p>
        </div>
      </footer>
    </div>
  );
}
