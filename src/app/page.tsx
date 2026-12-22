"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useMotionValue,
} from "framer-motion";

const featuredProjects = [
  {
    number: "01",
    name: "Zedu Chat",
    category: "AI-powered education product",
    year: "2026",
    description:
      "An AI-powered education and collaboration product designed to bring learners, educators and learning communities into one connected experience.",
    role: "AI Product Engineer · HNG Internship",
    stack: ["AI Product Engineering", "LLM-powered features", "Web Development"],
    slug: "zedu-chat",
    status: "Live",
  },
  {
    number: "02",
    name: "OjaVendor",
    category: "Local services marketplace",
    year: "2026",
    description:
      "A Nigerian marketplace connecting customers with service providers and helping vendors establish and grow their businesses online.",
    role: "AI Product Engineer & Web Developer",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    slug: "ojavendor",
    status: "Live",
  },
  {
    number: "03",
    name: "PlayWithStephen",
    category: "Sports · Social impact",
    year: "2026",
    description:
      "A digital platform for a golf and social-impact initiative, bringing tournament information, updates and an online shop together.",
    role: "Website Developer",
    stack: ["Website Development", "Website Maintenance"],
    slug: "playwithstephen",
    status: "Live",
  },
  {
    number: "04",
    name: "EBA",
    category: "Company website · Digital workspace",
    year: "2026",
    description:
      "A digital presence for a brand and communications company, alongside an internal workspace for team collaboration.",
    role: "Website Developer · Product Development",
    stack: ["Website Development", "Product Development"],
    slug: "eba",
    status: "In progress",
  },
];

const additionalProjects = [
  { name: "ShopTruncs", category: "E-commerce", slug: "shoptruncs", status: "Live" },
  { name: "Venco Africa", category: "Community management", slug: "venco-africa", status: "Live" },
  { name: "Diriyah", category: "Culture & destination", slug: "diriyah", status: "Live" },
  { name: "BridgePay", category: "Fintech", slug: "bridgepay", status: "Live" },
  { name: "DMI Digital Marketing", category: "Digital marketing", slug: "dmi-digital-marketing", status: "Live" },
  { name: "Sautiya Ogiek", category: "Organisation website", slug: "sautiya-ogiek", status: "Live" },
  { name: "Kishi Kre8ives", category: "Creative community", slug: "kishi-kre8ives", status: "In progress" },
];

const stackGroups = [
  { name: "Languages", items: ["JavaScript", "TypeScript", "HTML", "CSS"] },
  { name: "Frameworks", items: ["React", "Next.js", "Tailwind CSS", "Node.js"] },
  {
    name: "AI Product Engineering",
    items: ["LLM Integration", "AI Agents", "Prompt Engineering", "AI Workflows", "OpenAI Codex", "Claude"],
  },
  { name: "Backend & Data", items: ["REST APIs", "PostgreSQL", "Supabase", "Prisma"] },
  {
    name: "Quality Engineering",
    items: ["Manual Testing", "Playwright", "Selenium", "Cypress", "Postman"],
  },
  { name: "Tools & Platforms", items: ["Git", "GitHub", "Figma", "Vercel"] },
];

const allTechnologies = stackGroups.flatMap((group) => group.items);
const visibleTechnologies = allTechnologies.slice(0, 8);

const services = [
  {
    number: "01",
    title: "AI Product Engineering",
    description:
      "Turning ideas into useful AI-powered products through product thinking, LLM integration and practical implementation.",
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Building responsive websites and digital applications that bring products, services and ideas to life.",
  },
  {
    number: "03",
    title: "Quality Assurance",
    description:
      "Testing digital products through structured test cases, exploratory testing, API testing and clear defect reporting.",
  },
];

