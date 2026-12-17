
import { motion } from "framer-motion";
import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src="/profile.jpeg"
            alt="Krishna Kumar"
            className="profile-image"
          />

          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Krishna Kumar</span>
          </h1>

          <h2 className="typing">
            Data Analyst Enthusiast
          </h2>

          <p className="hero-description">
            I am a B.Tech Information Technology student
            passionate about data analytics, Python, SQL,
            and database management. I enjoy exploring data,
            discovering meaningful insights, and building
            practical solutions.
          </p>

          <div className="education-card">
            <h3>B.Tech – Information Technology</h3>
            <p>J.J. College of Engineering and Technology</p>
            <p>CGPA: 7.72</p>
            <p>Graduation: 2028</p>
          </div>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work ↓
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/krishnakumar2006"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/krishna-kumar-3a87b3324"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <motion.section
        className="about section"
        id="about"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>About <span>Me</span></h2>

        <p>
          I am a motivated B.Tech Information Technology
          student with foundational knowledge in Python,
          SQL, PostgreSQL, and Microsoft Excel. I am
          interested in Data Analytics and Data Engineering.
          I enjoy problem-solving, learning new technologies,
          and applying my knowledge to real-world projects.
        </p>
      </motion.section>

      {/* SKILLS SECTION */}
      <section className="section" id="skills">
        <h2>My <span>Skills</span></h2>

        <div className="skill-list">
          {[
            "Python",
            "SQL",
            "Microsoft Excel",
            "Power BI",
            "Statistics",
            "Data Visualization",
          ].map((skill) => (
            <motion.div
              className="skill-card"
              key={skill}
              whileHover={{ scale: 1.08, y: -8 }}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section" id="projects">
        <h2>My <span>Projects</span></h2>

        <div className="project-list">

          <motion.div
            className="project-card"
            whileHover={{ y: -10 }}
          >
            <h3>Product Warranty Claim Processing Platform</h3>

            <p>
              Developing a full-stack web application for
              managing product warranty claims and claim
              processing.
            </p>

            <p>
              <strong>Status:</strong> Ongoing
            </p>

            <a
              href="https://github.com/krishnakumar2006/Product-Warrenty-Claim-Processing-Platform"
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              View on GitHub ↗
            </a>
          </motion.div>

          <motion.div
            className="project-card"
            whileHover={{ y: -10 }}
          >
            <h3>Banking Management System</h3>

            <p>
              Developed a console-based Banking Management
              System using Java with account creation and
              account management functionalities.
            </p>

            <a
              href="https://github.com/krishnakumar2006/Banking-System-Management-"
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              View on GitHub ↗
            </a>
          </motion.div>

        </div>
      </section>

      {/* INTERNSHIP SECTION */}
      <section className="section" id="experience">
        <h2>Internship <span>Experience</span></h2>

        <div className="project-list">

          {/* CODEALPHA */}
          <motion.div
            className="project-card internship-card"
            whileHover={{ y: -10 }}
          >
            <h3>Data Analytics Intern</h3>
            <p>CodeAlpha</p>
            <p>20 Aug 2026 – 20 Sep 2026</p>

            <p>
              Completed a virtual internship involving data
              analysis and exploratory data analysis. Worked
              on practical datasets to understand data patterns,
              identify insights, and develop analytical
              problem-solving skills.
            </p>

            <div className="intern-buttons">
              <a
                href="https://github.com/krishnakumar2006/CodeAlpha_DataVisualization"
                target="_blank"
                rel="noreferrer"
                className="primary-btn"
              >
                Data Visualization ↗
              </a>

              <a
                href="https://github.com/krishnakumar2006/CodeAlpha_EDA"
                target="_blank"
                rel="noreferrer"
                className="primary-btn"
              >
                Exploratory Data Analysis ↗
              </a>
            </div>
          </motion.div>

          {/* COGNIFYZ */}
          <motion.div
            className="project-card internship-card"
            whileHover={{ y: -10 }}
          >
            <h3>Data Visualization Intern</h3>
            <p>Cognifyz IT Solutions</p>
            <p>14 Aug 2026 – 14 Sep 2026</p>

            <p>
              Gained practical exposure to data visualization
              techniques and representing data through meaningful
              visual formats. Learned how to present information
              clearly and understand insights from datasets.
            </p>

            <div className="intern-buttons">
              <a
                href="https://github.com/krishnakumar2006/cognifyz-data-analytics-internship"
                target="_blank"
                rel="noreferrer"
                className="primary-btn"
              >
                View on GitHub ↗
              </a>
            </div>
          </motion.div>

        </div>
      </section>

      {/* CERTIFICATES SECTION */}
      <section className="section" id="certificates">
        <h2>My <span>Certificates</span></h2>

        <div className="project-list">

          {/* CODEALPHA */}
          <motion.div
            className="project-card certificate-card"
            whileHover={{ y: -8 }}
          >
            <h3>Data Analytics Virtual Internship</h3>
            <p>CodeAlpha</p>
            <p>2026</p>

            <a
              href="/certificates/code%20alpha.pdf"
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              View Certificate ↗
            </a>
          </motion.div>

          {/* COGNIFYZ DATA VISUALIZATION */}
          <motion.div
            className="project-card certificate-card"
            whileHover={{ y: -8 }}
          >
            <h3>Data Visualization Internship</h3>
            <p>Cognifyz IT Solutions</p>
            <p>2026</p>

            <a
              href="/certificates/cognifyz.pdf"
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              View Certificate ↗
            </a>
          </motion.div>

          {/* COGNIFYZ JAVA */}
          <motion.div
            className="project-card certificate-card"
            whileHover={{ y: -8 }}
          >
            <h3>Java Development Internship</h3>
            <p>Cognifyz Technologies</p>
            <p>2026</p>

            <a
              href="/certificates/cognifyz%20java.pdf"
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              View Certificate ↗
            </a>
          </motion.div>

          {/* NOVITECH */}
          <motion.div
            className="project-card certificate-card"
            whileHover={{ y: -8 }}
          >
            <h3>Claude AI & Context Engineering Bootcamp</h3>
            <p>NoviTech</p>
            <p>2026</p>

            <a
              href="/certificates/novitech.pdf"
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              View Certificate ↗
            </a>
          </motion.div>

          {/* CSRI CERTIFICATES */}
          <motion.div
            className="project-card certificate-card"
            whileHover={{ y: -8 }}
          >
            <h3>Diploma in MS Office</h3>
            <p>CSRI</p>
            <p>2024</p>

            <div className="intern-buttons">
              <a
                href="/certificates/csri%201.jpeg"
                target="_blank"
                rel="noreferrer"
                className="primary-btn"
              >
                Certificate 1 ↗
              </a>

              <a
                href="/certificates/csri%202.jpeg"
                target="_blank"
                rel="noreferrer"
                className="primary-btn"
              >
                Certificate 2 ↗
              </a>
            </div>
          </motion.div>

          {/* SCIENCE TECH FEST */}
          <motion.div
            className="project-card certificate-card"
            whileHover={{ y: -8 }}
          >
            <h3>Science Tech Fest – PPT Presentation</h3>
            <p>Science Tech Fest</p>
            <p>2025</p>

            <a
              href="/certificates/science%20fest.jpeg"
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              View Certificate ↗
            </a>
          </motion.div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact" id="contact">
        <h2>Contact <span>Me</span></h2>

        <p>
          I am open to learning opportunities, internships,
          and collaborations. Feel free to contact me.
        </p>

        <div className="contact-buttons">

          <a
            href="mailto:krishnakumarya2006@gmail.com"
            className="primary-btn"
          >
            Email Me ↗
          </a>

          <a
            href="https://www.linkedin.com/in/krishna-kumar-3a87b3324"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            LinkedIn Profile ↗
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer>
        © 2026 Krishna Kumar. All rights reserved.
      </footer>

    </div>
  );
}

export default App;
