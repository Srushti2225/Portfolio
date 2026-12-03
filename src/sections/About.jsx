import { GraduationCap, FolderGit2, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const stats = [
    {
      icon: <GraduationCap size={24} />,
      title: "Education",
      desc: "B.Tech. in Computer Science Engineering",
      subdesc: "Rajarambapu Institute of Technology, Ishwarpur, Maharashtra"
    },

    {
      icon: <FolderGit2 size={24} />,
      title: "Projects",
      desc: "5+ Completed Projects",
      subdesc: "WorkDesk, Disney Clone"
    },
    {
      icon: <Cpu size={24} />,
      title: "Tech Stack",
      desc: "15+ Technologies",
      subdesc: "Languages, DB & Tools"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] }
    }
  };

  return (
    <section id="about">
      <div className="about-container">

        {/* Left Side: Biography */}
        <motion.div
          className="about-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={textVariants}
        >
          <h2 className="section-title about-title">About Me</h2>

          <p className="about-text">
            I'm a Computer Engineering student who loves building full-stack applications
            from database to user interface. I work mainly with Java, Spring Boot, React.js,
            and MySQL, and I enjoy turning real-world problems into clean, secure, and
            scalable software. My recent project, WorkDesk, is a deployed multi-tenant
            helpdesk platform with JWT-based role access control, 25+ REST APIs, and 27 unit tests.
          </p>

          <p className="about-text">
            I'm strong in Data Structures, OOP, and problem-solving, and I care about
            writing maintainable code and designing APIs that are reliable and easy to use.
            I'm currently seeking an entry-level Software Engineering role where I can
            learn from experienced teams and build products that make a real impact.
          </p>

          <div className="about-tech-focus">
            <span className="tech-tag">Java</span>
            <span className="tech-tag">Spring Boot</span>
            <span className="tech-tag">React.js</span>
            <span className="tech-tag">REST APIs</span>
            <span className="tech-tag">MySQL</span>
            <span className="tech-tag">JWT Authentication</span>
          </div>
        </motion.div>

        {/* Right Side: Stats Grid */}
        <motion.div
          className="about-stats-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="glass-card stat-card interactive"
              variants={cardVariants}
            >
              <div className="stat-icon-wrapper">
                {stat.icon}
              </div>
              <h3 className="stat-number">{stat.title}</h3>
              <p className="stat-label">{stat.desc}</p>
              <span className="stat-desc">{stat.subdesc}</span>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default About;
