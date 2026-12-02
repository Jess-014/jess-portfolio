
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Network,
  ShieldCheck,
  Terminal,
  Mail,
  Menu,
  X,
  Sparkles,
  Globe,
  Layers3,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const projects = [
  {
    number: "01",
    name: "ROOT//",
    category: "Cybersecurity · Web Platform",
    description:
      "A cybersecurity awareness and training platform designed to make security knowledge more accessible through structured learning.",
    image: "/projects/root.png",
    link: "https://root-platform-ruddy.vercel.app/",
    hosting: "Vercel",
    stack: ["React", "JavaScript", "Node.js"],
  },
  {
    number: "02",
    name: "HULCANA",
    category: "Web Development · NGO",
    description:
      "A website built for a humanitarian organisation, presenting its mission, outreach and services through a clear digital experience.",
    image: "/projects/hulcana.png",
    link: "https://humanlifecare.org/",
    hosting: "cPanel",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    number: "03",
    name: "Blink by Rima",
    category: "Web Development · Brand",
    description:
      "A brand-focused website with a clean visual identity and an engaging browsing experience.",
    image: "/projects/blink.png",
    link: "https://blinkbyrima.netlify.app/",
    hosting: "Netlify",
    stack: ["HTML", "CSS", "JavaScript"],
  },
];

const expertise = [
  {
    icon: Code2,
    number: "01",
    title: "Full-Stack Development",
    description:
      "Building responsive interfaces and functional web applications, from frontend experiences to backend logic.",
    skills: ["HTML & CSS", "JavaScript", "React", "Node.js", "Express", "SQL", "PostgreSQL", "REST APIs", "Version Control (Git)", "Responsive Design", "Problem Solving", "Debugging & Testing", "Deployment & Hosting"],
  },
  {
    icon: Network,
    number: "02",
    title: "Computer Networking",
    description:
      "Exploring how systems communicate, connect and exchange information across networks.",
    skills: ["Network Infrastructure", "Network Configuration", "Connectivity Testing", "Network Protocols & Services", "Networking Fundamentals"],
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Cybersecurity",
    description:
      "Developing practical security knowledge through digital forensics, security fundamentals and ethical hacking.",
    skills: ["Linux", "Digital Forensics", "Vulnerability Assessment", "Security Fundamentals", "Security Best Practices", "Open Source Intelligence", "Security Tools", "Risk Assessment", "Security Awareness & Training", "Malware Analysis"],
  },
];

function NetworkBackground() {
  const nodes = [
    [8, 18], [22, 42], [35, 14], [48, 35], [62, 12],
    [76, 40], [91, 17], [14, 77], [34, 68], [54, 83],
    [73, 69], [92, 85],
  ];

  const connections = [
    [0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 4],
    [3, 4], [3, 5], [4, 5], [4, 6], [5, 6], [1, 7],
    [1, 8], [3, 8], [3, 9], [5, 9], [5, 10], [6, 10],
    [6, 11], [7, 8], [8, 9], [9, 10], [10, 11],
  ];

  return (
    <svg
      className="network-background"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {connections.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          className="network-line"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 0.65 : 0.4}
          className="network-node"
          style={{ animationDelay: `${i * 0.25}s` }}
        />
      ))}
    </svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["About", "#about"],
    ["Education", "#education"],
    ["Expertise", "#expertise"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        <span className="brand-mark">J.</span>
        <span>JESSY OFUASE</span>
      </a>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </nav>

      <div className="nav-socials">
        <a
          href="https://github.com/Jess-014"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub size={19} />
        </a>
        <a
          href="https://www.linkedin.com/in/jessyofuase"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin size={19} />
        </a>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <NetworkBackground />

      <div className="hero-content reveal">
        <div className="availability">
          <span className="status-dot" />
          SOFTWARE · NETWORKING · SECURITY
        </div>

        <p className="eyebrow">HELLO, I'M JESSY OFUASE</p>

        <h1>
          Building<span>.</span>
          <br />
          Connecting<span>.</span>
          <br />
          <span className="outline-text">Securing.</span>
        </h1>

        <p className="hero-description">
          Full-stack web developer with a growing passion for computer
          networking and cybersecurity. I enjoy creating digital experiences
          and understanding the technology that powers them.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            Explore my work <ArrowUpRight size={17} />
          </a>
          <a href="#contact" className="secondary-button">
            Let's connect
          </a>
        </div>

        <div className="hero-bottom">
          <span>PORT HARCOURT, NIGERIA</span>
          <span>14 / 04</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </div>

      <div className="hero-side-note">
        <span>01 — 04</span>
        <span>DEVELOPMENT / NETWORKING / SECURITY</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading reveal">
        <span className="section-label">01 / THE PERSON BEHIND THE CODE</span>
        <h2>
          More than just
          <br />
          <span className="muted-heading">lines of code.</span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="portrait-frame reveal">
          <img
            src="/jess.jpeg"
            alt="Portrait of Jessy Ofuase"
            className="portrait"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextElementSibling.style.display = "flex";
            }}
          />
          <div className="portrait-caption">JESSY OFUASE · 14/04</div>
        </div>

        <div className="about-copy reveal">
          <span className="small-accent">A LITTLE ABOUT ME</span>
          <h3>
            Curious by nature.
            <br />
            Driven by technology.
          </h3>

          <p>
            My interest in technology started long before I knew where it
            could take me. I remember being fascinated by ICT and computer
            studies back in secondary school. What started as curiosity has
            grown into a genuine interest in building, understanding and
            securing technology.
          </p>

          <p>
            Today, my interests span full-stack web development, computer
            networking and cybersecurity. I enjoy learning how things work
            behind the scenes just as much as creating what people interact
            with.
          </p>

          <p>
            I'm still growing, experimenting and challenging myself to become
            better with every project.
          </p>

          <div className="about-stats">
            <div>
              <strong>03</strong>
              <span>FEATURED PROJECTS</span>
            </div>
            <div>
              <strong>03</strong>
              <span>CORE INTERESTS</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>ROOM TO GROW</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


