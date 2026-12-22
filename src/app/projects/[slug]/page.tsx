
import Link from "next/link";
import "./project-detail.css";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Layers3,
} from "lucide-react";

const projects = [
  {
    slug: "zedu-chat",
    name: "Zedu Chat",
    category: "AI PRODUCT ENGINEERING",
    status: "Live",
    year: "2026",
    website: "https://zedu.chat/",
    headline: "Building better learning experiences with AI.",
    overview:
      "Zedu Chat is an AI-powered education and collaboration platform designed to support educators, learners and learning communities. It brings communication, cohort collaboration and AI-assisted learning experiences into one digital environment.",
    role: "AI Product Engineer",
    company: "HNG Internship",
    contribution: [
      "Contributed to the development of an AI-powered education product.",
      "Worked within a collaborative product development environment.",
      "Applied AI product engineering principles to build practical digital experiences.",
    ],
    technologies: [
      "AI Product Engineering",
      "LLM Integration",
      "AI-powered Workflows",
      "Web Development",
    ],
    statusDescription:
      "Live digital product.",
    accent: "AI",
  },
  {
    slug: "ojavendor",
    name: "OjaVendor",
    category: "SERVICE MARKETPLACE",
    status: "Live",
    year: "2026",
    website: "https://www.ojavendor.com/",
    headline: "Connecting customers with trusted service providers.",
    overview:
      "OjaVendor is a Nigerian services marketplace designed to connect customers with vendors offering physical, in-person services. The platform gives vendors a way to list their businesses while helping customers discover service providers.",
    role: "AI Product Engineer & Web Developer",
    company: "Independent Product Development",
    contribution: [
      "Product planning and interface development.",
      "Development of customer and vendor user journeys.",
      "Vendor onboarding and verification flows.",
      "Implementation of the marketplace frontend and backend services.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
    ],
    statusDescription:
      "Live marketplace focused on physical and in-person services.",
    accent: "OV",
  },
  {
    slug: "playwithstephen",
    name: "PlayWithStephen",
    category: "SPORTS & SOCIAL IMPACT",
    status: "Live",
    year: "2026",
    website: "https://pwsgolftournament.com/",
    headline: "A digital platform built around sport and inclusion.",
    overview:
      "PlayWithStephen is a golf tournament and social-impact platform focused on promoting autism awareness and inclusion. The website presents the initiative, tournament information and its online shop.",
    role: "Website Developer",
    company: "Website Development",
    contribution: [
      "Website development and ongoing maintenance.",
      "Updates to tournament information and website content.",
      "Shop catalogue and product presentation updates.",
      "Implementation of requested website improvements.",
    ],
    technologies: [
      "Website Development",
      "Frontend Development",
      "Website Maintenance",
      "E-commerce Content Management",
    ],
    statusDescription:
      "Live website with ongoing updates.",
    accent: "PWS",
  },
  {
    slug: "eba",
    name: "EBA",
    category: "CORPORATE WEBSITE & DIGITAL PRODUCT",
    status: "In progress",
    year: "2026",
    website: "https://enibrand.com/",
    headline: "Building a connected digital presence for a growing brand.",
    overview:
      "EBA is a digital project involving the Enibrand company website and EBA Hub, an internal workspace designed to support team collaboration and work management.",
    role: "Website Developer & Product Developer",
    company: "Enibrand Architect",
    contribution: [
      "Development and updates to the Enibrand company website.",
      "Frontend development and implementation.",
      "Development of EBA Hub, an internal team collaboration workspace.",
    ],
    technologies: [
      "Website Development",
      "Frontend Development",
      "Product Development",
    ],
    related: [
      {
        name: "Enibrand Website",
        url: "https://enibrand.com/",
        status: "Live",
      },
      {
        name: "EBA Hub",
        url: "https://eba-hub.vercel.app/",
        status: "In progress",
      },
    ],
    statusDescription:
      "Enibrand website is live. EBA Hub is in progress.",
    accent: "EBA",
  },
  {
    slug: "shoptruncs",
    name: "ShopTruncs",
    category: "E-COMMERCE",
    status: "Live",
    year: "2026",
    website: "https://www.shoptruncs.com/",
    headline: "An online destination for buying and selling.",
    overview:
      "ShopTruncs is an online buy, sell and consignment platform for pre-owned and surplus products.",
    role: "Web Development Contributor",
    company: "Website Project",
    contribution: [
      "Contributed to the website project.",
      "Further implementation details can be added to reflect the exact work completed.",
    ],
    technologies: ["Web Development"],
    statusDescription: "Live website.",
    accent: "ST",
  },
  {
    slug: "venco-africa",
    name: "Venco Africa",
    category: "COMMUNITY MANAGEMENT TECHNOLOGY",
    status: "Live",
    year: "2026",
    website: "https://www.venco.africa/",
    headline: "Technology for connected communities.",
    overview:
      "Venco Africa provides community management technology for residential and commercial properties, helping property managers and residents manage everyday operations.",
    role: "Web Development Contributor",
    company: "Website Project",
    contribution: [
      "Contributed to the website project.",
      "Further implementation details can be added to reflect the exact work completed.",
    ],
    technologies: ["Web Development"],
    statusDescription: "Live website.",
    accent: "VA",
  },
  {
    slug: "diriyah",
    name: "Diriyah",
    category: "CULTURE & DESTINATION",
    status: "Live",
    year: "2026",
    website: "https://diriyah.com.sa/",
    headline: "A digital experience centred on heritage and culture.",
    overview:
      "A digital destination experience presenting Diriyah's cultural heritage, identity and visitor experiences.",
    role: "Web Development Contributor",
    company: "Website Project",
    contribution: [
      "Contributed to the website project.",
      "Further implementation details can be added to reflect the exact work completed.",
    ],
    technologies: ["Web Development"],
    statusDescription: "Live website.",
    accent: "D",
  },
  {
    slug: "bridgepay",
    name: "BridgePay",
    category: "FINTECH",
    status: "Live",
    year: "2026",
    website: "https://www.bridgepay.com.ng/",
    headline: "Digital experiences for financial services.",
    overview:
      "BridgePay is a fintech platform focused on payment services and financial transactions.",
    role: "Web Development Contributor",
    company: "Website Project",
    contribution: [
      "Contributed to the website project.",
      "Further implementation details can be added to reflect the exact work completed.",
    ],
    technologies: ["Web Development"],
    statusDescription: "Live website.",
    accent: "BP",
  },
  {
    slug: "dmi-digital-marketing",
    name: "DMI Digital Marketing",
    category: "DIGITAL MARKETING",
    status: "Live",
    year: "2026",
    website: "https://dmidigitalmarketing.com/",
    headline: "A digital presence for marketing services.",
    overview:
      "A digital marketing agency website presenting its services across digital marketing, SEO, branding and web development.",
    role: "Web Development Contributor",
    company: "Website Project",
    contribution: [
      "Contributed to the website project.",
      "Further implementation details can be added to reflect the exact work completed.",
    ],
    technologies: ["Web Development"],
    statusDescription: "Live website.",
    accent: "DMI",
  },
  {
    slug: "sautiya-ogiek",
    name: "Sautiya Ogiek",
    category: "ORGANISATION WEBSITE",
    status: "Live",
    year: "2026",
    website: "https://sautiyaogiek.org/",
    headline: "A digital presence for an organisation.",
    overview:
      "A website project for Sautiya Ogiek. The organisation's mission and project details can be expanded once its public content and your contribution are confirmed.",
    role: "Web Development Contributor",
    company: "Website Project",
    contribution: [
      "Contributed to the website project.",
    ],
    technologies: ["Web Development"],
    statusDescription: "Live website.",
    accent: "SO",
  },
  {
    slug: "kishi-kre8ives",
    name: "Kishi Kre8ives",
    category: "CREATIVE COMMUNITY",
    status: "In progress",
    year: "2026",
    website: "https://kishi-kre8ives.vercel.app/",
    headline: "Creating a digital home for local creativity.",
    overview:
      "Kishi Kre8ives is a creative community initiative based in Kishi, Oyo State, bringing together people working across creative and digital fields.",
    role: "Website & Community Platform Developer",
    company: "Community Initiative",
    contribution: [
      "Development of the community's digital presence.",
      "Presentation of the initiative's identity and creative disciplines.",
      "Implementation of the community website.",
    ],
    technologies: ["Web Development"],
    statusDescription: "Currently in progress.",
    accent: "KK",
  },
];

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project
      ? `${project.name} | Uthman`
      : "Project | Uthman",
    description: project?.overview,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <main className="case-study">
      <header className="case-header">
        <Link href="/" className="case-brand">
          UTHMAN<span>.</span>
        </Link>

        <Link href="/#work" className="back-link">
          <ArrowLeft size={15} />
          All projects
        </Link>
      </header>

      <section className="case-hero">
        <div className="case-kicker">
          <span>PROJECT CASE STUDY</span>
          <span>{project.category}</span>
        </div>

        <div className="case-hero-grid">
          <div>
            <h1>{project.name}<span>.</span></h1>
            <p className="case-headline">{project.headline}</p>
          </div>

          <div className="case-symbol">
            {project.accent}
            <span>.</span>
          </div>
        </div>

        <div className="case-hero-footer">
          <span>{project.year} / PROJECT</span>
          <span className="case-status">{project.status}</span>
          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            className="visit-button"
          >
            Visit live project <ExternalLink size={15} />
          </a>
        </div>
      </section>

      <section className="case-overview">
        <div className="case-section-label">
          <span>01</span>
          PROJECT OVERVIEW
        </div>
        <div>
          <h2>About the project.</h2>
          <p>{project.overview}</p>
        </div>
      </section>

      <section className="case-details">
        <article className="case-detail-card">
          <div className="case-section-label">
            <span>02</span>
            MY ROLE
          </div>

          <h2>{project.role}</h2>
          <p className="company-name">{project.company}</p>

          <h3>What I contributed</h3>

          <ul>
            {project.contribution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="case-detail-card technology-card">
          <div className="case-section-label">
            <span>03</span>
            TOOLS & TECHNOLOGIES
          </div>

          <h2>Built with purpose.</h2>

          <div className="case-tech-list">
            {project.technologies.map((item) => (
              <span key={item}>
                <Layers3 size={13} />
                {item}
              </span>
            ))}
          </div>

          <div className="case-status-note">
            <span>PROJECT STATUS</span>
            <strong>{project.statusDescription}</strong>
          </div>
        </article>
      </section>

      {project.related && (
        <section className="related-section">
          <div className="case-section-label">
            <span>04</span>
            RELATED PROJECTS
          </div>

          <div className="related-list">
            {project.related.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.status}</small>
                </span>
                <ArrowUpRight size={19} />
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="case-next">
        <p>HAVE A PROJECT IN MIND?</p>
        <h2>Let's build something meaningful.</h2>
        <a href="mailto:adewaleuthman001@gmail.com">
          Start a project conversation <ArrowUpRight size={17} />
        </a>
      </section>

      <footer className="case-footer">
        <Link href="/" className="case-brand">
          UTHMAN<span>.</span>
        </Link>
        <span>AI PRODUCT ENGINEER & WEB DEVELOPER</span>
        <Link href="/#work">Back to portfolio ↑</Link>
      </footer>

      
    </main>
  );
}
