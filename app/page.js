"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import Image from "next/image";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaCode,
  FaBrain,
  FaLaptopCode,
  FaTools,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaExternalLinkAlt,
  FaTimes
} from "react-icons/fa";

const heroTitles = ["AI Engineer", "Full Stack Developer", "Competitive Programmer"];

const aboutStats = [
  { label: "Projects Completed", value: "18+" },
  { label: "Internships", value: "3" },
  { label: "Certifications", value: "12" },
  { label: "Coding Problems Solved", value: "850+" }
];

const education = [
  {
    title: "B.Tech in Computer Science",
    institute: "XYZ Institute of Technology",
    year: "2022 - 2026",
    detail: "CGPA: 8.9/10"
  },
  {
    title: "Senior Secondary",
    institute: "ABC Senior Secondary School",
    year: "2020 - 2022",
    detail: "PCM with Computer Science - 92%"
  },
  {
    title: "Secondary School",
    institute: "ABC Senior Secondary School",
    year: "2018 - 2020",
    detail: "Overall Performance - 94%"
  }
];

const internships = [
  {
    company: "NeuroStack AI Labs",
    role: "Machine Learning Intern",
    duration: "May 2025 - Aug 2025",
    desc: "Built model training pipelines and optimized feature engineering workflows for education analytics.",
    tech: ["Python", "Scikit-learn", "Pandas", "FastAPI"]
  },
  {
    company: "CodeNova Solutions",
    role: "Full Stack Developer Intern",
    duration: "Jan 2025 - Apr 2025",
    desc: "Developed reusable React components and API integrations for an internal productivity platform.",
    tech: ["React", "Node.js", "PostgreSQL", "Docker"]
  },
  {
    company: "AlgoEdge",
    role: "Software Engineering Intern",
    duration: "Jun 2024 - Aug 2024",
    desc: "Implemented dashboard modules and automated reporting with chart-heavy interfaces.",
    tech: ["Next.js", "Express", "MongoDB", "Chart.js"]
  }
];

const projects = [
  {
    title: "AI Math Score Predictor",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    description: "Predicts student math performance using ML pipelines, feature importance, and model explainability.",
    tech: ["Python", "Scikit-learn", "Streamlit", "Pandas"],
    demo: "#",
    github: "#"
  },
  {
    title: "House Price Prediction",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    description: "Regression model suite with hyperparameter tuning and live prediction dashboard for real estate trends.",
    tech: ["Python", "XGBoost", "Flask", "NumPy"],
    demo: "#",
    github: "#"
  },
  {
    title: "Student Success Prediction",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    description: "Predictive analytics platform identifying risk signals and generating intervention recommendations.",
    tech: ["Machine Learning", "FastAPI", "React", "SQL"],
    demo: "#",
    github: "#"
  },
  {
    title: "Portfolio Website",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    description: "Animated developer portfolio with interaction-driven UX, section reveal effects, and modal navigation.",
    tech: ["Next.js", "Bootstrap", "Framer Motion", "CSS"],
    demo: "#",
    github: "#"
  },
  {
    title: "ML Dashboard",
    image: "https://images.unsplash.com/photo-1551281044-8b123a6f9d1b?auto=format&fit=crop&w=1200&q=80",
    description: "Interactive model monitoring dashboard with metrics tracking, drift alerts, and experiment history.",
    tech: ["React", "Node.js", "MongoDB", "Recharts"],
    demo: "#",
    github: "#"
  }
];

const skills = [
  {
    category: "AI / ML",
    icon: <FaBrain />,
    items: [
      { name: "Machine Learning", value: 90 },
      { name: "Deep Learning", value: 82 },
      { name: "NLP", value: 78 }
    ]
  },
  {
    category: "Frontend",
    icon: <FaLaptopCode />,
    items: [
      { name: "React", value: 88 },
      { name: "Next.js", value: 86 },
      { name: "Bootstrap", value: 92 }
    ]
  },
  {
    category: "Backend",
    icon: <FaCode />,
    items: [
      { name: "Node.js", value: 85 },
      { name: "Express", value: 84 },
      { name: "SQL", value: 80 }
    ]
  },
  {
    category: "Programming",
    icon: <FaCode />,
    items: [
      { name: "Python", value: 93 },
      { name: "JavaScript", value: 88 },
      { name: "C++", value: 81 }
    ]
  },
  {
    category: "Tools",
    icon: <FaTools />,
    items: [
      { name: "Git", value: 90 },
      { name: "Streamlit", value: 82 },
      { name: "Docker", value: 75 }
    ]
  }
];