const marqueeProjects = [
  "Zedu Chat",
  "OjaVendor",
  "PlayWithStephen",
  "EBA",
  "ShopTruncs",
  "Venco Africa",
  "BridgePay",
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 160, damping: 22 });
  const ringY = useSpring(y, { stiffness: 160, damping: 22 });

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(media.matches);

    update();
    media.addEventListener("change", update);

    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);

      const target = event.target as HTMLElement | null;
      setHovering(
        Boolean(target?.closest("a, button, input, [role='button']"))
      );
    };

    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: pressed ? 0.8 : hovering ? 1.5 : 1 }}
      />
      <motion.div
        className="cursor-dot"
        style={{ x, y }}
        animate={{ scale: pressed ? 0.6 : 1 }}
      />
    </>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const [showFullStack, setShowFullStack] = useState(false);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const navigation = [
    { number: "01", label: "Work", href: "#work" },
    { number: "02", label: "Services", href: "#services" },
    { number: "03", label: "About", href: "#about" },
    { number: "04", label: "Lab", href: "#lab" },
    { number: "05", label: "Writing", href: "#writing" },
  ];

  return (
    <main className="portfolio">
      <CustomCursor />

      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      {/* NAVIGATION */}
      <header className="site-header">
        <a href="#home" className="brand">
          UTHMAN<span>.</span>
        </a>

        <nav className="desktop-nav">
          {navigation.map((item) => (
            <a key={item.number} href={item.href}>
              <span>{item.number}</span> {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="header-contact">
          Let&apos;s talk <span>↗</span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "CLOSE −" : "MENU +"}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navigation.map((item) => (
              <a
                key={item.number}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.number}</span>
                {item.label}
                <span>↗</span>
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Get in touch ↗
            </a>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* HERO */}
<section className="hero section" id="home">
  <div className="hero-copy">
    <Reveal>
      <p className="eyebrow">
        // AI PRODUCT ENGINEER · WEB DEVELOPER
      </p>

      <h1>
        I build digital
        <br />
        products that
        <br />
        <span>make an impact.</span>
      </h1>

      <p className="hero-description">
        I&apos;m an AI Product Engineer and Web Developer focused on
        building AI-powered products, developing web applications and
        turning ideas into functional digital experiences.
      </p>

      <div className="hero-actions">
        <a href="#work" className="primary-button">
          Explore my work <span>↘</span>
        </a>

        <a href="#about" className="secondary-link">
          More about me <span>↗</span>
        </a>
      </div>
    </Reveal>
  </div>

  <Reveal className="hero-visual" delay={0.15}>
    <div className="hero-portrait">
     <img
  src="/images/hero/Graduation%20Portrait%20Cutout.png"
  alt="Uthman — AI Product Engineer and Web Developer"
/>

      <div className="hero-code-overlay">
        <pre>
          <span>const</span> product = {"{"}
          {"\n"}  vision: <span>&quot;Ideas into reality&quot;</span>,
          {"\n"}  approach: <span>&quot;Build with purpose&quot;</span>,
          {"\n"}  focus: <span>&quot;User experience&quot;</span>,
          {"\n"}  technology: <span>&quot;AI + Web&quot;</span>
          {"\n"}{"}"};
        </pre>
      </div>

      <div className="hero-floating-card">
        <div className="hero-card-top">
          <span><i /> building</span>
          <span>UTHMAN / DIGITAL</span>
        </div>

        <h3>Ideas into products.</h3>

        <p>
          AI-powered products · Web applications
        </p>

        <div className="hero-card-footer">
          <span>PRODUCT DEVELOPMENT</span>
          <span>2026</span>
        </div>
      </div>
    </div>
  </Reveal>

  <div className="hero-bottom-line">
    <span>BASED IN NIGERIA</span>
    <span>OPEN TO REMOTE OPPORTUNITIES</span>
    <a href="#work">SCROLL TO EXPLORE ↓</a>
  </div>
</section>

      {/* SELECTED WORK */}
      <section className="section work-section" id="work">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">// 01 — SELECTED WORK</p>
            <h2>
              Work that
              <br />
              <span>speaks for itself.</span>
            </h2>
          </div>
          <div className="work-heading-aside">
            <p>
              A selection of products and digital experiences I&apos;ve
              contributed to. Explore each case to understand the product, my
              role and the work behind it.
            </p>
            <span>SELECTED PROJECTS · 2026</span>
          </div>
        </Reveal>

        <div className="project-cards">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <article className={`project-card project-card-${index + 1}`}>
                <div className="project-card-top">
                  <span>
                    {project.number} / 0{featuredProjects.length}
                  </span>
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>

                <a
                  href={`/projects/${project.slug}`}
                  className="project-card-main"
                  aria-label={`Explore ${project.name} case study`}
                >
                  <div className="project-card-copy">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>

                    <div className="project-card-role">
                      <span>MY ROLE</span>
                      <strong>{project.role}</strong>
                    </div>

                    <div className="project-tags">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-card-visual">
                    <div className="project-visual-grid" />
                    <span className="project-visual-index">
                      {project.number}
                    </span>
                    <div className="project-visual-center">
                      <span>{project.name}</span>
                      <i>↗</i>
                    </div>
                    <div className="project-visual-bottom">
                      <span>UTHMAN / SELECTED WORK</span>
                      <span>{project.status.toUpperCase()}</span>
                    </div>
                  </div>
                </a>

                <div className="project-card-bottom">
                  <span
                    className={`project-status ${
                      project.status === "Live" ? "live" : ""
                    }`}
                  >
                    <i />
                    {project.status}
                  </span>

                  <a href={`/projects/${project.slug}`}>
                    Open case <span>↗</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="more-projects">
          <button
            className="text-button"
            onClick={() => setShowMoreProjects(!showMoreProjects)}
            aria-expanded={showMoreProjects}
          >
            {showMoreProjects ? "Show fewer projects" : "View all projects"}
            <span>{showMoreProjects ? "−" : "+"}</span>
          </button>

          <AnimatePresence>
            {showMoreProjects && (
              <motion.div
                className="additional-projects"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                {additionalProjects.map((project, index) => (
                  <a
                    href={`/projects/${project.slug}`}
                    key={project.slug}
                    className="additional-project"
                  >
                    <span>{String(index + 5).padStart(2, "0")}</span>
                    <strong>{project.name}</strong>
                    <small>{project.category}</small>
                    <span className="additional-status">
                      {project.status}
                    </span>
                    <span>↗</span>
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ABOUT ME */}
      <section className="section about-section" id="about">
        <div className="about-editorial-grid">
          <div className="about-heading">
            <Reveal>
              <p className="eyebrow">// 02 — ABOUT ME</p>
              <h2>
                Building
                <br />
                ideas into
                <br />
                <span>experiences.</span>
              </h2>
              <p className="about-heading-note">
                Technology · Product thinking · Human impact
              </p>
            </Reveal>
          </div>

          <Reveal className="about-profile-card">
            <div className="profile-card-top">
              <span>UTHMAN ADEWALE</span>
              <span>PROFILE / 001</span>
            </div>

            <div className="profile-card-center">
              <span className="profile-initials">UA</span>
              <div className="profile-card-divider" />
              <span className="profile-profession">AI PRODUCT ENGINEER</span>
              <span className="profile-profession">WEB DEVELOPER</span>
            </div>

            <div className="profile-card-bottom">
              <span>BASED IN NIGERIA</span>
              <span>OPEN TO GLOBAL WORK ↗</span>
            </div>
          </Reveal>

          <div className="about-story">
            <Reveal>
              <p className="about-lead">
                I&apos;m an AI Product Engineer and Web Developer interested
                in the intersection of technology, product thinking and
                real-world problem-solving.
              </p>

              <p>
                My work spans AI-powered products, web applications and
                software quality. I enjoy understanding problems, translating
                ideas into product experiences and working through the process
                of making those experiences functional.
              </p>

              <p>
                Beyond product development, my academic background in
                Industrial Technology informs my research interests in AI in
                Education, Technical and Vocational Education and Training,
                Educational Technology and Human–AI Interaction.
              </p>

              <a
                href="https://www.linkedin.com/in/adewale-uthman-997ba5228/"
                target="_blank"
                rel="noreferrer"
                className="about-link"
              >
                Explore my professional journey <span>↗</span>
              </a>
            </Reveal>

            <div className="about-credentials">
              <div>
                <span>EDUCATION</span>
                <strong>B.Sc. Industrial Technology</strong>
                <small>
                  Federal University of Technology, Minna · 2025
                </small>
              </div>
              <div>
                <span>PROFESSIONAL FOCUS</span>
                <strong>AI Product Engineering & Web Development</strong>
              </div>
              <div>
                <span>RESEARCH INTERESTS</span>
                <strong>AI in Education Technology· TVET · Ethical AI</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

{/* CODE REVIEW & FEEDBACK */}
<section className="feedback-section section" id="feedback">
  <div className="feedback-heading">
    <div>
      <span className="section-index">05 / COLLABORATION</span>
      <h2>
        Code Review <span>&</span>
        <br />
        Feedback<span className="lime-dot">.</span>
      </h2>
    </div>

    <p className="feedback-intro">
      A look at the work, collaboration and product contributions behind
      selected projects. Different people, different challenges, and a
      shared focus on building useful digital experiences.
    </p>
  </div>

  <div className="feedback-editor">
    <div className="feedback-editor-top">
      <div className="feedback-file">
        <span className="feedback-file-icon">✳</span>
        <span>project-feedback.md</span>
      </div>

      <div className="feedback-count">SELECTED COLLABORATIONS — 04</div>
    </div>

    <div className="feedback-list">
      {/* ZEDU CHAT */}
      <article className="feedback-row">
        <div className="feedback-line-numbers">
          <span>01</span>
          <span>02</span>
          <span>03</span>
        </div>

        <div className="feedback-person">
          <div className="feedback-avatar">
            <img src="/images/review/hng.jpg" alt="Zedu Chat project" />
          </div>

          <div>
            <h3>Zedu Chat / HNG</h3>
            <span>AI PRODUCT TEAM</span>
          </div>
        </div>

        <div className="feedback-message">
          <p>
            Uthman brought a strong combination of product thinking and
  technical execution to Zedu Chat. He contributed to building
  AI-powered product features, translating product requirements
  into functional experiences while keeping usability and user
  needs in focus. He demonstrated an ability to understand how
  AI capabilities can solve real problems, work through product
  challenges and collaborate with the team to move ideas from
  concept to implementation. His contribution reflected a
  practical understanding of what it takes to build useful
  AI-driven products.
          </p>

          <span className="feedback-project">AI PRODUCT ENGINEER</span>
        </div>

        <div className="feedback-status">
          <span className="feedback-status-dot" />
          <span></span>
        </div>
      </article>

      {/* DMI DIGITAL MARKETING */}
      <article className="feedback-row">
        <div className="feedback-line-numbers">
          <span>04</span>
          <span>05</span>
          <span>06</span>
        </div>

        <div className="feedback-person">
          <div className="feedback-avatar">
            <img src="/images/review/adam.jpg" alt="Adam Abdulraheem" />
          </div>

          <div>
            <h3>Adam Abdulraheem</h3>
            <span>FOUNDER, DMI MARKETING AGENCY</span>
          </div>
        </div>

        <div className="feedback-message">
  <p>
    Uthman did an excellent job bringing our website to life. He
    understood the vision behind DMI Marketing Agency and translated
    it into a professional digital presence that reflects our brand,
    showcases our services and communicates what we offer to potential
    clients. His creativity, technical expertise and attention to
    detail stood out throughout the project. We are pleased with the
    result and the value his work has added to our brand.
  </p>

  <span className="feedback-project">
    WEBSITE DEVELOPER
  </span>
</div>

        <div className="feedback-status">
          <span className="feedback-status-dot" />
          <span></span>
        </div>
      </article>

      {/* ENIBRAND */}
      <article className="feedback-row">
        <div className="feedback-line-numbers">
          <span>07</span>
          <span>08</span>
          <span>09</span>
        </div>

        <div className="feedback-person">
          <div className="feedback-avatar">
            <img src="/images/review/eni.webp" alt="Eni Brand Architect" />
          </div>

          <div>
            <h3>Eni</h3>
            <span>FOUNDER, ENI BRAND ARCHITECT</span>
          </div>
        </div>

        <div className="feedback-message">
          <p>
            <p>
  Uthman has played an important role in advancing our digital
  operations as an AI Product Engineer at Eni Brand Architect.
  He independently developed the Enibrand website and is currently
  building EBA Hub to improve our internal processes and workflows.
  What I value most is his ability to understand business needs,
  identify opportunities for technology to make a difference, and
  turn ideas into practical digital solutions. His contribution
  goes beyond website development; he brings a product-focused
  approach to solving problems and improving how we work.
</p>
          </p>

          <span className="feedback-project">AI PRODUCT ENGINEER</span>
        </div>

        <div className="feedback-status">
          <span className="feedback-status-dot" />
          <span></span>
        </div>
      </article>

      {/* PLAYWITHSTEPHEN */}
      <article className="feedback-row">
        <div className="feedback-line-numbers">
          <span>10</span>
          <span>11</span>
          <span>12</span>
        </div>

        <div className="feedback-person">
          <div className="feedback-avatar">
            <img
              src="/images/review/stephen-playing-golf.png"
              alt="PlayWithStephen"
            />
          </div>

          <div>
            <h3>Stephen Onaivi</h3>
            <span>FOUNDER, PLAYWITHSTEPHEN</span>
          </div>
        </div>

        <div className="feedback-message">
          <p>
            <p>
  Uthman transformed our vision into a functional digital platform.
  He independently handled the development, bringing together the
  tournament experience, our mission to support autism awareness,
  event updates and the online shop. Beyond delivering the website,
  he remains actively involved in maintaining and improving it,
  ensuring the platform continues to evolve alongside our organisation.
</p>
          </p>

          <span className="feedback-project">WEBSITE DEVELOPER</span>
        </div>

        <div className="feedback-status">
          <span className="feedback-status-dot" />
          <span></span>
        </div>
      </article>
    </div>

    <div className="feedback-editor-bottom">
      <span>END OF SELECTED FEEDBACK</span>
      <span>BUILT THROUGH COLLABORATION & OWNERSHIP</span>
    </div>
  </div>
</section>

      {/* SERVICES */}
      <section className="section services-section" id="services">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">// 03 — SERVICES</p>
            <h2>
              What I can
              <br />
              <span>help build.</span>
            </h2>
          </div>
          <p className="section-intro">
            From shaping an early product idea to developing and testing a
            working digital experience.
          </p>
        </Reveal>

        <div className="service-list">
          {services.map((service) => (
            <Reveal key={service.number}>
              <div className="service-row">
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {service.number === "03" ? (
                  <a
                    href="https://denobletech-qa-portfolio.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Explore QA work ↗
                  </a>
                ) : (
                  <a href="#contact">Discuss a project ↗</a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LAB */}
      <section className="section lab-section" id="lab">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">// 04 — THE STACK</p>
            <h2>
              Tools for
              <br />
              <span>making things.</span>
            </h2>
          </div>
          <p className="section-intro">
            The technologies and tools I work with across product engineering,
            web development and quality assurance.
          </p>
        </Reveal>

        <div className="stack-board">
          {(showFullStack ? allTechnologies : visibleTechnologies).map(
            (technology, index) => (
              <motion.div
                key={technology}
                className="stack-item"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.025 }}
                whileHover={{ y: -4 }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{technology}</strong>
                <i>↗</i>
              </motion.div>
            )
          )}
        </div>

        <button
          className="text-button stack-toggle"
          onClick={() => setShowFullStack(!showFullStack)}
          aria-expanded={showFullStack}
        >
          {showFullStack ? "Show less" : "Explore full stack"}
          <span>{showFullStack ? "−" : "+"}</span>
        </button>

        <div className="stack-groups">
          {stackGroups.map((group) => (
            <div className="stack-group" key={group.name}>
              <span>{group.name}</span>
              <p>{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WRITING & RESEARCH */}
      <section className="section writing-section" id="writing">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">// 05 — WRITING & RESEARCH</p>
            <h2>
              Ideas worth
              <br />
              <span>exploring.</span>
            </h2>
          </div>
          <p className="section-intro">
            My interests extend into research, education technology and human
            interaction with AI.
          </p>
        </Reveal>

        <Reveal>
          <a
            href="https://www.researchgate.net/profile/Uthman-Adewale"
            target="_blank"
            rel="noreferrer"
            className="research-card"
          >
            <div className="research-card-top">
              <span>RESEARCH INTEREST · AI IN EDUCATION</span>
              <span>RESEARCHGATE ↗</span>
            </div>
            <div className="research-card-body">
              <div>
                <h3>
                  Human–AI Interaction in Technical and Vocational Education
                  and Training
                </h3>
                <p>
                  Exploring how human interaction with AI may influence
                  student perception and learning outcomes.
                </p>
              </div>
              <div className="research-symbol">
                R<span>.</span>
              </div>
            </div>
            <div className="research-card-bottom">
              <span>AI IN EDUCATION & TVET</span>
              <span>EDUCATIONAL TECHNOLOGY</span>
              <span>TECHNOLOGY INSTRUCTION</span>
              <span>ETHICAL AI</span>
              <span>EMERGING TECHNOLOGIES</span>
            </div>
          </a>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <Reveal>
          <p className="eyebrow">// 06 — HAVE SOMETHING IN MIND?</p>
          <h2>
            Let&apos;s make
            <br />
            something <span>meaningful.</span>
          </h2>
          <p className="contact-description">
            Have a product idea, a development project or a research
            collaboration in mind? I&apos;d like to hear about it.
          </p>

          <div className="contact-actions">
            <a
              href="mailto:adewaleuthman001@gmail.com"
              className="primary-button"
            >
              Project conversations <span>↗</span>
            </a>
            <a
              href="mailto:uthman.m1903612@st.futminna.edu.ng"
              className="secondary-button"
            >
              Research partnerships <span>↗</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <a href="#home" className="brand">
          UTHMAN<span>.</span>
        </a>
        <p>AI Product Engineer & Web Developer</p>
        <div className="footer-links">
          <a
            href="https://www.linkedin.com/in/adewale-uthman-997ba5228/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/denobletch"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.researchgate.net/profile/Uthman-Adewale"
            target="_blank"
            rel="noreferrer"
          >
            ResearchGate ↗
          </a>
        </div>
        <span className="copyright">
          © 2026 UTHMAN. ALL RIGHTS RESERVED.
        </span>
      </footer>

      {/* PAGE STYLES */}
      <style jsx global>{`
        :root {
          --bg: #0b0d0a;
          --surface: #11140f;
          --text: #f0f0e9;
          --muted: #96998f;
          --line: rgba(255, 255, 255, 0.13);
          --lime: #caff55;
          --mono: "DM Mono", monospace;
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 90px;
        }

        body {
          margin: 0;
          background: var(--bg);
          color: var(--text);
          font-family: Arial, Helvetica, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button {
          font: inherit;
          cursor: pointer;
        }

        ::selection {
          background: var(--lime);
          color: #10120c;
        }

        .portfolio {
          width: 100%;
          min-height: 100vh;
          overflow: hidden;
          background: var(--bg);
        }

        .section {
          width: 100%;
          padding: 120px clamp(24px, 6vw, 92px);
        }

        .eyebrow,
        .section-label {
          margin: 0;
          color: var(--lime);
          font: 11px var(--mono);
          letter-spacing: 0.14em;
          line-height: 1.6;
          text-transform: uppercase;
        }

        .scroll-progress {
          position: fixed;
          inset: 0 auto auto 0;
          height: 3px;
          width: 100%;
          background: var(--lime);
          transform-origin: left;
          z-index: 1000;
        }

        /* NAVIGATION */

        .site-header {
          position: relative;
          z-index: 100;
          height: 88px;
          padding: 0 clamp(24px, 6vw, 92px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--line);
          background: var(--bg);
        }

        .brand {
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -0.06em;
        }

        .brand span {
          color: var(--lime);
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: clamp(18px, 2.6vw, 38px);
        }

        .desktop-nav a,
        .header-contact {
          color: #d5d8cf;
          font-size: 12px;
          transition: color 0.25s ease;
        }

        .desktop-nav a:hover,
        .header-contact:hover {
          color: var(--lime);
        }

        .desktop-nav a span {
          margin-right: 5px;
          color: var(--lime);
          font: 10px var(--mono);
        }

        .header-contact {
          padding-bottom: 8px;
          border-bottom: 1px solid var(--lime);
        }

        .header-contact span {
          margin-left: 12px;
          color: var(--lime);
        }

        .mobile-menu-button,
        .mobile-nav {
          display: none;
        }

        /* HERO */

.hero {
  position: relative;
  min-height: 720px;
  padding-top: 100px;
  padding-bottom: 120px;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 3vw;
  overflow: hidden;
}

.hero-copy {
  min-width: 0;
  position: relative;
  z-index: 3;
}

.hero h1 {
  margin: 32px 0 24px;
  color: var(--text);
  font-size: clamp(58px, 7.2vw, 108px);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.078em;
}

.hero h1 span {
  color: #777b71;
}

.hero-description {
  max-width: 560px;
  color: #a7aa9f;
  font-size: 16px;
  line-height: 1.85;
}

.hero-actions,
.contact-actions {
  margin-top: 34px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 26px;
}

.primary-button,
.secondary-button {
  min-height: 54px;
  padding: 0 22px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  border-radius: 50px;
  font-size: 12px;
  font-weight: 700;
  transition: transform 0.25s ease, background 0.25s ease;
}

.primary-button {
  background: var(--lime);
  color: #10120c;
}

.primary-button:hover,
.secondary-button:hover {
  transform: translateY(-4px);
}

.primary-button span,
.secondary-button span {
  font-size: 17px;
}

.secondary-link {
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line);
  color: #d7d9d1;
  font-size: 12px;
}

.secondary-link span {
  margin-left: 10px;
  color: var(--lime);
}

/* HERO PORTRAIT */

.hero-visual {
  position: relative;
  min-width: 0;
  height: 620px;
  align-self: center;
}

.hero-portrait {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #10120f;
}

.hero-portrait > img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 15%;
  filter: brightness(0.78) contrast(1.08);
}

/* Blend portrait into the dark page */

.hero-portrait::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(90deg, var(--bg) 0%, transparent 32%),
    linear-gradient(0deg, var(--bg) 0%, transparent 28%),
    linear-gradient(180deg, rgba(0, 0, 0, 0.12), transparent 35%);
}

/* CODE OVERLAY */

.hero-code-overlay {
  position: absolute;
  z-index: 2;
  top: 22%;
  left: 2%;
  width: 90%;
  pointer-events: none;
  transform: rotate(-3deg);
  opacity: 0.72;
}

.hero-code-overlay pre {
  color: #d7d9d1;
  font: 12px/2 var(--mono);
  white-space: pre-wrap;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.9);
}

.hero-code-overlay pre span {
  color: var(--lime);
}

/* FLOATING DEVELOPER CARD */

.hero-floating-card {
  position: absolute;
  z-index: 4;
  right: 0;
  bottom: 14%;
  width: min(440px, 95%);
  padding: 23px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 17px;
  background: rgba(16, 17, 16, 0.9);
  backdrop-filter: blur(18px);
  box-shadow: 0 20px 70px rgba(0, 0, 0, 0.4);
}

.hero-card-top,
.hero-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  color: #a7aa9f;
  font: 9px var(--mono);
  letter-spacing: 0.07em;
}

.hero-card-top > span:first-child {
  color: var(--lime);
}

.hero-card-top i {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 6px;
  border-radius: 50%;
  background: var(--lime);
  box-shadow: 0 0 12px var(--lime);
}

.hero-floating-card h3 {
  margin: 27px 0 8px;
  color: var(--text);
  font-size: 23px;
  font-weight: 500;
  letter-spacing: -0.04em;
}

.hero-floating-card p {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.6;
}

.hero-card-footer {
  padding-top: 18px;
  margin-top: 18px;
  border-top: 1px solid var(--line);
}

/* HERO BOTTOM LINE */

.hero-bottom-line {
  position: absolute;
  right: clamp(24px, 6vw, 92px);
  bottom: 30px;
  left: clamp(24px, 6vw, 92px);
  padding-top: 18px;
  display: flex;
  justify-content: space-between;
  gap: 15px;
  border-top: 1px solid var(--line);
  color: #818579;
  font: 9px var(--mono);
  letter-spacing: 0.12em;
}

.hero-bottom-line a {
  color: var(--lime);
}

/* TABLET */

@media (max-width: 1000px) {
  .hero {
    grid-template-columns: 1fr 0.85fr;
    gap: 2vw;
  }

  .hero-visual {
    height: 540px;
  }

  .hero h1 {
    font-size: clamp(52px, 7vw, 78px);
  }

  .hero-floating-card {
    width: 100%;
    padding: 18px;
  }
}

/* MOBILE */

@media (max-width: 700px) {
  .hero {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 35px;
    min-height: auto;
    padding-top: 65px;
    padding-bottom: 115px;
  }

  .hero-copy {
    width: 100%;
  }

  .hero h1 {
    font-size: clamp(48px, 12vw, 70px);
  }

  .hero-description {
    font-size: 14px;
    line-height: 1.8;
  }

  .hero-visual {
    position: relative;
    width: 100%;
    height: 480px;
  }

  .hero-portrait > img {
    object-position: center 15%;
  }

  .hero-code-overlay {
    top: 15%;
    left: 0;
  }

  .hero-code-overlay pre {
    font-size: 10px;
  }

  .hero-floating-card {
    right: 10px;
    bottom: 8%;
    width: calc(100% - 20px);
  }

  .hero-bottom-line {
    flex-wrap: wrap;
    font-size: 8px;
    gap: 12px;
  }
}

/* MARQUEE */

.shipped-section {
  padding: 30px 0 38px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.shipped-section .section-label {
  padding: 0 clamp(24px, 6vw, 92px) 20px;
}

.marquee-window {
  overflow: hidden;
}

.marquee-track {
  display: flex;
  width: max-content;
  gap: 42px;
  white-space: nowrap;
}

.marquee-track span {
  color: #9da194;
  font-size: 18px;
}

.marquee-track i {
  margin-left: 38px;
  color: var(--lime);
  font-style: normal;
}

        /* SELECTED WORK */

        .work-section {
          background: var(--bg);
        }

        .work-heading-aside {
          max-width: 390px;
        }

        .work-heading-aside p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.85;
        }

        .work-heading-aside > span {
          display: block;
          margin-top: 24px;
          color: var(--lime);
          font: 9px var(--mono);
          letter-spacing: 0.13em;
        }

        .project-cards {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .project-card {
          padding: 25px;
          border: 1px solid var(--line);
          background: #11140f;
          transition:
            border-color 0.35s ease,
            transform 0.35s ease;
        }

        .project-card:hover {
          transform: translateY(-4px);
          border-color: rgba(202, 255, 85, 0.55);
        }

        .project-card-top {
          padding-bottom: 22px;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          border-bottom: 1px solid var(--line);
          color: var(--muted);
          font: 9px var(--mono);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .project-card-top span:first-child {
          color: var(--lime);
        }

        .project-card-main {
          padding: 30px 0;
          display: grid;
          grid-template-columns: 1fr 0.85fr;
          gap: 35px;
          text-decoration: none;
        }

        .project-card-copy {
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .project-card-copy h3 {
          margin: 0 0 18px;
          font-size: clamp(34px, 5vw, 64px);
          font-weight: 500;
          line-height: 1;
          letter-spacing: -0.07em;
        }

        .project-card-copy > p {
          max-width: 520px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.85;
        }

        .project-card-role {
          margin-top: 25px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .project-card-role span {
          color: var(--lime);
          font: 9px var(--mono);
          letter-spacing: 0.12em;
        }

        .project-card-role strong {
          color: var(--text);
          font-size: 12px;
          font-weight: 500;
        }

        .project-tags {
          margin-top: 20px;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .project-tags span {
          padding: 7px 11px;
          border: 1px solid var(--line);
          border-radius: 30px;
          color: #aeb2a5;
          font-size: 10px;
        }

        .project-card-visual {
          position: relative;
          min-height: 300px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 50% 50%,
              rgba(202, 255, 85, 0.16),
              transparent 42%
            ),
            linear-gradient(135deg, #20271a, #11150f 70%);
        }

        .project-card-2 .project-card-visual {
          background:
            radial-gradient(circle, rgba(91, 160, 117, 0.2), transparent 50%),
            linear-gradient(135deg, #19231b, #10150f);
        }

        .project-card-3 .project-card-visual {
          background:
            radial-gradient(
              circle,
              rgba(202, 255, 85, 0.13),
              transparent 42%
            ),
            linear-gradient(135deg, #20211a, #11120e);
        }

        .project-card-4 .project-card-visual {
          background:
            radial-gradient(
              circle,
              rgba(202, 255, 85, 0.17),
              transparent 42%
            ),
            linear-gradient(135deg, #20251a, #12150f);
        }

        .project-visual-grid {
          position: absolute;
          inset: 0;
          opacity: 0.16;
          background-image:
            linear-gradient(
              rgba(255, 255, 255, 0.15) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.15) 1px,
              transparent 1px
            );
          background-size: 35px 35px;
          mask-image: radial-gradient(circle, black, transparent 80%);
        }

        .project-visual-index {
          position: absolute;
          top: 22px;
          left: 22px;
          color: rgba(202, 255, 85, 0.65);
          font: 11px var(--mono);
        }

        .project-visual-center {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
          text-align: center;
        }

        .project-visual-center span {
          max-width: 90%;
          color: #e7eadf;
          font-size: clamp(23px, 3vw, 40px);
          font-weight: 500;
          letter-spacing: -0.06em;
        }

        .project-visual-center i {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(202, 255, 85, 0.5);
          border-radius: 50%;
          color: var(--lime);
          font-size: 20px;
          font-style: normal;
          transition:
            background 0.3s ease,
            color 0.3s ease;
        }

        .project-card:hover .project-visual-center i {
          background: var(--lime);
          color: #10120c;
        }

        .project-visual-bottom {
          position: absolute;
          right: 20px;
          bottom: 18px;
          left: 20px;
          display: flex;
          justify-content: space-between;
          gap: 10px;
          color: #92998a;
          font: 8px var(--mono);
          letter-spacing: 0.08em;
        }

        .project-card-bottom {
          padding-top: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          border-top: 1px solid var(--line);
        }

        .project-card-bottom > a {
          color: var(--lime);
          font-size: 11px;
        }

        .project-card-bottom > a span {
          margin-left: 12px;
          font-size: 16px;
        }

        .project-status {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--muted);
          font: 9px var(--mono);
        }

        .project-status i {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #888;
        }

        .project-status.live i {
          background: var(--lime);
        }

        .more-projects {
          padding-top: 28px;
        }

        .text-button {
          padding: 12px 0;
          display: inline-flex;
          align-items: center;
          gap: 24px;
          border: 0;
          border-bottom: 1px solid var(--lime);
          background: transparent;
          color: var(--text);
          font-size: 12px;
        }

        .text-button span {
          color: var(--lime);
          font-size: 18px;
        }

        .additional-projects {
          margin-top: 28px;
          border-top: 1px solid var(--line);
          overflow: hidden;
        }

        .additional-project {
          padding: 18px 4px;
          display: grid;
          grid-template-columns: 45px 1fr 1fr 110px 20px;
          align-items: center;
          gap: 15px;
          border-bottom: 1px solid var(--line);
        }

        .additional-project > span:first-child,
        .additional-project small,
        .additional-status {
          color: var(--muted);
          font: 10px var(--mono);
        }

        .additional-project strong {
          font-size: 14px;
          font-weight: 500;
        }

        .additional-project > span:last-child {
          color: var(--lime);
        }

        /* ABOUT ME — FIXED DESKTOP LAYOUT */

        .about-section {
          width: 100%;
          padding: 120px clamp(28px, 6.2vw, 110px) !important;
          background: #10130e;
          overflow: hidden;
        }

        .about-editorial-grid {
          width: 100%;
          max-width: 1680px;
          margin: 0 auto;
          display: grid;
          grid-template-columns:
            minmax(0, 1.05fr)
            minmax(280px, 0.85fr)
            minmax(0, 1fr);
          gap: clamp(24px, 3vw, 48px);
          align-items: stretch;
        }

        .about-editorial-grid > * {
          width: 100%;
          min-width: 0;
        }

        .about-heading {
          min-width: 0;
          width: 100%;
        }

        .about-heading > div {
          width: 100%;
        }

        .about-heading .eyebrow {
          margin: 0;
          color: var(--lime);
          font: 11px var(--mono);
          letter-spacing: 0.15em;
        }

        .about-heading h2 {
          width: 100%;
          margin: 65px 0 30px !important;
          color: var(--text);
          font-size: clamp(58px, 5.3vw, 96px) !important;
          font-weight: 500;
          line-height: 0.98 !important;
          letter-spacing: -0.085em !important;
          overflow-wrap: normal;
          word-break: normal;
        }

        .about-heading h2 span {
          color: #777b71;
        }

        .about-heading-note {
          margin-top: 35px;
          color: #858a7d;
          font: 10px var(--mono);
          letter-spacing: 0.1em;
          line-height: 1.8;
        }

        .about-profile-card {
          position: relative;
          width: 100%;
          min-width: 0;
          min-height: 570px;
          padding: 30px 25px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          border: 1px solid rgba(202, 255, 85, 0.25);
          background:
            radial-gradient(
              ellipse at 50% 75%,
              rgba(202, 255, 85, 0.19),
              transparent 55%
            ),
            linear-gradient(145deg, #1b2417, #10130e);
        }

        .about-profile-card::before {
          position: absolute;
          inset: 0;
          content: "";
          pointer-events: none;
          background-image:
            linear-gradient(
              rgba(255, 255, 255, 0.025) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.025) 1px,
              transparent 1px
            );
          background-size: 35px 35px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        .profile-card-top,
        .profile-card-bottom {
          position: relative;
          z-index: 1;
          width: 100%;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          color: #a2a796;
          font: 9px var(--mono);
          letter-spacing: 0.07em;
          line-height: 1.6;
        }

        .profile-card-center {
          position: relative;
          z-index: 1;
          width: 100%;
          padding: 35px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .profile-initials {
          color: var(--text);
          font-size: clamp(100px, 10vw, 170px);
          font-weight: 600;
          line-height: 0.9;
          letter-spacing: -0.12em;
        }

        .profile-card-divider {
          width: 42px;
          height: 3px;
          margin: 35px 0;
          background: var(--lime);
        }

        .profile-profession {
          color: #b4b9a9;
          font: 9px var(--mono);
          line-height: 2;
          letter-spacing: 0.15em;
        }

        .about-story {
          width: 100%;
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .about-story > div:first-child {
          width: 100%;
          min-width: 0;
        }

        .about-story p {
          width: 100%;
          max-width: none;
          margin: 0 0 24px;
          color: #a5aa9d;
          font-size: 14px;
          line-height: 1.85;
          overflow-wrap: break-word;
          word-break: normal;
        }

        .about-story .about-lead {
          margin-bottom: 30px;
          color: #e9ebe3;
          font-size: clamp(17px, 1.25vw, 21px);
          line-height: 1.7;
          letter-spacing: -0.025em;
        }

        .about-link {
          width: fit-content;
          max-width: 100%;
          margin-top: 30px;
          padding-bottom: 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          border-bottom: 1px solid var(--lime);
          color: var(--lime);
          font-size: 12px;
          line-height: 1.5;
          transition: gap 0.3s ease;
        }

        .about-link:hover {
          gap: 38px;
        }

        .about-link span {
          font-size: 17px;
        }

        .about-credentials {
          width: 100%;
          margin-top: 45px;
          border-top: 1px solid var(--line);
        }

        .about-credentials > div {
          padding: 19px 0;
          display: flex;
          flex-direction: column;
          gap: 9px;
          border-bottom: 1px solid var(--line);
        }

        .about-credentials span {
          color: var(--lime);
          font: 9px var(--mono);
          letter-spacing: 0.12em;
        }

        .about-credentials strong {
          color: var(--text);
          font-size: 13px;
          font-weight: 500;
          line-height: 1.6;
        }

        .about-credentials small {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.6;
        }

        /* SERVICES */

        .services-section {
          background: var(--bg);
        }

        .service-list {
          border-top: 1px solid var(--line);
        }

        .service-row {
          padding: 30px 0;
          display: grid;
          grid-template-columns: 55px 1fr 1.1fr 145px;
          align-items: center;
          gap: 25px;
          border-bottom: 1px solid var(--line);
        }

        .service-number {
          color: var(--lime);
          font: 10px var(--mono);
        }

        .service-row h3 {
          margin: 0;
          color: var(--text);
          font-size: 21px;
          font-weight: 500;
          letter-spacing: -0.04em;
        }

        .service-row p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.8;
        }

        .service-row a {
          color: var(--lime);
          font-size: 11px;
          text-align: right;
        }

        /* TECHNOLOGY STACK */

        .lab-section {
          background: #10130e;
        }

        .stack-board {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border-top: 1px solid var(--line);
          border-left: 1px solid var(--line);
        }

        .stack-item {
          min-height: 120px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-right: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          transition: background 0.25s ease;
        }

        .stack-item:hover {
          background: rgba(202, 255, 85, 0.06);
        }

        .stack-item span {
          color: var(--lime);
          font: 9px var(--mono);
        }

        .stack-item strong {
          color: var(--text);
          font-size: 16px;
          font-weight: 500;
        }

        .stack-item i {
          color: var(--muted);
          font-style: normal;
          text-align: right;
        }

        .stack-toggle {
          margin-top: 28px;
        }

        .stack-groups {
          margin-top: 60px;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
        }

        .stack-group {
          padding-top: 15px;
          border-top: 1px solid var(--line);
        }

        .stack-group span {
          color: var(--lime);
          font: 10px var(--mono);
        }

        .stack-group p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.8;
        }

        /* WRITING & RESEARCH */

        .writing-section {
          background: var(--bg);
        }

        .research-card {
          display: block;
          padding: clamp(24px, 4vw, 48px);
          border: 1px solid rgba(202, 255, 85, 0.28);
          background:
            radial-gradient(
              circle at 90% 45%,
              rgba(202, 255, 85, 0.11),
              transparent 30%
            ),
            #12160f;
          transition:
            transform 0.3s ease,
            border-color 0.3s ease;
        }

        .research-card:hover {
          transform: translateY(-5px);
          border-color: var(--lime);
        }

        .research-card-top,
        .research-card-bottom {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 15px;
        }

        .research-card-top span {
          color: var(--lime);
          font: 9px var(--mono);
          letter-spacing: 0.1em;
        }

        .research-card-body {
          padding: 65px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .research-card-body > div:first-child {
          max-width: 760px;
        }

        .research-card h3 {
          margin: 0;
          color: var(--text);
          font-size: clamp(28px, 4vw, 54px);
          font-weight: 500;
          line-height: 1.08;
          letter-spacing: -0.06em;
        }

        .research-card p {
          max-width: 620px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .research-symbol {
          color: rgba(202, 255, 85, 0.17);
          font-size: clamp(90px, 14vw, 170px);
          font-weight: 700;
          letter-spacing: -0.1em;
        }

        .research-symbol span {
          color: var(--lime);
        }

        .research-card-bottom {
          justify-content: flex-start;
        }

        .research-card-bottom span {
          padding: 7px 11px;
          border: 1px solid var(--line);
          border-radius: 30px;
          color: #aeb2a5;
          font-size: 10px;
        }

        /* CONTACT */

        .contact-section {
          padding-top: 150px;
          padding-bottom: 150px;
          text-align: center;
          background: radial-gradient(
            ellipse at center,
            rgba(202, 255, 85, 0.075),
            transparent 60%
          );
        }

        .contact-section h2 {
          margin: 55px 0 25px;
          color: var(--text);
          font-size: clamp(48px, 9vw, 112px);
          font-weight: 500;
          line-height: 0.98;
          letter-spacing: -0.08em;
        }

        .contact-section h2 span {
          color: var(--lime);
        }

        .contact-description {
          max-width: 540px;
          margin: 0 auto;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .contact-actions {
          justify-content: center;
        }

        .secondary-button {
          border: 1px solid var(--line);
          color: var(--text);
        }

        /* FOOTER */

        .site-footer {
          padding: 35px clamp(24px, 6vw, 92px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
          border-top: 1px solid var(--line);
        }

        .site-footer p,
        .footer-links a,
        .copyright {
          color: var(--muted);
          font-size: 10px;
        }

        .footer-links {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-links a:hover {
          color: var(--lime);
        }

        /* CUSTOM CURSOR */

        .cursor-dot,
        .cursor-ring {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 9999;
          border-radius: 50%;
          pointer-events: none;
        }

        .cursor-dot {
          width: 7px;
          height: 7px;
          margin: -3.5px 0 0 -3.5px;
          background: var(--lime);
        }

        .cursor-ring {
          width: 34px;
          height: 34px;
          margin: -17px 0 0 -17px;
          border: 1px solid rgba(202, 255, 85, 0.7);
        }

        @media (hover: hover) and (pointer: fine) {
          body,
          a,
          button {
            cursor: none;
          }
        }

        /* TABLET */

        @media (max-width: 1100px) {
          .about-editorial-grid {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 35px;
          }

          .about-heading {
            grid-column: 1 / -1;
          }

          .about-heading h2 {
            max-width: 850px;
            margin: 40px 0 25px !important;
            font-size: clamp(65px, 9vw, 100px) !important;
          }

          .about-profile-card {
            grid-column: 1;
            min-height: 460px;
          }

          .about-story {
            grid-column: 2;
          }
        }

        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr;
            gap: 55px;
          }

          .hero-art {
            min-height: 350px;
          }

          .service-row {
            grid-template-columns: 40px 1fr;
          }

          .service-row p,
          .service-row a {
            grid-column: 2;
          }

          .service-row a {
            text-align: left;
          }

          .stack-board {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .stack-groups {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* MOBILE */

        @media (max-width: 680px) {
          .section {
            padding: 85px 22px;
          }

          .site-header {
            height: 72px;
            padding: 0 22px;
          }

          .desktop-nav,
          .header-contact {
            display: none;
          }

          .mobile-menu-button {
            display: block;
            border: 0;
            background: transparent;
            color: var(--lime);
            font: 10px var(--mono);
            letter-spacing: 0.1em;
          }

          .mobile-nav {
            position: relative;
            z-index: 90;
            padding: 12px 22px 25px;
            display: flex;
            flex-direction: column;
            background: #10130e;
            border-bottom: 1px solid var(--line);
          }

          .mobile-nav a {
            padding: 17px 0;
            display: flex;
            justify-content: space-between;
            border-bottom: 1px solid var(--line);
            font-size: 17px;
          }

          .mobile-nav a span {
            color: var(--lime);
            font: 10px var(--mono);
          }

          .hero {
            min-height: auto;
            padding-top: 90px;
            padding-bottom: 115px;
          }

          .hero h1 {
            font-size: clamp(48px, 13vw, 76px);
          }

          .hero-description {
            font-size: 14px;
          }

          .hero-art {
            min-height: 300px;
          }

          .hero-bottom-line {
            right: 22px;
            left: 22px;
            gap: 10px;
            font-size: 7px;
          }

          .hero-bottom-line span:nth-child(2) {
            display: none;
          }

          .section-heading {
            display: block;
            margin-bottom: 42px;
          }

          .section-intro {
            margin-top: 25px;
          }

          .project-card {
            padding: 17px;
          }

          .project-card-top {
            flex-wrap: wrap;
            font-size: 8px;
          }

          .project-card-main {
            grid-template-columns: 1fr;
            gap: 25px;
            padding: 25px 0;
          }

          .project-card-copy h3 {
            font-size: clamp(36px, 10vw, 54px);
          }

          .project-card-visual {
            min-height: 230px;
          }

          .additional-project {
            grid-template-columns: 30px 1fr 20px;
          }

          .additional-project small,
          .additional-status {
            display: none;
          }

          /* ABOUT MOBILE */

          .about-section {
            padding: 80px 22px !important;
          }

          .about-editorial-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 35px;
          }

          .about-heading,
          .about-profile-card,
          .about-story {
            grid-column: 1;
            width: 100%;
          }

          .about-heading h2 {
            margin: 38px 0 22px !important;
            font-size: clamp(52px, 12.5vw, 76px) !important;
            line-height: 1.02 !important;
          }

          .about-heading-note {
            padding-top: 10px;
          }

          .about-profile-card {
            min-height: 390px;
            padding: 24px 20px;
          }

          .profile-initials {
            font-size: 145px;
          }

          .about-story .about-lead {
            font-size: 19px;
            line-height: 1.7;
          }

          .about-story p {
            font-size: 13px;
            line-height: 1.9;
          }

          .about-credentials {
            margin-top: 35px;
          }

          .service-row {
            grid-template-columns: 30px 1fr;
            gap: 12px;
          }

          .service-row h3 {
            font-size: 18px;
          }

          .stack-board {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .stack-item {
            min-height: 100px;
            padding: 14px;
          }

          .stack-item strong {
            font-size: 14px;
          }

          .stack-groups {
            grid-template-columns: 1fr;
            gap: 15px;
            margin-top: 40px;
          }

          .research-card-body {
            padding: 45px 0;
          }

          .research-symbol {
            display: none;
          }

          .research-card-bottom {
            gap: 8px;
          }

          .research-card-bottom span {
            font-size: 8px;
          }

          .contact-section {
            padding-top: 110px;
            padding-bottom: 110px;
          }

          .contact-section h2 {
            font-size: clamp(45px, 12vw, 76px);
          }

          .contact-actions {
            flex-direction: column;
            align-items: center;
          }

          .site-footer {
            padding: 28px 22px;
          }

          .site-footer p {
            width: 100%;
            order: 2;
          }

          .footer-links {
            width: 100%;
            order: 3;
          }

          .copyright {
            order: 4;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 390px) {
          .hero h1 {
            font-size: 46px;
          }

          .project-card-top {
            gap: 8px;
          }

          .project-card-copy h3 {
            font-size: 34px;
          }

          .about-heading h2 {
            font-size: 48px !important;
          }

          .profile-card-top,
          .profile-card-bottom {
            font-size: 8px;
          }

          .profile-initials {
            font-size: 120px;
          }

          .primary-button,
          .secondary-button {
            gap: 15px;
            padding: 0 17px;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }

/* ================================
   CODE REVIEW & FEEDBACK
================================ */

.feedback-section {
  position: relative;
  padding-top: 130px;
  padding-bottom: 140px;
}

.feedback-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 50px;
  margin-bottom: 65px;
}

.feedback-heading h2 {
  font-size: clamp(48px, 7vw, 100px);
  line-height: 0.94;
  letter-spacing: -0.075em;
  font-weight: 500;
  margin: 25px 0 0;
}

.feedback-heading h2 > span:not(.lime-dot) {
  color: var(--lime);
}

.feedback-heading .lime-dot {
  color: var(--lime);
}

.feedback-intro {
  max-width: 340px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.8;
  margin-bottom: 8px;
}

.feedback-editor {
  width: 100%;
  border: 1px solid var(--line);
  background: var(--surface);
}

.feedback-editor-top {
  min-height: 55px;
  padding: 0 25px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);
  gap: 20px;
}

.feedback-file {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--text);
}

.feedback-file-icon {
  color: var(--lime);
  font-size: 17px;
}

.feedback-count {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--muted);
}

.feedback-list {
  width: 100%;
}

.feedback-row {
  display: grid;
  grid-template-columns: 55px 230px minmax(0, 1fr) 135px;
  gap: 25px;
  align-items: start;
  padding: 38px 25px;
  border-bottom: 1px solid var(--line);
  transition: background 0.3s ease;
}

.feedback-row:hover {
  background: rgba(255, 255, 255, 0.025);
}

.feedback-line-numbers {
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: var(--muted);
  opacity: 0.45;
  font-family: var(--mono);
  font-size: 10px;
}

.feedback-person {
  display: flex;
  align-items: center;
  gap: 14px;
}

.feedback-avatar {
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: var(--bg);
}

.feedback-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.feedback-person h3 {
  color: var(--text);
  font-size: 13px;
  font-weight: 500;
  margin: 0 0 7px;
}

.feedback-person > div:last-child span {
  display: block;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 9px;
  line-height: 1.5;
  letter-spacing: 0.04em;
}

.feedback-message p {
  max-width: 650px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.9;
  margin: 0;
}

.feedback-project {
  display: inline-block;
  margin-top: 20px;
  color: var(--lime);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.07em;
}

.feedback-status {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: flex-end;
  padding-top: 5px;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.feedback-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--lime);
  flex-shrink: 0;
}

.feedback-editor-bottom {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 18px 25px;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.07em;
}

/* TABLET */
@media (max-width: 1000px) {
  .feedback-row {
    grid-template-columns: 35px 190px minmax(0, 1fr);
    gap: 18px;
  }

  .feedback-status {
    grid-column: 3;
    justify-content: flex-start;
    margin-top: 5px;
  }
}

/* MOBILE */
@media (max-width: 650px) {
  .feedback-section {
    padding-top: 85px;
    padding-bottom: 90px;
  }

  .feedback-heading {
    flex-direction: column;
    align-items: flex-start;
    gap: 25px;
    margin-bottom: 40px;
  }

  .feedback-heading h2 {
    font-size: clamp(48px, 13vw, 72px);
  }

  .feedback-intro {
    max-width: 100%;
    font-size: 13px;
  }

  .feedback-editor-top {
    padding: 0 15px;
  }

  .feedback-count {
    font-size: 8px;
    text-align: right;
  }

  .feedback-row {
    grid-template-columns: 25px minmax(0, 1fr);
    gap: 15px;
    padding: 28px 15px;
  }

  .feedback-line-numbers {
    grid-row: 1 / span 3;
  }

  .feedback-person {
    grid-column: 2;
  }

  .feedback-message {
    grid-column: 2;
  }

  .feedback-message p {
    font-size: 12px;
    line-height: 1.85;
  }

  .feedback-status {
    grid-column: 2;
    margin-top: 0;
  }

  .feedback-editor-bottom {
    padding: 16px 15px;
    flex-direction: column;
    font-size: 8px;
  }
}

      `}</style>
    </main>
  );
}