function Education() {
  const education = [
    {
      period: "2026 — PRESENT",
      institution: "University of Cross River State (UNICROSS)",
      qualification: "Computer Science (B.Sc.)",
      description:
        "Currently pursuing a one-year top-up programme, with a pathway to a B.Sc. in Computer Science.",
      type: "UNIVERSITY",
    },
    {
      period: "2-YEAR PROGRAMME",
      institution: "NIIT",
      qualification: "National Diploma (ND)",
      description:
        "Completed a two-year software engineering programme, developing foundational knowledge in software development and information technology.",
      type: "PROFESSIONAL TRAINING",
    },
    {
      period: "6-MONTH PROGRAMME",
      institution: "NIIT — Cybersecurity Training",
      qualification: "Cybersecurity Training",
      description:
        "Completed practical cybersecurity training covering security fundamentals, digital forensics and hands-on security exercises.",
      type: "SPECIALISED TRAINING",
    },
  ];

  return (
    <section className="section education-section" id="education">
      <div className="section-heading reveal">
        <span className="section-label">02 / ACADEMIC JOURNEY</span>
        <h2>
          Learning today.
          <br />
          <span className="muted-heading">Building tomorrow.</span>
        </h2>
      </div>

      <div className="education-list">
        {education.map((item, index) => (
          <article className="education-card reveal" key={item.institution}>
            <div className="education-period">
              <span>{item.period}</span>
              <span>{item.type}</span>
            </div>

            <div className="education-details">
              <span className="education-number">
                0{index + 1}
              </span>
              <div>
                <h3>{item.qualification}</h3>
                <h4>{item.institution}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


function Expertise() {
  return (
    <section className="section expertise-section" id="expertise">
      <div className="section-heading reveal">
        <span className="section-label">02 / WHAT I DO</span>
        <h2>
          Areas of
          <br />
          <span className="muted-heading">exploration.</span>
        </h2>
      </div>

      <div className="expertise-grid">
        {expertise.map((item) => {
          const Icon = item.icon;
          return (
            <article className="expertise-card reveal" key={item.number}>
              <div className="expertise-top">
                <span>{item.number} / 03</span>
                <Icon size={25} strokeWidth={1.5} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="skill-tags">
                {item.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading reveal">
        <span className="section-label">03 / SELECTED WORK</span>
        <h2>
          Ideas turned
          <br />
          <span className="muted-heading">into reality.</span>
        </h2>
        <p className="section-intro">
          A selection of projects I've worked on, each representing a different
          part of my development journey.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card reveal" key={project.number}>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="project-image-link"
              aria-label={`Visit ${project.name}`}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.name} website screenshot`}
                  loading="lazy"
                />
                <span className="image-overlay">
                  <ArrowUpRight size={26} />
                </span>
              </div>
            </a>

            <div className="project-details">
              <div className="project-meta">
                <span>{project.number} / 03</span>
                <span>{project.category}</span>
              </div>

              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-footer">
                <span>HOSTED ON {project.hosting.toUpperCase()}</span>
                <a href={project.link} target="_blank" rel="noreferrer">
                  VIEW LIVE PROJECT <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function BeyondCode() {
  return (
    <section className="section beyond-section">
      <div className="beyond-content reveal">
        <span className="section-label">04 / BEYOND THE SCREEN</span>
        <Sparkles size={24} className="beyond-icon" />
        <h2>
          Always learning.
          <br />
          <span className="muted-heading">Always becoming.</span>
        </h2>
        <p>
          My journey doesn't stop at writing code. I'm interested in the
          infrastructure behind technology, how systems communicate and how
          they can be made more secure.
        </p>
        <div className="interest-list">
          <span><Globe size={17} /> Technology & infrastructure</span>
          <span><Layers3 size={17} /> Continuous learning</span>
          <span><Terminal size={17} /> Hands-on experimentation</span>
        </div>
      </div>
      <div className="beyond-decoration">
        <Network size={150} strokeWidth={0.5} />
        <span>14/04</span>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <span className="section-label reveal">05 / LET'S CONNECT</span>
      <div className="contact-content reveal">
        <h2>
          Have an idea?
          <br />
          <span className="muted-heading">Let's talk.</span>
        </h2>
        <p>
          Open to meaningful connections, collaborations, opportunities and
          conversations around technology.
        </p>

        <a href="mailto:jessyofuase@gmail.com" className="primary-button">
          Get in touch <Mail size={17} />
        </a>

        <div className="contact-socials">
          <a href="https://github.com/Jess-014" target="_blank" rel="noreferrer">
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/jessyofuase" target="_blank" rel="noreferrer">
            <FaLinkedin size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="brand">
        <span className="brand-mark">J.</span>
        <span>JESSY OFUASE</span>
      </a>
      <span>DESIGNED & BUILT WITH PURPOSE.</span>
      <span>© {new Date().getFullYear()} · 14/04</span>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Expertise />
        <Projects />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
