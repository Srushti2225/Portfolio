import { Terminal, Globe, Database, Server, Wrench, BookOpen, Palette } from 'lucide-react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillsData = [
  {
    category: "Programming Languages",
    icon: <Terminal size={22} className="category-icon" />,
    skills: [
      { name: "Java", level: "85%" },
      { name: "Python", level: "55%" },
      { name: "SQL", level: "85%" },
      { name: "JavaScript", level: "75%" },
      { name: "C", level: "80%" }
    ]
  },
  {
    category: "Backend Development",
    icon: <Server size={22} className="category-icon" />,
    skills: [
      { name: "Spring Boot", level: "75%" },
      { name: "REST APIs", level: "80%" },
      { name: "Spring Security & JWT", level: "70%" },
      { name: "JPA / Hibernate", level: "70%" },
      { name: "JDBC", level: "75%" }
    ]
  },
  {
    category: "Frontend Development",
    icon: <Globe size={22} className="category-icon" />,
    skills: [
      { name: "React.js", level: "80%" },
      { name: "Tailwind CSS", level: "85%" },
      { name: "HTML5 & CSS3", level: "85%" },
      { name: "Responsive Design", level: "85%" }
    ]
  },
  {
    category: "Database",
    icon: <Database size={22} className="category-icon" />,
    skills: [
      { name: "MySQL", level: "80%" },
      { name: "Flyway Migrations", level: "65%" },
      { name: "Database Design", level: "70%" }
    ]
  },
  {
    category: "Tools & Testing",
    icon: <Wrench size={22} className="category-icon" />,
    skills: [
      { name: "Git & GitHub", level: "85%" },
      { name: "Maven", level: "70%" },
      { name: "Postman & Swagger", level: "75%" },
      { name: "JUnit & Mockito", level: "70%" },
      { name: "IntelliJ IDEA / VS Code", level: "85%" }
    ]
  },
  {
    category: "Design (Basics)",
    icon: <Palette size={22} className="category-icon" />,
    skills: [
      { name: "Figma", level: "70%" },
      { name: "Canva", level: "75%" }
    ]
  },

    {
      category: "Core CS Concepts",
      icon: <BookOpen size={22} className="category-icon" />,
      skills: [
        { name: "OOP (Object Oriented)", level: "95%" },
        { name: "DSA (Data Structures)", level: "85%" },
        { name: "DBMS (Database Systems)", level: "90%" },
        { name: "Computer Networks & OS", level: "75%" }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, cubicBezier: [0.19, 1, 0.22, 1] }
    }
  };

  return (
    <section id="skills">
      <h2 className="section-title">My Skills</h2>

      <motion.div 
        className="skills-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={containerVariants}
      >
        {skillsData.map((cat, catIdx) => (
          <motion.div 
            key={catIdx} 
            className="glass-card skills-category-card interactive"
            variants={cardVariants}
          >
            <div className="category-header">
              {cat.icon}
              <h3 className="category-title">{cat.category}</h3>
            </div>

            <div className="skills-list">
              {cat.skills.map((skill, skillIdx) => {
                const isLearning = skill.level === 'Learning';
                const targetWidth = isLearning ? (skill.numericVal || '35%') : skill.level;

                return (
                  <div key={skillIdx} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      {isLearning ? (
                        <span className="learning-tag">Learning</span>
                      ) : (
                        <span className="skill-level">{skill.level}</span>
                      )}
                    </div>
                    
                    <div className="progress-bar-track">
                      <motion.div 
                        className="progress-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: targetWidth }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
