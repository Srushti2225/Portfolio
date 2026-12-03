import { useState } from 'react';
import { ExternalLink, Sparkles, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';

// Custom inline SVG for Github (deprecated in recent lucide-react)
const Github = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Full Stack', 'Java', 'React.js', 'Machine Learning', 'HTML & CSS'];

  // Featured project: WorkDesk
  const featuredProject = {
    title: "WorkDesk – Multi-Tenant IT Helpdesk",
    categories: ["Full Stack", "Java", "React.js"],
    description:
      "Deployed helpdesk platform where each organization's users, tickets, and analytics stay fully isolated. Features JWT-based role access for Employees, Agents, and Admins, 25+ REST APIs, ticket lifecycle tracking, and admin analytics dashboards.",
    image: "https://plus.unsplash.com/premium_photo-1661766112409-837bef9f809c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    tags: ["Java", "Spring Boot", "React.js", "MySQL", "JWT"],
    highlights: [
      "Multi-tenant data isolation",
      "JWT and role-based access control",
      "25+ REST APIs with Swagger docs",
      "27 JUnit/Mockito tests",
    ],
    demoLink: "https://frontend-brown-two-w5m1eh29ja.vercel.app/",
    codeLink: "https://github.com/Srushti2225/WorkDesk",
  };

  const projectsData = [
    {
      id: 1,
      title: "Disney+ Clone",
      categories: ["React.js"],
      description:
        "Disney+ inspired streaming UI built with React.js and Tailwind CSS, fetching live movie data from the TMDB API with reusable components and responsive layouts.",
      image:
        "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=600",
      tags: ["React.js", "Tailwind CSS", "JavaScript", "TMDB API"],
      demoLink: "https://disney-clone-alpha.vercel.app",
      codeLink: "https://github.com/srushti2225/disney-clone",
    },
    {
      id: 2,
      title: "Banking System",
      categories: ["Java"],
      description:
        "Menu-driven banking application with PIN-secured login, deposits, withdrawals, and fund transfers using JDBC commit/rollback transactions.",
      image:
        "https://plus.unsplash.com/premium_photo-1733306583396-8621f2906a82?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      tags: ["Java", "JDBC", "MySQL", "OOP"],
      codeLink: "https://github.com/srushti2225/Banking-System",
    },
    {
      id: 3,
      title: "Cybersecurity Anomaly Detection",
      categories: ["Machine Learning"],
      description:
        "Unsupervised ML pipeline that detects network attacks on the NSL-KDD dataset, comparing K-Means, DBSCAN, Isolation Forest, One-Class SVM, and Autoencoder models.",
      image: "https://plus.unsplash.com/premium_photo-1714618835760-5b2175ad3249?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      tags: ["Python", "Scikit-learn", "TensorFlow", "Pandas"],
      codeLink: "https://github.com/Srushti2225/Cyber_Anomaly_Detection",
    },
    {
      id: 4,
      title: "Camping Booking Website",
      categories: ["Full Stack"],
      description:
        "Full-stack camping reservation platform with booking management, admin panel, customer reviews, and MySQL-backed availability tracking.",
      image:
        "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=600",
      tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],

    },
    {
      id: 5,
      title: "Tailwind CSS Landing Page",
      categories: ["HTML & CSS"],
      description:
        "Modern responsive landing page built with Tailwind CSS, with a clean mobile-first layout.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
      tags: ["HTML", "Tailwind CSS"],
      demoLink: "https://srushti2225.github.io/Tailwindcss-project/",
      codeLink: "https://github.com/srushti2225/Tailwindcss-project",
    },
    {
      id: 6,
      title: "Restaurant Menu Website",
      categories: ["HTML & CSS"],
      description:
        "Interactive restaurant menu with category filtering and a responsive design.",
      image:
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600",
      tags: ["HTML", "CSS"],
      demoLink: "https://srushti2225.github.io/Restaurant-menu/",
      codeLink: "https://github.com/srushti2225/Restaurant-menu",
    },
    {
      id: 7,
      title: "TrendSense – AI Fashion & Beauty Trend Forecasting",
      categories: ["Machine Learning"],
      description:
        "Multi-agent ML system that forecasts short-term Google Trends direction for user-selected keywords, compares four classifiers against time-series baselines, and returns explainable INVEST / WAIT / AVOID recommendations.",
      image: "https://images.unsplash.com/photo-1647510284152-473953f84acc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", 
      tags: ["Python", "Scikit-learn", "XGBoost", "Hugging Face", "Google Trends API"],
      demoLink: "",
      codeLink: "https://github.com/shreyapatil05/TrendSense",
    },
  ];

  // Filter projects based on selection
  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.categories.includes(activeFilter));

  const shouldShowFeatured =
    activeFilter === 'All' || featuredProject.categories.includes(activeFilter);

  return (
    <section id="projects">
      <h2 className="section-title">My Projects</h2>

      <div className="projects-container">
        {/* Filter Navigation */}
        <div className="filter-tabs">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`filter-tab interactive ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Featured Project Section */}
        <AnimatePresence mode="wait">
          {shouldShowFeatured && (
            <motion.div
              key="featured"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="glass-card featured-project-card interactive"
            >
              <div className="featured-image-wrapper">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="featured-image"
                />
              </div>

              <div className="featured-info">
                <span className="featured-badge">
                  <Sparkles size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                  Featured Project
                </span>
                <h3 className="featured-title">{featuredProject.title}</h3>

                <p className="featured-desc">{featuredProject.description}</p>

                <div className="featured-highlights">
                  {featuredProject.highlights.map((highlight, index) => (
                    <span key={index} className="highlight-item">
                      <CheckCircle size={14} style={{ color: 'var(--accent-cyan)' }} />
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="project-tags">
                  {featuredProject.tags.map((tag, idx) => (
                    <span key={idx} className="project-tag">{tag}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {featuredProject.demoLink && (
                    <a
                      href={featuredProject.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glow-btn project-btn interactive"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {featuredProject.codeLink && (
                    <a
                      href={featuredProject.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="outline-btn project-btn interactive"
                    >
                      <Github size={14} />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Standard Projects Grid */}
        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="glass-card project-card interactive"
              >
                <div className="project-image-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                  />
                </div>

                <div className="project-card-info">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="project-tag">{tag}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.demoLink && (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glow-btn project-btn interactive"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {project.codeLink && (
                      <a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="outline-btn project-btn interactive"
                      >
                        <Github size={14} />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;