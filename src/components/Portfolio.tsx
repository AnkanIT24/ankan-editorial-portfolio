 "use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GithubRepos from "./GithubRepos";
import { experience, profile, projects, skills } from "@/data/portfolio";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const nav = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Stack", "#stack"],
  ["AI Lab", "#ai-lab"],
  ["Contact", "#contact"],
];

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const refreshScrollTriggers = () => ScrollTrigger.refresh();
    const hoverCleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      // Initial entrance: each headline word travels in from the left, one after another.
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .fromTo(".hero .eyebrow", { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65 })
        .fromTo(".hero-title-line", { x: "-105vw", opacity: 0 }, {
          x: "0vw", opacity: 1, duration: 1.05, stagger: 0.16,
        }, "-=0.2")
        .fromTo(".hero-lede", { x: -28, opacity: 0, filter: "blur(6px)" }, { x: 0, opacity: 1, filter: "blur(0px)", duration: 0.7 }, "-=0.45")
        .fromTo(".hero-foot", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, "-=0.35")
        .fromTo(".hero-vertical-label", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.65")
        .fromTo(".hero-actions .button", { y: 18, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.55, stagger: 0.1,
        }, "-=0.35")
        .fromTo(".hero-photo-frame", { clipPath: "inset(12% 0 12% 0)", scale: 0.94, opacity: 0 }, {
          clipPath: "inset(0% 0 0% 0)", scale: 1, opacity: 1, duration: 1.15,
        }, "-=1.0")
        .fromTo(".hero-stamp", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55 }, "-=0.55");

      // Cinematic cascading exit: each heading starts while the previous
      // heading is still moving. The 0.48 position offset creates ~52% overlap.
      // This remains unpinned, so no artificial blank scroll space is added.
      const headlineMasks = gsap.utils.toArray<HTMLElement>(".hero-title-mask");

      if (headlineMasks.length === 3) {
        gsap.set(headlineMasks, {
          x: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
        });

        const headlineTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".hero h1",
            start: "top 18%",
            end: "bottom -5%",
            scrub: 0.55,
            pin: false,
            invalidateOnRefresh: true,
            refreshPriority: 2,
          },
        });

        headlineMasks.forEach((mask, index) => {
          headlineTimeline.to(
            mask,
            {
              // Carry the entire line beyond the left edge of the viewport.
              x: () => -(mask.getBoundingClientRect().right + 32),
              autoAlpha: 0,
              filter: "blur(5px)",
              scale: 0.985,
              ease: "none",
              duration: 1,
              overwrite: "auto",
            },
            index * 0.48
          );
        });
      }

      // One shared scroll system for every large editorial heading.
      // Shorter travel distance + tighter overlap prevents the final line from
      // remaining blurred near the document bottom. Scrub keeps it reversible.
      gsap.utils.toArray<HTMLElement>("[data-cinematic-heading]").forEach((heading) => {
        const lines = gsap.utils.toArray<HTMLElement>(".cinematic-line", heading);
        if (!lines.length) return;

        const lineOverlap = 0.24;
        const headingTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: heading,
            start: "top 88%",
            // A compact, predictable range. Extra content below the final
            // section gives this endpoint room to complete before page end.
            end: () => `+=${Math.max(300, Math.round(heading.getBoundingClientRect().height * 1.15))}`,
            scrub: 0.22,
            invalidateOnRefresh: true,
          },
        });

        lines.forEach((line, index) => {
          headingTimeline.fromTo(
            line,
            {
              x: -52,
              y: 10,
              autoAlpha: 0,
              filter: "blur(6px)",
            },
            {
              x: 0,
              y: 0,
              autoAlpha: 1,
              filter: "blur(0px)",
              ease: "none",
              duration: 1,
            },
            index * lineOverlap
          );
        });
      });

      // Supporting copy and small content use crisp, reversible reveals.
      // Avoid filter blur on scrubbed elements: near the document bottom a
      // ScrollTrigger may not reach its end value, leaving text permanently soft.
      gsap.utils.toArray<HTMLElement>("[data-reveal], [data-micro-reveal]").forEach((element) => {
        gsap.fromTo(element,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 96%",
              end: "top 78%",
              scrub: 0.3,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // The AI panel is a card containing a cinematic heading, so reveal the
      // panel gently without putting it in the generic nested-content selector.
      gsap.utils.toArray<HTMLElement>("[data-card-reveal]").forEach((card) => {
        gsap.fromTo(card,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              end: "top 68%",
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // Fine-print labels and metadata also move with scroll, but at a quieter intensity.
      const microElements = gsap.utils.toArray<HTMLElement>(
        ".topline span, .desktop-nav a, .header-contact, .project-number, .education-row > *, .ai-flow span, .ai-note, .ai-topline span, .ai-bottom span, .photo-caption span, .image-index, .mini-facts strong, .mini-facts span, .hero-foot > span, .marquee-track span"
      );
      microElements.forEach((element) => {
        gsap.fromTo(element,
          { y: 13, opacity: 0.35, filter: "blur(2px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 96%",
              end: "top 72%",
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // Each small item inside cards gets a short stagger, while remaining reversible.
      gsap.utils.toArray<HTMLElement>("[data-stagger-group]").forEach((group) => {
        const children = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
        if (!children.length) return;
        gsap.fromTo(children,
          { y: 15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.045,
            ease: "none",
            scrollTrigger: {
              trigger: group,
              start: "top 92%",
              end: "top 58%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // Desktop-only pointer tilt and radial highlight. Touch devices stay clean and stable.
      const hoverCards = gsap.utils.toArray<HTMLElement>("[data-hover-card]");
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (finePointer && !reducedMotion) {
        hoverCards.forEach((card) => {
          const onMove = (event: PointerEvent) => {
            const bounds = card.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width;
            const y = (event.clientY - bounds.top) / bounds.height;
            const tilt = ((x - 0.5) * 1.8) + ((0.5 - y) * 0.7);
            card.style.setProperty("--pointer-x", `${x * 100}%`);
            card.style.setProperty("--pointer-y", `${y * 100}%`);
            card.style.setProperty("--tilt-angle", `${tilt.toFixed(2)}deg`);
          };
          const onLeave = () => {
            card.style.setProperty("--pointer-x", "50%");
            card.style.setProperty("--pointer-y", "50%");
            card.style.setProperty("--tilt-angle", "0deg");
          };
          card.addEventListener("pointermove", onMove);
          card.addEventListener("pointerleave", onLeave);
          hoverCleanups.push(() => {
            card.removeEventListener("pointermove", onMove);
            card.removeEventListener("pointerleave", onLeave);
          });
        });
      }


      requestAnimationFrame(() => requestAnimationFrame(refreshScrollTriggers));
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (root.current) refreshScrollTriggers();
        });
      }
      window.addEventListener("load", refreshScrollTriggers);
    }, root);
    return () => {
      window.removeEventListener("load", refreshScrollTriggers);
      hoverCleanups.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={root} data-scroll-container>
      <div className="topline">
        <span>ANKAN CHAKRABORTY</span>
        <span>AVAILABLE FOR SOFTWARE ENGINEERING OPPORTUNITIES</span>
        <span className="topline-right">BENGALURU · INDIA</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Ankan home">
          <span className="brand-mark">A<span>.</span></span>
          <span>ANKAN<br /><small>CHAKRABORTY</small></span>
        </a>
        <nav className="desktop-nav">
          {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="header-contact" href="#contact">LET&apos;S TALK <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}<ArrowUpRight size={16} /></a>)}
        </div>
      )}

      <section className="hero section-pad" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> SOFTWARE ENGINEER · AI BUILDER</div>
          <h1 aria-label="Building digital experiences">
            <span className="hero-title-mask"><span className="hero-title-line hero-title-line--building">BUILDING</span></span>
            <span className="hero-title-mask"><span className="hero-title-line hero-title-line--digital outline-word">DIGITAL</span></span>
            <span className="hero-title-mask"><span className="hero-title-line hero-title-line--experiences red-word">EXPERIENCES.</span></span>
          </h1>
          <p className="hero-lede">
            I&apos;m Ankan — a full-stack developer building scalable application systems and AI-powered products with
            <strong> Java, Spring Boot, and React.</strong> I also integrate Generative <strong> AI</strong> into real-world products,
turning complex ideas into practical, intelligent software.
          </p>
          <div className="hero-actions">
            <a className="button button-red" href="#work">EXPLORE MY WORK <ArrowUpRight size={17} /></a>
            <a className="button button-outline" href={profile.resume} target="_blank">VIEW RESUME <Download size={15} /></a>
          </div>
          <div className="hero-foot">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={17} />
            <span className="hero-index">01 / 05</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-red-field" />
          <div className="hero-scene-wrap"><HeroScene /></div>
          <div className="hero-photo-frame">
            <Image src="/images/ankan-red-silhouette.jpg" alt="Ankan's silhouette against a dramatic red background" fill priority sizes="(max-width: 800px) 100vw, 48vw" />
            <div className="photo-caption"><span>FIG. 01</span><span>THE BUILDER</span></div>
          </div>
          <div className="hero-vertical-label">ENGINEERING / EXPERIMENTATION / EXECUTION</div>
          <motion.div className="hero-stamp" animate={{ rotate: [-5, 5, -5], y: [0, -8, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}><Sparkles size={17} /><span>CODE WITH<br />INTENTION</span></motion.div>
        </div>
      </section>



      <div className="marquee" aria-label="Java Spring Boot React Generative AI">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>GENERATIVE AI <b>✳</b> PROMPT ENGINEERING <b>✳</b> BUILD <b>✳</b> BREAK <b>✳</b> IMPROVE <b>✳</b></span>
          ))}
        </div>
      </div>

      <section className="github-section section-pad github-featured-first" id="repositories">
        <div className="github-heading">
          <div>
            <div className="section-kicker" data-reveal><span>01</span> / FEATURED REPOSITORIES</div>
            <h2 className="cinematic-heading" data-cinematic-heading aria-label="The code behind it">
              <span className="cinematic-line">THE CODE</span>
              <span className="cinematic-line"><em>BEHIND IT.</em></span>
            </h2>
          </div>
          <a className="button button-outline" data-reveal href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> VIEW GITHUB <ArrowUpRight size={15} /></a>
        </div>
        <GithubRepos />
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker" data-reveal><span>01</span> / A LITTLE ABOUT ME</div>
        <div className="intro-grid">
          <div className="intro-image-wrap" data-reveal data-hover-card>
            <Image src="/images/ankan-portrait.jpg" alt="Portrait of Ankan Chakraborty" fill sizes="(max-width: 800px) 90vw, 40vw" />
            <div className="image-index">ANKAN CHAKRABORTY · 2026</div>
          </div>
          <div className="intro-content">
            <h2 className="giant-quote cinematic-heading" data-cinematic-heading aria-label="I like building things that do something">
              <span className="cinematic-line">I LIKE BUILDING</span>
              <span className="cinematic-line">THINGS THAT <span className="quote-accent">DO</span></span>
              <span className="cinematic-line quote-accent">SOMETHING.</span>
            </h2>
            <p className="body-copy" data-reveal>{profile.summary}</p>
            <div className="mini-facts" data-reveal>
              <div><strong>1+</strong><span>YEAR EXPERIENCE</span></div>
              <div><strong>10+</strong><span>REUSABLE REACT COMPONENTS</span></div>
              <div><strong>5+</strong><span>ROLE-BASED USER ROLES</span></div>
            </div>
            <a className="text-link" data-reveal href="#contact">MORE ABOUT MY WORK <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-heading">
          <div className="section-kicker" data-reveal><span>02</span> / SELECTED WORK</div>
          <h2 className="cinematic-heading" data-cinematic-heading aria-label="Built to be useful">
            <span className="cinematic-line">BUILT TO</span>
            <span className="cinematic-line"><em>BE USEFUL.</em></span>
          </h2>
          <p data-reveal>A selection of products and systems across full-stack engineering and applied AI.</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className={`project-row project-${project.accent}`} key={project.number} data-reveal data-hover-card data-stagger-group>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <span className="project-category" data-stagger-item>{project.category}</span>
                <h3 data-stagger-item>{project.name}</h3>
                <p data-stagger-item>{project.description}</p>
                <div className="tag-list">{project.stack.map((tag) => <span key={tag} data-stagger-item>{tag}</span>)}</div>
              </div>
              <div className="project-action">
                {project.link ? <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}><ArrowUpRight /></a> : <span className="private-label">DETAILS ON REQUEST</span>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="stack-section section-pad" id="stack">
        <div className="section-kicker" data-reveal><span>04</span> / TOOLS OF THE TRADE</div>
        <div className="stack-intro">
          <h2 className="cinematic-heading" data-cinematic-heading aria-label="The stack is the start">
            <span className="cinematic-line">THE STACK IS</span>
            <span className="cinematic-line"><span>THE START.</span></span>
          </h2>
          <p data-reveal>Technologies are tools. The real work is understanding the problem, choosing the right approach and shipping something reliable.</p>
        </div>
        <div className="skill-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill.group} data-reveal data-hover-card data-stagger-group>
              <span className="skill-index" data-stagger-item>0{index + 1}</span>
              <h3 data-stagger-item>{skill.group}</h3>
              <div className="skill-items">{skill.items.map((item) => <span key={item} data-stagger-item>{item}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="ai-section section-pad" id="ai-lab">
        <div className="ai-panel" data-card-reveal data-hover-card>
          <div className="ai-topline" data-reveal><span>05 / APPLIED INTELLIGENCE</span><span>AI LAB — 001</span></div>
          <div className="ai-content">
            <div>
              <span className="eyebrow"><span className="eyebrow-dot" /> BEYOND THE PROMPT</span>
              <h2 className="cinematic-heading" data-cinematic-heading aria-label="AI that earns its place">
                <span className="cinematic-line">AI THAT</span>
                <span className="cinematic-line"><span>EARNS ITS</span></span>
                <span className="cinematic-line">PLACE.</span>
              </h2>
            </div>
            <div className="ai-description">
              <p>I&apos;m interested in making AI useful inside real products, not adding a chatbot just because the internet said so.</p>
              <div className="ai-flow">
                <span>CONTEXT</span><i>→</i><span>LLM</span><i>→</i><span>INSIGHT</span><i>→</i><span>PRODUCT</span>
              </div>
              <p className="ai-note">CURRENT FOCUS: SPRING AI · LLM INTEGRATION · PROMPT ENGINEERING</p>
            </div>
          </div>
          <div className="ai-bottom" data-reveal><span>BUILD / TEST / REFINE</span><span>HUMAN JUDGEMENT REQUIRED <Sparkles size={14} /></span></div>
        </div>
      </section>

      <section className="experience-section section-pad">
        <div className="section-kicker" data-reveal><span>06</span> / EXPERIENCE</div>
        <h2 className="experience-title cinematic-heading" data-cinematic-heading aria-label="Where I've contributed">
          <span className="cinematic-line">WHERE I&apos;VE</span>
          <span className="cinematic-line"><em>CONTRIBUTED.</em></span>
        </h2>
        {experience.map((item) => (
          <div className="experience-row" key={item.company} data-reveal data-hover-card data-stagger-group>
            <div className="experience-date" data-stagger-item>{item.period}</div>
            <div className="experience-main">
              <h3 data-stagger-item>{item.role}</h3>
              <span data-stagger-item>{item.company}</span>
              <ul>{item.details.map((detail) => <li key={detail} data-stagger-item>{detail}</li>)}</ul>
            </div>
          </div>
        ))}
        <div className="education-row" data-reveal>
          <span>EDUCATION</span>
          <strong>B.Tech, Information Technology</strong>
          <span>Bengal Institute of Technology, Kolkata · CGPA 7.43/10</span>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-inner">
          <div className="section-kicker" data-reveal><span>07</span> / YOUR TURN</div>
          <h2 className="cinematic-heading" data-cinematic-heading aria-label="Have a good problem">
            <span className="cinematic-line">HAVE A GOOD</span>
            <span className="cinematic-line"><span>PROBLEM?</span></span>
          </h2>
          <p data-reveal>Let&apos;s talk about building something thoughtful, useful and technically solid.</p>
          <a className="contact-email" data-reveal href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a>
          <div className="contact-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GITHUB</a>
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><span>↗</span> +91 91233 04947</a>
            <a href={profile.resume} target="_blank"><Download size={15} /> DOWNLOAD CV</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#home"><span className="brand-mark">A<span>.</span></span><span>ANKAN<br /><small>CHAKRABORTY</small></span></a>
        <span>DESIGNED WITH INTENTION. BUILT WITH CODE.</span>
        <a href="#home">BACK TO TOP ↑</a>
        <span>© 2026</span>
      </footer>
    </main>
  );
}