const certifications = [
  { title: "Machine Learning Specialization", issuer: "Stanford | Coursera", year: "2025" },
  { title: "Deep Learning Foundations", issuer: "NVIDIA", year: "2025" },
  { title: "Full Stack Web Development", issuer: "Meta", year: "2024" },
  { title: "SQL for Data Science", issuer: "UC Davis", year: "2024" },
  { title: "Data Structures & Algorithms", issuer: "Coding Ninjas", year: "2023" }
];

const achievements = [
  "Top 5% in national-level coding contest",
  "Hackathon finalist in AI for Education track",
  "850+ DSA problems solved across coding platforms",
  "Built 5+ end-to-end ML projects with deployment"
];

const githubRepos = [
  { name: "ai-math-score-predictor", stars: 94, desc: "ML app with explainability and Streamlit UI." },
  { name: "next-ml-dashboard", stars: 77, desc: "Monitoring dashboard for model metrics and drift." },
  { name: "student-success-analytics", stars: 66, desc: "Predictive analytics suite for student performance." }
];

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({ children, className = "" }) {
  const [style, setStyle] = useState({});

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const rotateY = ((x - midX) / midX) * 6;
    const rotateX = -((y - midY) / midY) * 6;
    setStyle({ transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)` });
  };

  return (
    <div
      className={className}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={() => setStyle({ transform: "perspective(900px) rotateX(0deg) rotateY(0deg)" })}
    >
      {children}
    </div>
  );
}

function GitHubHeatmap() {
  const cells = useMemo(
    () =>
      Array.from({ length: 140 }, (_, index) => {
        const level = (index * 7 + 3) % 5;
        return level;
      }),
    []
  );

  return (
    <div className="heatmap-grid">
      {cells.map((level, index) => (
        <span key={index} className={`heatmap-cell level-${level}`} />
      ))}
    </div>
  );
}

export default function Home() {
  const [typedText, setTypedText] = useState(heroTitles[0]);
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const loader = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(loader);
  }, []);

  useEffect(() => {
    const onMove = (event) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const current = heroTitles[titleIndex];
    const timer = setTimeout(
      () => {
        if (!isDeleting && charIndex < current.length) {
          setCharIndex((prev) => prev + 1);
          setTypedText(current.slice(0, charIndex + 1));
        } else if (!isDeleting && charIndex === current.length) {
          setTimeout(() => setIsDeleting(true), 900);
        } else if (isDeleting && charIndex > 0) {
          setCharIndex((prev) => prev - 1);
          setTypedText(current.slice(0, charIndex - 1));
        } else if (isDeleting && charIndex === 0) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % heroTitles.length);
        }
      },
      isDeleting ? 45 : 95
    );

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, titleIndex]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <motion.div
        className="custom-cursor"
        animate={{ x: cursor.x - 11, y: cursor.y - 11 }}
        transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.25 }}
      />

      <AnimatePresence>
        {loading && (
          <motion.div
            className="loader-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="loader-ring" />
            <h2>Loading Portfolio</h2>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <div className="animated-bg" />

        <section id="home" className="hero-section d-flex align-items-center">
          <div className="container position-relative z-2">
            <nav className="navbar-glass d-flex justify-content-between align-items-center">
              <a href="#home" className="logo-mark">AK.</a>
              <div className="d-none d-md-flex nav-links gap-4">
                <a href="#about">About</a>
                <a href="#projects">Projects</a>
                <a href="#skills">Skills</a>
                <a href="#contact">Contact</a>
              </div>
              <a href="#contact" className="btn btn-neon">Hire Me</a>
            </nav>

            <div className="row align-items-center g-4 mt-4">
              <div className="col-lg-7">
                <Reveal>
                  <p className="kicker">AI Engineer & Full Stack Developer</p>
                  <h1 className="hero-name">Ankit Kumar</h1>
                  <h2 className="hero-typing">
                    {typedText}
                    <span className="typing-cursor">|</span>
                  </h2>
                  <p className="hero-copy">
                    Student developer passionate about AI systems, product-grade full stack apps,
                    and solving complex problems through data-driven engineering.
                  </p>
                  <div className="d-flex flex-wrap gap-3 mt-4">
                    <a href="#" className="btn btn-neon">Download Resume</a>
                    <a href="#contact" className="btn btn-outline-neon">Contact Me</a>
                  </div>
                  <div className="social-row mt-4 d-flex gap-3">
                    <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
                    <a href="#" aria-label="GitHub"><FaGithub /></a>
                    <a href="#" aria-label="Twitter"><FaTwitter /></a>
                  </div>
                </Reveal>
              </div>
              <div className="col-lg-5">
                <Reveal delay={0.2}>
                  <div className="profile-wrap mx-auto">
                    <Image
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
                      alt="Ankit Kumar"
                      className="profile-img"
                      width={900}
                      height={900}
                      priority
                    />
                    <div className="profile-glow" />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-pad">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <p className="kicker">About Me</p>
                <h3>Building intelligent systems and beautiful interfaces.</h3>
                <p>
                  I combine machine learning with full stack engineering to create products that are
                  technically robust, visually modern, and user focused.
                </p>
              </div>
            </Reveal>

            <div className="row g-4 mt-1">
              <div className="col-lg-8">
                <div className="row g-3">
                  {[
                    "Model Building & Optimization",
                    "API Development & Integrations",
                    "Interactive Frontend Design",
                    "Data Analytics & Visualization"
                  ].map((item, idx) => (
                    <div className="col-sm-6" key={item}>
                      <Reveal delay={idx * 0.1}>
                        <div className="glass-card h-100 skill-highlight">{item}</div>
                      </Reveal>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-4">
                <div className="row g-3">
                  {aboutStats.map((stat, idx) => (
                    <div className="col-6 col-lg-12" key={stat.label}>
                      <Reveal delay={idx * 0.08}>
                        <div className="glass-card stat-box">
                          <h4>{stat.value}</h4>
                          <p>{stat.label}</p>
                        </div>
                      </Reveal>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="section-pad">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <p className="kicker">Education</p>
                <h3>Academic journey and consistent performance.</h3>
              </div>
            </Reveal>
            <div className="timeline mt-4">
              {education.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.1}>
                  <div className="timeline-item glass-card">
                    <span className="timeline-dot" />
                    <h4>{item.title}</h4>
                    <p className="mb-1">{item.institute}</p>
                    <p className="text-muted-custom mb-1">{item.year}</p>
                    <p className="mb-0">{item.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section-pad">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <p className="kicker">Experience</p>
                <h3>Internships where ideas turned into products.</h3>
              </div>
            </Reveal>
            <div className="row g-4 mt-1">
              {internships.map((job, idx) => (
                <div className="col-md-6 col-xl-4" key={job.company}>
                  <Reveal delay={idx * 0.1}>
                    <div className="glass-card internship-card h-100">
                      <h4>{job.company}</h4>
                      <p className="role-chip">{job.role}</p>
                      <p className="text-muted-custom small">{job.duration}</p>
                      <p>{job.desc}</p>
                      <div className="d-flex flex-wrap gap-2 mt-3">
                        {job.tech.map((t) => (
                          <span key={t} className="tag-pill">{t}</span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section-pad">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <p className="kicker">Projects</p>
                <h3>Interactive showcase of AI and full stack builds.</h3>
              </div>
            </Reveal>
            <div className="row g-4 mt-1">
              {projects.map((project, idx) => (
                <div className="col-md-6 col-xl-4" key={project.title}>
                  <Reveal delay={idx * 0.08}>
                    <TiltCard className="project-tilt h-100">
                      <div className="glass-card project-card h-100">
                        <Image
                          src={project.image}
                          alt={project.title}
                          className="project-image"
                          width={1200}
                          height={675}
                        />
                        <h4>{project.title}</h4>
                        <p>{project.description}</p>
                        <div className="d-flex flex-wrap gap-2 mb-3">
                          {project.tech.map((tech) => (
                            <span key={tech} className="tag-pill">{tech}</span>
                          ))}
                        </div>
                        <button className="btn btn-outline-neon w-100" onClick={() => setSelectedProject(project)}>
                          View Details
                        </button>
                      </div>
                    </TiltCard>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <p className="kicker">Skills</p>
                <h3>Technical stack across AI, development, and tools.</h3>
              </div>
            </Reveal>
            <div className="row g-4 mt-1">
              {skills.map((group, idx) => (
                <div className="col-md-6 col-xl-4" key={group.category}>
                  <Reveal delay={idx * 0.08}>
                    <div className="glass-card h-100 skill-group">
                      <h4 className="d-flex align-items-center gap-2">{group.icon} {group.category}</h4>
                      {group.items.map((item) => (
                        <div key={item.name} className="skill-row">
                          <div className="d-flex justify-content-between small mb-1">
                            <span>{item.name}</span>
                            <span>{item.value}%</span>
                          </div>
                          <div className="skill-track">
                            <motion.span
                              className="skill-fill"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${item.value}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.9 }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications" className="section-pad">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <p className="kicker">Certifications</p>
                <h3>Continuous learning and industry credentials.</h3>
              </div>
            </Reveal>
            <div className="cert-scroll mt-3">
              {certifications.map((cert) => (
                <div key={cert.title} className="glass-card cert-card">
                  <h4>{cert.title}</h4>
                  <p className="mb-1">{cert.issuer}</p>
                  <p className="text-muted-custom mb-0">{cert.year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="achievements" className="section-pad">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <p className="kicker">Achievements</p>
                <h3>Competitive coding, hackathons, and impact milestones.</h3>
              </div>
            </Reveal>
            <div className="row g-3 mt-1">
              {achievements.map((achievement, idx) => (
                <div className="col-md-6" key={achievement}>
                  <Reveal delay={idx * 0.08}>
                    <div className="glass-card achievement-item">{achievement}</div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="github" className="section-pad">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <p className="kicker">GitHub</p>
                <h3>Contribution graph, language stats, and repo highlights.</h3>
              </div>
            </Reveal>
            <div className="row g-4 mt-1">
              <div className="col-xl-7">
                <Reveal>
                  <div className="glass-card">
                    <h4 className="mb-3">Contribution Activity</h4>
                    <GitHubHeatmap />
                  </div>
                </Reveal>
              </div>
              <div className="col-xl-5">
                <Reveal delay={0.1}>
                  <div className="glass-card mb-4">
                    <h4 className="mb-3">Top Languages</h4>
                    {[
                      ["Python", 42],
                      ["JavaScript", 33],
                      ["SQL", 15],
                      ["C++", 10]
                    ].map(([lang, value]) => (
                      <div key={lang} className="lang-row">
                        <div className="d-flex justify-content-between small mb-1">
                          <span>{lang}</span>
                          <span>{value}%</span>
                        </div>
                        <div className="skill-track">
                          <span className="skill-fill" style={{ width: `${value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={0.18}>
                  <div className="repo-slider">
                    {githubRepos.map((repo) => (
                      <div key={repo.name} className="glass-card repo-card">
                        <h5>{repo.name}</h5>
                        <p>{repo.desc}</p>
                        <p className="mb-0 text-muted-custom">{repo.stars} stars</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-pad pb-5">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <p className="kicker">Contact</p>
                <h3>Let us build your next AI-powered product.</h3>
              </div>
            </Reveal>

            <div className="row g-4 mt-1">
              <div className="col-lg-7">
                <Reveal>
                  <form className="glass-card contact-form">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <input type="text" className="form-control modern-input" placeholder="Your Name" />
                      </div>
                      <div className="col-md-6">
                        <input type="email" className="form-control modern-input" placeholder="Your Email" />
                      </div>
                      <div className="col-12">
                        <textarea className="form-control modern-input" rows="5" placeholder="Your Message" />
                      </div>
                      <div className="col-12">
                        <button type="button" className="btn btn-neon send-btn">
                          <FaPaperPlane /> Send Message
                        </button>
                      </div>
                    </div>
                  </form>
                </Reveal>
              </div>

              <div className="col-lg-5">
                <Reveal delay={0.12}>
                  <div className="glass-card contact-meta h-100">
                    <h4>Reach Out</h4>
                    <p>Available for internships, freelance projects, and collaborative builds.</p>
                    <p className="mb-2"><FaMapMarkerAlt /> New Delhi, India</p>
                    <div className="social-row d-flex gap-3 mt-3">
                      <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
                      <a href="#" aria-label="GitHub"><FaGithub /></a>
                      <a href="#" aria-label="Twitter"><FaTwitter /></a>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer-wrap">
          <div className="container d-flex flex-column flex-md-row justify-content-between gap-3 align-items-center">
            <p className="mb-0">Copyright 2026 Ankit Kumar. All rights reserved.</p>
            <div className="d-flex gap-3 footer-links">
              <a href="#home">Home</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </footer>

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="project-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="project-modal"
                initial={{ y: 40, opacity: 0, scale: 0.96 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 30, opacity: 0, scale: 0.96 }}
                onClick={(event) => event.stopPropagation()}
              >
                <button className="modal-close" onClick={() => setSelectedProject(null)}>
                  <FaTimes />
                </button>
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="project-image mb-3"
                  width={1200}
                  height={675}
                />
                <h3>{selectedProject.title}</h3>
                <p>{selectedProject.description}</p>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  {selectedProject.tech.map((tech) => (
                    <span key={tech} className="tag-pill">{tech}</span>
                  ))}
                </div>
                <div className="d-flex gap-3 flex-wrap">
                  <a href={selectedProject.demo} className="btn btn-neon" target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                  <a href={selectedProject.github} className="btn btn-outline-neon" target="_blank" rel="noreferrer">
                    <FaGithub /> GitHub
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
